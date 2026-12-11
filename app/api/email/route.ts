import { Unosend } from "@unosend/node";
import { NextResponse } from "next/server";
import { contactEmail } from "@/app/lib/constants";
import { validateContactForm } from "@/app/lib/contactForm";

const unosend = new Unosend(process.env.UNOSEND_API_KEY!);

const FROM_ADDRESS = "contact@connorkfitz.com";

const MIN_FILL_TIME_MS = 3000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recentSubmissions.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) {
    recentSubmissions.set(ip, hits);
    return true;
  }
  hits.push(now);
  recentSubmissions.set(ip, hits);
  return false;
}

function getClientIp(req: Request) {
  return (
    req.headers.get("x-nf-client-connection-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, email, message, reference, startedAt } = body as Record<string, unknown>;

  if (typeof reference === "string" && reference.trim() !== "") {
    console.warn("[contact] Dropped submission: honeypot field was filled");
    return NextResponse.json({ success: true });
  }

  if (typeof startedAt !== "number" || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    console.warn("[contact] Dropped submission: form was submitted too quickly");
    return NextResponse.json({ success: true });
  }

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const errors = validateContactForm({ name, email, message });
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Invalid form data", fields: errors }, { status: 400 });
  }

  const ip = getClientIp(req);
  if (ip && isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  const trimmedEmail = email.trim();
  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(trimmedEmail);
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br>");

  const { data, error } = await unosend.emails.send({
    from: FROM_ADDRESS,
    to: contactEmail,
    replyTo: trimmedEmail,
    subject: `Portfolio Contact Form Message from ${name.trim().replace(/[\r\n]+/g, " ")}`,
    html: `<p>Name: ${safeName}</p><p>Email: ${safeEmail}</p><p>Message:<br>${safeMessage}</p>`
  });

  if (error) {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
