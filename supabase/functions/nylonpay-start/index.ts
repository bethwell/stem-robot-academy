// MiniMakers: starts a mobile money payment with Nylon Pay for one child's paid track.
// Deployed to Supabase as the Edge Function "nylonpay-start". verify_jwt = false because the "check" action is open;
// every other action checks the parent's Supabase login itself.
// Secrets (Supabase › Edge Functions › Secrets): NYLONPAY_API_KEY, NYLONPAY_API_SECRET, NYLONPAY_WEBHOOK_SECRET,
// optional NYLONPAY_PRICE_UGX (price of one track for one year; sandbox default 1000).
// Actions (POST JSON {action, ...}):
//   check  — open. Says which secrets are set (true/false only, never the values) and the mode (test/live).
//   quote  — signed in. Returns price for {child_id, track}.
//   start  — signed in. {child_id, track, phone, test_outcome?} → creates a payments row and asks Nylon Pay to send the prompt.
//   status — signed in. {reference} → asks Nylon Pay for the latest status (for "still waiting" screens / debugging).
// This file is the record of what is deployed.
import { createClient } from "npm:@supabase/supabase-js@2";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
let SECRET_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
try {
  const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  if (k && k.default) SECRET_KEY = k.default;
} catch (_) { /* legacy key */ }
// New sb_secret_ keys are not JWTs: send them only on the apikey header, never as "Authorization: Bearer"
// (Supabase rejects that). A user's own JWT on Authorization (e.g. auth.getUser) is left alone.
const keyOnlyFetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const h = new Headers(init?.headers);
  if (SECRET_KEY.startsWith("sb_") && h.get("Authorization") === "Bearer " + SECRET_KEY) h.delete("Authorization");
  return fetch(input, { ...init, headers: h });
};
const db = createClient(SB_URL, SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: keyOnlyFetch } });

const API = "https://api.nylonpay.com/api/services";
const TRACKS: Record<string, string> = { mini: "Mini-makers", mega: "Mega-makers", sumo: "Sumo-makers" };
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const out = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const apiKey = () => (Deno.env.get("NYLONPAY_API_KEY") ?? "").trim();
const apiSecret = () => (Deno.env.get("NYLONPAY_API_SECRET") ?? "").trim();
// Sandbox keys: npk_test_… (docs). Also accept other test-looking prefixes, or force with secret NYLONPAY_MODE=test|live.
const isTest = () => {
  const m = (Deno.env.get("NYLONPAY_MODE") ?? "").trim().toLowerCase();
  if (m === "test" || m === "live") return m === "test";
  return /^npk_(test|sandbox|sbx|dev)_/i.test(apiKey());
};
// Only the label part of the key (e.g. "npk_test"), never the secret part
const keyLabel = () => { const k = apiKey(); const m = k.match(/^([A-Za-z]+_[A-Za-z]+)_/); return m ? m[1] : (k ? k.slice(0, 3) + "… (" + k.length + " chars)" : "none"); };
function price(): number | null {
  const p = Number(Deno.env.get("NYLONPAY_PRICE_UGX") ?? "");
  if (p >= 500) return Math.round(p);
  return isTest() ? 1000 : null; // live mode must have a real price set
}

// Uganda numbers: accept 07XXXXXXXX, 7XXXXXXXX, 2567XXXXXXXX, +2567XXXXXXXX → 2567XXXXXXXX
function normPhone(s: string): string | null {
  let d = String(s || "").replace(/[^\d]/g, "");
  if (d.startsWith("256")) d = d.slice(3);
  if (d.startsWith("0")) d = d.slice(1);
  return /^7\d{8}$/.test(d) ? "256" + d : null;
}

