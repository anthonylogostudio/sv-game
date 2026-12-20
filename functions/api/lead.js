export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim().slice(0, 80);
    const phone = String(body.phone || "").trim().slice(0, 30);
    if (!name || !phone) {
      return Response.json({ error: "Укажи имя и телефон." }, { status: 400 });
    }
    if (!env.RESEND_API_KEY || !env.LEADS_TO_EMAIL || !env.FROM_EMAIL) {
      return Response.json({ error: "Форма ещё не настроена." }, { status: 503 });
    }
    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.LEADS_TO_EMAIL],
        subject: "Новая заявка с сайта SV GAME",
        text: `Новая заявка на аренду PlayStation 5\\nИмя: ${name}\\nТелефон: ${phone}`
      })
    });
    if (!mail.ok) {
      return Response.json({ error: "Не удалось отправить письмо." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Некорректный запрос." }, { status: 400 });
  }
}
