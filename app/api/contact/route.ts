import { sendMail } from "@/lib/mail";
import { contactSchema } from "@/lib/schemas";
import { isLiveSoon } from "@/lib/site-mode";
import { handleSubmission } from "@/lib/submissions";

export async function POST(request: Request) {
  // The contact page is hidden while the holding page shows.
  if (isLiveSoon) return Response.json({ error: "Not found." }, { status: 404 });
  return handleSubmission("contact", request, contactSchema, async (c) => {
    const subject = c.artist ? `Booking inquiry — ${c.artist}` : `Inquiry — ${c.name}`;
    return sendMail({
      subject,
      replyTo: c.email,
      text: [
        `Name: ${c.name}`,
        `Email: ${c.email}`,
        `Company: ${c.company || "-"}`,
        `Artist of interest: ${c.artist || "-"}`,
        "",
        c.message,
      ].join("\n"),
    });
  });
}