async function nylon(action: string, payload: unknown, token?: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json", Accept: "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(API, {
    method: "POST", headers,
    body: JSON.stringify({ intent: "execute", service: "rest", action, payload }),
    signal: AbortSignal.timeout(20000),
  });
  const text = await res.text();
  let json: any = null;
  try { json = JSON.parse(text); } catch (_) { /* not JSON */ }
  return { http: res.status, json, text: text.slice(0, 800) };
}
let tokenCache: { t: string; until: number } | null = null;
async function nylonToken(): Promise<string> {
  if (tokenCache && tokenCache.until > Date.now()) return tokenCache.t;
  const r = await nylon("auth", { apiKey: apiKey(), apiSecret: apiSecret() });
  const d = r.json?.data ?? r.json ?? {};
  const t = d.accessToken ?? d.access_token ?? d.token ?? r.json?.accessToken;
  if (!t) { console.log("nylon auth failed", r.http, r.text); throw new Error("Nylon Pay sign-in failed (" + r.http + ")"); }
  const secs = Number(d.expiresIn ?? d.expires_in ?? 600);
  tokenCache = { t, until: Date.now() + Math.max(60, secs - 60) * 1000 };
  return t;
}
const errText = (r: { json: any; http: number }) =>
  String(r.json?.message ?? r.json?.error ?? r.json?.data?.message ?? ("HTTP " + r.http)).slice(0, 200);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return out(405, { ok: false, message: "POST only" });
  let body: any = {};
  try { body = await req.json(); } catch (_) { return out(400, { ok: false, message: "Bad JSON" }); }
  const action = String(body.action || "");

  if (action === "check") {
    return out(200, {
      ok: true,
      secrets: {
        NYLONPAY_API_KEY: !!apiKey(), NYLONPAY_API_SECRET: !!apiSecret(),
        NYLONPAY_WEBHOOK_SECRET: !!Deno.env.get("NYLONPAY_WEBHOOK_SECRET"),
        NYLONPAY_PRICE_UGX: !!Deno.env.get("NYLONPAY_PRICE_UGX"),
      },
      mode: !apiKey() ? "unknown" : isTest() ? "test" : "live", key_label: keyLabel(),
      key_looks_right: !apiKey() || /^npk_(test|live)_/.test(apiKey()),
      secret_looks_right: !apiSecret() || /^nps_(test|live)_/.test(apiSecret()),
      price_ugx: price(),
    });
  }

  // Everything else needs a signed-in parent (or admin)
  const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: u, error: ue } = await db.auth.getUser(jwt);
  if (ue || !u?.user) return out(401, { ok: false, message: "Please sign in again." });
  const user = u.user;
  const { data: adm, error: ae } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (ae) { console.log("db read failed (admins)", ae); return out(500, { ok: false, message: "Server couldn't read the database: " + ae.message }); }
  const isAdmin = !!adm;

  if (!apiKey() || !apiSecret()) {
    // Names only (never values), to help spot typos in Supabase › Edge Functions › Secrets
    const seen = Object.keys(Deno.env.toObject()).filter((k) => /nylon|npk|nps|api_?key|api_?secret/i.test(k)).sort();
    const missing = ["NYLONPAY_API_KEY", "NYLONPAY_API_SECRET"].filter((k) => !Deno.env.get(k));
    return out(500, { ok: false, message: "Payments aren't set up yet. Missing: " + missing.join(", ") +
      ". Similar secret names found: " + (seen.length ? seen.join(", ") : "none") + "." });
  }

  if (action === "quote" || action === "start") {
    const track = String(body.track || "");
    if (!TRACKS[track]) return out(400, { ok: false, message: "Unknown track." });
    const { data: child, error: ce } = await db.from("children").select("id,parent_id,nickname").eq("id", String(body.child_id || "")).maybeSingle();
    if (ce) { console.log("db read failed (children)", ce); return out(500, { ok: false, message: "Server couldn't read the database: " + ce.message }); }
    if (!child || (child.parent_id !== user.id && !isAdmin)) return out(403, { ok: false, message: "That child isn't in your family." });
    const amount = price();
    if (!amount) return out(500, { ok: false, message: "Your API key looks like a LIVE key (it starts \"" + keyLabel() + "\"), and live payments need a price: add the secret NYLONPAY_PRICE_UGX. If this is your sandbox key, tell Claude the start shown here, or add the secret NYLONPAY_MODE = test." });
    if (action === "quote") return out(200, { ok: true, amount, currency: "UGX", mode: isTest() ? "test" : "live", track_name: TRACKS[track] });

    const phone = normPhone(body.phone);
    if (!phone) return out(400, { ok: false, message: "Enter an MTN or Airtel number like 0772 123456." });

    // Don't start a second prompt while one is still waiting for the same child + track
    const since = new Date(Date.now() - 3 * 60 * 1000).toISOString();
    const { data: open } = await db.from("payments").select("reference").eq("child_id", child.id).eq("track", track)
      .in("status", ["pending", "processing"]).gt("created_at", since).limit(1);
    if (open && open.length) return out(200, { ok: true, reference: open[0].reference, amount, status: "processing", reused: true });

    const reference = crypto.randomUUID();
    const mode = isTest() ? "test" : "live";
    const ins = await db.from("payments").insert({
      reference, child_id: child.id, track, parent_id: child.parent_id, amount, currency: "UGX", phone, status: "pending", mode,
    });
    if (ins.error) { console.log("insert failed", ins.error); return out(500, { ok: false, message: "Couldn't record the payment." }); }

    const payload: Record<string, unknown> = {
      amount, currency: "UGX",
      description: `MiniMakers ${TRACKS[track]} – 1 year (${child.nickname})`.slice(0, 120),
      customer: { name: (user.email || "MiniMakers parent").slice(0, 80), phoneNumber: phone },
      reference,
      metadata: { child_id: child.id, track },
    };
    if (mode === "test") {
      payload.testOutcome = body.test_outcome === "fail" ? "fail" : "success";
      payload.prompt = "pin";
    }
    try {
      const tok = await nylonToken();
      const r = await nylon("collect-payment", payload, tok);
      console.log("collect", r.http, r.text);
      const d = r.json?.data;
      if (r.http >= 300 || r.json?.status === false || !d) {
        const why = errText(r);
        await db.from("payments").update({ status: "failed", failure_reason: why, updated_at: new Date().toISOString() }).eq("reference", reference);
        return out(502, { ok: false, message: "Nylon Pay said: " + why, reference });
      }
      const tx = d.transactionId ?? d.transaction_id ?? d.id ?? null;
      const st = String(d.status || "processing").toLowerCase();
      await db.from("payments").update({
        transaction_id: tx, status: st === "successful" ? "pending" : "processing", // only the webhook marks success
        updated_at: new Date().toISOString(),
      }).eq("reference", reference).eq("status", "pending");
      return out(200, { ok: true, reference, amount, mode, status: "processing" });
    } catch (e) {
      const why = String((e as Error).message || e).slice(0, 200);
      await db.from("payments").update({ status: "failed", failure_reason: why, updated_at: new Date().toISOString() }).eq("reference", reference).in("status", ["pending"]);
      return out(502, { ok: false, message: why, reference });
    }
  }

  if (action === "status") {
    const reference = String(body.reference || "");
    const { data: p } = await db.from("payments").select("reference,parent_id,status").eq("reference", reference).maybeSingle();
    if (!p || (p.parent_id !== user.id && !isAdmin)) return out(404, { ok: false, message: "Payment not found." });
    try {
      const r = await nylon("get-status", { reference }, await nylonToken());
      console.log("get-status", r.http, r.text);
      const d = r.json?.data ?? {};
      return out(200, { ok: true, ours: p.status, nylon: String(d.status ?? "unknown").toLowerCase(), failure_reason: d.failureReason ?? null });
    } catch (e) {
      return out(502, { ok: false, message: String((e as Error).message || e) });
    }
  }

  return out(400, { ok: false, message: "Unknown action." });
});
