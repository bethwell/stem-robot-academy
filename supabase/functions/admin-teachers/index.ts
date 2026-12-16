// MiniMakers: admin-only teacher account management.
// Deployed to Supabase as the Edge Function "admin-teachers" (verify_jwt = false; it checks the caller itself).
// This file is the record of what is deployed — if you change it, redeploy it (Supabase › Edge Functions).
// Actions: list, create, reset, remove. Caller must be signed in AND listed in public.admins.
// Uses the project's secret key (server-side only; never in the website).
import { createClient } from "npm:@supabase/supabase-js@2";

const URL = Deno.env.get("SUPABASE_URL")!;
let SECRET = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
try {
  const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  if (k && k.default) SECRET = k.default;
} catch (_) { /* use legacy key */ }
// New sb_secret_ keys are not JWTs: send them only on the apikey header, never as "Authorization: Bearer"
// (Supabase rejects that). A user's own JWT on Authorization (e.g. auth.getUser) is left alone.
const keyOnlyFetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const h = new Headers(init?.headers);
  if (SECRET.startsWith("sb_") && h.get("Authorization") === "Bearer " + SECRET) h.delete("Authorization");
  return fetch(input, { ...init, headers: h });
};
const admin = createClient(URL, SECRET, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: keyOnlyFetch } });

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

const WORDS = ["Robot","Gear","Rocket","Circuit","Sensor","Motor","Pixel","Laser","Magnet","Planet","Bolt","Spark","Orbit","Kite","Comet","Lion","Zebra","Mango","River","Drum"];
function rnd(n: number) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function tempPassword() {
  return WORDS[rnd(WORDS.length)] + "-" + String(1000 + rnd(9000)) + "-" + WORDS[rnd(WORDS.length)];
}
// Activity log (admins see it in the dashboard). Never store passwords here.
async function logActivity(actor: { id: string; email?: string }, action: string, subject: string, summary: string, rowId: string) {
  const { error } = await admin.from("activity_log").insert({
    actor_id: actor.id, actor: actor.email || "admin", action, subject, summary, table_name: "teachers", row_id: rowId,
  });
  if (error) console.log("activity log failed", error);
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);

  // 1) who is calling?
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Please sign in." }, 401);
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who?.user) return json({ error: "Please sign in again." }, 401);
  const { data: isAdmin } = await admin.from("admins").select("user_id").eq("user_id", who.user.id).maybeSingle();
  if (!isAdmin) return json({ error: "Only MiniMakers admins can manage teachers." }, 403);

  const body = await req.json().catch(() => ({}));
  const action = body?.action;

  try {
    if (action === "list") {
      const { data: rows, error } = await admin.from("teachers").select("user_id,name,created_at").order("created_at", { ascending: false });
      if (error) throw error;
      const out = [];
      for (const r of rows ?? []) {
        const { data } = await admin.auth.admin.getUserById(r.user_id);
        const u = data?.user;
        out.push({
          user_id: r.user_id, name: r.name, created_at: r.created_at,
          email: u?.email ?? "", last_sign_in_at: u?.last_sign_in_at ?? null,
          must_change_password: !!u?.user_metadata?.must_change_password,
        });
      }
      return json({ teachers: out });
    }

    if (action === "create") {
      const email = String(body.email || "").trim().toLowerCase();
      const name = String(body.name || "").trim().slice(0, 80);
      if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid email address." }, 400);
      if (!name) return json({ error: "Please enter the teacher's name." }, 400);
      const { data: existingId } = await admin.rpc("user_id_by_email", { p_email: email });
      if (existingId) {
        const { error: tErr } = await admin.from("teachers").upsert({ user_id: existingId, name, created_by: who.user.id });
        if (tErr) throw tErr;
        await logActivity(who.user, "teacher.added", name, `${name} (${email}) made a teacher (existing account)`, existingId);
        return json({ ok: true, existing: true, email });
      }
      const password = tempPassword();
      const { data: created, error: cErr } = await admin.auth.admin.createUser({
        email, password, email_confirm: true,
        user_metadata: { display_name: name, must_change_password: true },
      });
      if (cErr || !created?.user) throw cErr ?? new Error("Could not create the account");
      const { error: tErr } = await admin.from("teachers").insert({ user_id: created.user.id, name, created_by: who.user.id });
      if (tErr) throw tErr;
      await logActivity(who.user, "teacher.added", name, `Teacher account created for ${name} (${email})`, created.user.id);
      return json({ ok: true, existing: false, email, password });
    }

    if (action === "reset") {
      const id = String(body.user_id || "");
      const { data: t } = await admin.from("teachers").select("user_id").eq("user_id", id).maybeSingle();
      if (!t) return json({ error: "That person is not a teacher." }, 400);
      const { data: cur } = await admin.auth.admin.getUserById(id);
      const password = tempPassword();
      const { error: uErr } = await admin.auth.admin.updateUserById(id, {
        password,
        user_metadata: { ...(cur?.user?.user_metadata ?? {}), must_change_password: true },
      });
      if (uErr) throw uErr;
      await logActivity(who.user, "teacher.password_reset", cur?.user?.email ?? id, `Temporary password issued for ${cur?.user?.email ?? id}`, id);
      return json({ ok: true, password, email: cur?.user?.email ?? "" });
    }

    if (action === "remove") {
      const id = String(body.user_id || "");
      const { data: gone } = await admin.from("teachers").select("name").eq("user_id", id).maybeSingle();
      await admin.from("classes").update({ teacher_id: null }).eq("teacher_id", id);
      const { error: dErr } = await admin.from("teachers").delete().eq("user_id", id);
      if (dErr) throw dErr;
      await logActivity(who.user, "teacher.removed", gone?.name ?? id, `${gone?.name ?? id} removed as a teacher (their classes now have no teacher)`, id);
      return json({ ok: true });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    const msg = (e as { message?: string })?.message || String(e);
    return json({ error: msg }, 500);
  }
});
