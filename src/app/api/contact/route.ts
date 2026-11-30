import { NextResponse } from "next/server";

const CONTACT_EMAIL = "tasif.grandfleet@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;

const field = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked so bots don't retry.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Strip line breaks from anything that ends up in a header-like field.
  const name = field(body.name, LIMITS.name).replace(/[\r\n]+/g, " ");
  const email = field(body.email, LIMITS.email);
  const subject = field(body.subject, LIMITS.subject).replace(/[\r\n]+/g, " ");
  const message = field(body.message, LIMITS.message);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look valid." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: `Email delivery isn't configured yet. Please reach out directly at ${CONTACT_EMAIL}.` },
      { status: 501 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: CONTACT_EMAIL,
      reply_to: email,
      subject: `[Portfolio] ${subject || "New message"} from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return NextResponse.json(
      { error: `Failed to send message. Please try again later or email ${CONTACT_EMAIL}.` },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
