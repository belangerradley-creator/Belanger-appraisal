/**
 * Belanger Insurance — inspection request → Telegram alert
 *
 * A Cloudflare Worker (free tier is plenty). The website form POSTs JSON here;
 * the Worker checks it and sends a formatted message to your Telegram chat.
 * The bot token stays on the server, never in the website's code.
 *
 * Secrets / variables to set in Cloudflare (Settings → Variables):
 *   TELEGRAM_BOT_TOKEN  (secret)  – from @BotFather, e.g. 123456:ABC-...
 *   TELEGRAM_CHAT_ID    (secret)  – your chat or group id, e.g. -1001234567890
 *   ALLOWED_ORIGIN      (plain)   – your site, e.g. https://belangerinsurance.com
 */

const CHANNELS = { home: "🏠 In-person visit", phone: "📞 Phone call", video: "🎥 FaceTime video" };
const MAX_LEN = 500;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405, cors);
    if (origin !== env.ALLOWED_ORIGIN) return json({ ok: false, error: "Forbidden" }, 403, cors);

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: "Bad request" }, 400, cors);
    }

    // Honeypot: real people never fill the hidden "website" field. Pretend success to bots.
    if (data.website) return json({ ok: true }, 200, cors);

    const f = (k) => String(data[k] ?? "").trim().slice(0, MAX_LEN);
    const name = f("name"), phone = f("phone");
    if (!name || !phone) return json({ ok: false, error: "Name and phone are required" }, 400, cors);

    const lines = [
      "<b>🔔 New inspection request</b>",
      "",
      `<b>Channel:</b> ${esc(CHANNELS[f("mode")] || f("mode") || "—")}`,
      `<b>Name:</b> ${esc(name)}`,
      `<b>Phone:</b> ${esc(phone)}`,
      `<b>Email:</b> ${esc(f("email") || "—")}`,
      `<b>Type:</b> ${esc(f("kind") || "—")}`,
      `<b>Address:</b> ${esc(f("address") || "—")}`,
      `<b>Preferred day:</b> ${esc(f("date") || "—")}`,
      `<b>Time window:</b> ${esc(f("time") || "—")}`,
      `<b>Notes:</b> ${esc(f("notes") || "—")}`,
    ];

    const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!tg.ok) return json({ ok: false, error: "Could not send alert" }, 502, cors);
    return json({ ok: true }, 200, cors);
  },
};

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

/* ------------------------------------------------------------------
 * Website side — the form's submit handler on the live site:
 *
 *   const ENDPOINT = "https://belanger-alerts.<your-account>.workers.dev";
 *
 *   form.addEventListener("submit", async (e) => {
 *     e.preventDefault();
 *     const data = Object.fromEntries(new FormData(form));
 *     data.mode = selectedMode;            // "home" | "phone" | "video"
 *     const res = await fetch(ENDPOINT, {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify(data),
 *     });
 *     if (res.ok) showThankYou(); else showError();
 *   });
 * ------------------------------------------------------------------ */
