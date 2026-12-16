// MiniMakers: receives payment notifications from Nylon Pay.
// Deployed to Supabase as the Edge Function "nylonpay-webhook" (verify_jwt = false: Nylon Pay can't send a Supabase login,
// so every request is checked with the HMAC signature instead).
// Webhook URL to give Nylon Pay: https://dpkeejuafdxtlniixeke.supabase.co/functions/v1/nylonpay-webhook
// Needs the Edge Function secret NYLONPAY_WEBHOOK_SECRET (from Nylon Pay › Webhooks). This file is the record of what is deployed.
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

const TOLERANCE_SECONDS = 300;
const enc = new TextEncoder();

async function hmacHex(algo: "SHA-256" | "SHA-512", secret: string, body: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: algo }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string) {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function toMillis(ts: unknown): number | null {
  if (typeof ts === "number") return ts < 1e12 ? ts * 1000 : ts;
  if (typeof ts === "string") {
    if (/^\d+$/.test(ts)) { const n = Number(ts); return n < 1e12 ? n * 1000 : n; }
    const t = Date.parse(ts); return isNaN(t) ? null : t;
  }
  return null;
}
const reply = (status: number, msg: string) => new Response(JSON.stringify({ ok: status < 300, message: msg }), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return reply(405, "POST only");
  const secret = Deno.env.get("NYLONPAY_WEBHOOK_SECRET");
  if (!secret) return reply(500, "Webhook secret not configured");

  // 1) verify the signature over the raw body
  const raw = await req.text();
  const v1 = (req.headers.get("x-nylon-signature") || "").toLowerCase();
  const v2 = (req.headers.get("x-nylon-signature-v2") || "").toLowerCase();
  let valid = false;
  if (v2) valid = safeEqual(v2, await hmacHex("SHA-512", secret, raw));
  if (!valid && v1) valid = safeEqual(v1, await hmacHex("SHA-256", secret, raw));
  if (!valid) return reply(401, "Invalid signature");

  let msg: any;
  try { msg = JSON.parse(raw); } catch (_) { return reply(400, "Bad JSON"); }

  // 2) reject stale deliveries (replay protection)
  const ms = toMillis(msg.timestamp);
  if (ms === null || Math.abs(Date.now() - ms) > TOLERANCE_SECONDS * 1000) return reply(400, "Stale or missing timestamp");

  // 3) handle each delivery only once
  if (msg.delivery_id) {
    const { data: seen } = await db.from("webhook_deliveries").select("delivery_id").eq("delivery_id", String(msg.delivery_id)).maybeSingle();
    if (seen) return reply(200, "Already processed");
  }
  const done = async (status: number, text: string) => {
    // remember the delivery only once it has been fully handled, so failed attempts can be retried
    if (status < 300 && msg.delivery_id) await db.from("webhook_deliveries").insert({ delivery_id: String(msg.delivery_id), provider: "nylonpay", event: msg.event ?? null });
    return reply(status, text);
  };

  const p = msg.payload || {};
  if (p.type && p.type !== "collection") return done(200, "Ignored (not a collection)");
  const status = ({
    "transaction.successful": "successful", "transaction.failed": "failed",
    "transaction.processing": "processing", "transaction.cancelled": "cancelled",
  } as Record<string, string>)[msg.event] ?? (String(p.status || "").toLowerCase() || "processing");

  // 4) find our payment by reference (fallback: transaction id)
  let pay: any = null;
  if (p.reference) ({ data: pay } = await db.from("payments").select("*").eq("reference", String(p.reference)).maybeSingle());
  if (!pay && p.transactionId) ({ data: pay } = await db.from("payments").select("*").eq("transaction_id", String(p.transactionId)).maybeSingle());

  const fields = {
    transaction_id: p.transactionId ?? null, status, mode: p.mode ?? null,
    amount: p.amount != null ? Number(p.amount) : null, currency: p.currency ?? null,
    failure_reason: p.failureReason ?? null, last_event: msg,
  };
  if (!pay) {
    // A payment we didn't start (e.g. a dashboard payment link). Record it so an admin can match it by hand.
    const { error } = await db.from("payments").insert({ reference: String(p.reference || p.transactionId || msg.delivery_id || crypto.randomUUID()), ...fields });
    if (error) console.error("insert unknown payment", error);
    return done(200, "Recorded (unmatched)");
  }

  // never move a finished payment backwards
  if (pay.status === "successful" && status !== "successful") return done(200, "Already successful");
  await db.from("payments").update(fields).eq("id", pay.id);

  // 5) successful + we know the child and track → enroll for one year (once)
  if (status === "successful" && pay.child_id && pay.track && !pay.enrollment_id) {
    const now = new Date().toISOString();
    const { data: existing } = await db.from("enrollments").select("id,ends_at").eq("child_id", pay.child_id).eq("track", pay.track).lte("starts_at", now).gt("ends_at", now).order("ends_at", { ascending: false }).limit(1).maybeSingle();
    const note = `Nylon Pay ${p.mode === "test" ? "TEST " : ""}${p.transactionId || pay.reference}`.slice(0, 200);
    let enrollmentId: string | null = null;
    if (existing) {
      // already enrolled: extend by a year from the current end date
      const end = new Date(existing.ends_at); end.setFullYear(end.getFullYear() + 1);
      await db.from("enrollments").update({ ends_at: end.toISOString(), note }).eq("id", existing.id);
      enrollmentId = existing.id;
    } else {
      const { data: e, error } = await db.from("enrollments").insert({ child_id: pay.child_id, track: pay.track, note, created_by: pay.parent_id }).select("id").single();
      if (error) { console.error("enroll", error); return done(500, "Could not enroll"); }
      enrollmentId = e.id;
    }
    await db.from("payments").update({ enrollment_id: enrollmentId }).eq("id", pay.id);
  }
  return done(200, "OK");
});
