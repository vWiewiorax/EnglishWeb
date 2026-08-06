import nodemailer from "nodemailer";

const isSmtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);

export async function sendPasswordResetEmail({ to, url }: { to: string; url: string }) {
  if (!isSmtpConfigured()) {
    // Local development fallback – the link is printed instead of being e-mailed.
    console.info(`[mail] Link do resetu hasła dla ${to}: ${url}`);
    return { delivered: false as const };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM ?? "LinguaFlow <noreply@linguaflow.app>",
    to,
    subject: "Reset hasła w LinguaFlow",
    text: `Aby ustawić nowe hasło, otwórz link: ${url}\n\nLink jest aktywny przez 60 minut.`,
    html: `<p>Aby ustawić nowe hasło, kliknij poniższy link:</p>
<p><a href="${url}">Ustaw nowe hasło</a></p>
<p>Link jest aktywny przez 60 minut. Jeśli nie prosiłeś o zmianę hasła, zignoruj tę wiadomość.</p>`,
  });

  return { delivered: true as const };
}
