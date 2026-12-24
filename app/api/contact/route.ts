import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { tooMany } from "@/lib/rate-limit";
import { CONTACT_EMAIL } from "@/lib/contact";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(200),
  subject: z.string().trim().min(1).max(150),
  message: z.string().trim().min(1).max(5000),
});

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: Request) {
  if (tooMany(request, "contact", 5)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 }
    );
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please fill in every field with a valid email address." },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const result = await sendEmail({
    to: process.env.CONTACT_EMAIL || CONTACT_EMAIL,
    replyTo: email,
    subject: `[CI2P website] ${subject.replace(/[\r\n]+/g, " ")}`,
    html: `<p><b>From:</b> ${escape(name)} (${escape(email)})</p>
<p>${escape(message).replace(/\n/g, "<br>")}</p>`,
    text: `From: ${name} (${email})\n\n${message}`,
  });

  if (!result.success) {
    return NextResponse.json(
      { error: "Your message could not be sent." },
      { status: 502 }
    );
  }
  return NextResponse.json({ success: true });
}
