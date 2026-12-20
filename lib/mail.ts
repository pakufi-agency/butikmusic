import "server-only";

export type MailMessage = {
  subject: string;
  text: string;
  replyTo?: string;
};

export type MailResult = { delivered: boolean; transport: string };

/**
 * Sends a form submission to info@butikmusic.com.
 *
 * TODO(mail): this is a STUB. Plug in a real transport before relying on it.
 *   1. Pick a provider (Resend, Postmark, SES, SMTP via nodemailer…).
 *   2. Set MAIL_TRANSPORT to its name and MAIL_API_KEY / MAIL_FROM in the env.
 *   3. Add a branch below that calls the provider and returns { delivered: true }.
 * Never hard-code keys here.
 *
 * Until then, MAIL_TRANSPORT=console (the default) only logs the message.
 */
export async function sendMail(message: MailMessage): Promise<MailResult> {
  const transport = process.env.MAIL_TRANSPORT ?? "console";
  const to = process.env.MAIL_TO ?? "info@butikmusic.com";

  switch (transport) {
    case "console": {
      // Full text only in development: production logs are retained and
      // readable from the hosting dashboard, so no personal data goes there.
      if (process.env.NODE_ENV === "production") {
        console.info(`[mail:stub] message received for ${to} (not sent: no transport configured)`);
      } else {
        console.info(
          `[mail:stub] → ${to}\nSubject: ${message.subject}\nReply-To: ${message.replyTo ?? "-"}\n\n${message.text}`,
        );
      }
      return { delivered: false, transport };
    }
    // case "resend": { ... return { delivered: true, transport }; }
    default:
      throw new Error(`Mail transport "${transport}" is not implemented yet (see lib/mail.ts).`);
  }
}
