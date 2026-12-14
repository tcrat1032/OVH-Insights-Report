// Sends staff alerts (email + WhatsApp) for a new quote_requests row.
// Called by a database trigger with only the row id. Abuse protection: the
// function loads the row itself, only acts on rows created in the last 15
// minutes, and claims each row once via notified_at, so callers can never
// choose recipients or content, nor resend.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const ALERT_EMAIL = "reachus@wulardata.com";
const ALERT_WHATSAPP = "919899313188";
const Body = z.object({ id: z.string().uuid() });
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { data: q, error } = await db
    .from("quote_requests")
    .update({ notified_at: new Date().toISOString() })
    .eq("id", parsed.data.id)
    .is("notified_at", null)
    .gte("created_at", since)
    .select("contact_name,email,phone,company,service_category,service_name,message,created_at")
    .maybeSingle();
  if (error) { console.error("lookup failed", error); return json({ error: "lookup failed" }, 500); }
  if (!q) return json({ skipped: "not found, too old or already notified" });

  const msg = (q.message ?? "").trim().slice(0, 500);
  const ist = new Date(q.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
  const fields: [string, string][] = [
    ["Name", q.contact_name], ["Email", q.email], ["Phone", q.phone || "-"], ["Company", q.company || "-"],
    ["Category", q.service_category], ["Service", q.service_name], ["Message", msg || "-"], ["Submitted", ist],
  ];
  const results: Record<string, string> = {};

  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!resendKey) { console.warn("RESEND_API_KEY missing: email alert skipped"); results.email = "skipped"; }
  else {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: Deno.env.get("RESEND_FROM") || "WularData Alerts <onboarding@resend.dev>",
          to: [ALERT_EMAIL],
          reply_to: q.email,
          subject: `New quote enquiry: ${q.service_name} – ${q.contact_name}`,
          text: fields.map(([k, v]) => `${k}: ${v}`).join("\n"),
          html: `<h2>New quote enquiry</h2><table>${fields.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
        }),
      });
      results.email = r.ok ? "sent" : `failed ${r.status}`;
      if (!r.ok) console.error("Resend failed", r.status, await r.text());
    } catch (e) { console.error("Resend error", e); results.email = "error"; }
  }

  const waToken = Deno.env.get("WHATSAPP_TOKEN");
  const waPhoneId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
  if (!waToken || !waPhoneId) { console.warn("WHATSAPP_TOKEN/WHATSAPP_PHONE_NUMBER_ID missing: WhatsApp alert skipped"); results.whatsapp = "skipped"; }
  else {
    try {
      const r = await fetch(`https://graph.facebook.com/v21.0/${waPhoneId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${waToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          messaging_product: "whatsapp", to: ALERT_WHATSAPP, type: "text",
          text: { body: `New quote enquiry\n\n${fields.map(([k, v]) => `${k}: ${v}`).join("\n")}` },
        }),
      });
      results.whatsapp = r.ok ? "sent" : `failed ${r.status}`;
      if (!r.ok) console.error("WhatsApp failed", r.status, await r.text());
    } catch (e) { console.error("WhatsApp error", e); results.whatsapp = "error"; }
  }
  console.log("quote alert", parsed.data.id, results);
  return json(results);
});
