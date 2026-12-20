import { sendMail } from "@/lib/mail";
import { notionEnabled, saveApplicationToNotion } from "@/lib/notion";
import { applicationSchema, type Application } from "@/lib/schemas";
import { handleSubmission } from "@/lib/submissions";

function format(a: Application): string {
  return [
    `Artist / project: ${a.artistName}`,
    `Contact: ${a.contactName}`,
    `Email: ${a.email}`,
    `Phone / WhatsApp: ${a.phone || "-"}`,
    `Genres: ${a.genres || "-"}`,
    `Based in: ${a.basedIn || "-"}`,
    `Press kit: ${a.pressKit || "-"}`,
    "",
    "Links:",
    ...(a.links.length ? a.links.map((l) => `  ${l.platform}: ${l.url}`) : ["  -"]),
    "",
    "Bio / message:",
    a.bio,
  ].join("\n");
}

export async function POST(request: Request) {
  return handleSubmission("apply", request, applicationSchema, async (a) => {
    // Notion and mail are independent: one failing must neither block the other
    // nor fail a submission that already reached a destination (a retry would
    // then create a duplicate).
    const [notion, mail] = await Promise.allSettled([
      notionEnabled() ? saveApplicationToNotion(a).then(() => true) : Promise.resolve(false),
      sendMail({
        subject: `Artist application — ${a.artistName}`,
        text: format(a),
        replyTo: a.email,
      }).then((m) => m.delivered),
    ]);
    if (notion.status === "rejected") console.error("[apply] Notion delivery failed", notion.reason);
    if (mail.status === "rejected") console.error("[apply] mail delivery failed", mail.reason);

    const delivered =
      (notion.status === "fulfilled" && notion.value) || (mail.status === "fulfilled" && mail.value);
    if (!delivered && (notion.status === "rejected" || mail.status === "rejected")) {
      throw new Error("No destination accepted the application");
    }
    return { delivered };
  });
}
