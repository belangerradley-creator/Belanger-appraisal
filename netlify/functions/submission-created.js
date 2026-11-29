// Belanger Appraisal Company: sends every website form request to Telegram.
// Netlify runs this automatically after each (non-spam) form submission.
// Needs two environment variables in Netlify: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.

exports.handler = async (event) => {
  const { payload } = JSON.parse(event.body || "{}");
  const d = (payload && payload.data) || {};

  const esc = (v) => String(v || "-").slice(0, 500)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const lines = [
    "<b>🔔 New appraisal request</b>",
    "",
    `<b>Meeting:</b> ${esc(d.meeting)}`,
    `<b>Name:</b> ${esc(d.name)}`,
    `<b>Phone:</b> ${esc(d.phone)}`,
    `<b>Email:</b> ${esc(d.email)}`,
    `<b>Appraising:</b> ${esc(d.kind)}`,
  ];
  if (d.vehicle) lines.push(`<b>Vehicle:</b> ${esc(d.vehicle)}`);
  lines.push(
    `<b>Address:</b> ${esc(d.address)}`,
    `<b>Preferred day:</b> ${esc(d.date)}`,
    `<b>Time window:</b> ${esc(d.time)}`,
    `<b>Notes:</b> ${esc(d.notes)}`
  );

  // Accepts the full token in TELEGRAM_BOT_TOKEN, or split in two:
  // TELEGRAM_BOT_ID (the digits before the colon) + TELEGRAM_BOT_TOKEN (the part after it).
  let token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const botId = (process.env.TELEGRAM_BOT_ID || "").trim().replace(/:$/, "");
  if (botId && !token.includes(":")) token = `${botId}:${token}`;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: lines.join("\n"),
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    console.error("Telegram error:", res.status, await res.text());
    return { statusCode: 502, body: "Telegram send failed" };
  }
  return { statusCode: 200, body: "ok" };
};
