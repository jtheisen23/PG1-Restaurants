import { NextResponse } from "next/server";

/**
 * Receives a job application and forwards it to wherever PG1 actually wants it.
 *
 * Deliberately fails closed: if no destination is configured, it returns 503 and
 * the UI tells the applicant to phone or email instead. A form that silently
 * drops real applications is worse than no form.
 *
 * Configure ONE of:
 *   APPLICATIONS_WEBHOOK_URL  — POST the JSON payload anywhere (ATS, Zapier, Make)
 *   RESEND_API_KEY + APPLICATIONS_TO_EMAIL (+ optional APPLICATIONS_FROM_EMAIL)
 */

const REQUIRED = ["firstName", "lastName", "email", "position", "brand", "startDate", "location"] as const;

const MAX_FIELD_LENGTH = 5000;

type Payload = Record<string, string>;

function validate(body: unknown): { ok: true; data: Payload } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request body." };
  }

  const data: Payload = {};
  for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
    if (typeof value !== "string") continue;
    if (value.length > MAX_FIELD_LENGTH) {
      return { ok: false, error: `The field "${key}" is too long.` };
    }
    data[key] = value.trim();
  }

  for (const field of REQUIRED) {
    if (!data[field]) return { ok: false, error: "Please fill in every required field." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  return { ok: true, data };
}

function asText(data: Payload) {
  const label: Record<string, string> = {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    position: "Position",
    brand: "Brand",
    startDate: "Available start date",
    location: "Desired location",
    source: "How they heard about us",
    referredBy: "Referred by",
    formerEmployers: "Former employers",
    about: "About them",
  };

  return Object.entries(data)
    .map(([k, v]) => `${label[k] ?? k}: ${v}`)
    .join("\n");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const result = validate(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  const { data } = result;

  const webhook = process.env.APPLICATIONS_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.APPLICATIONS_TO_EMAIL;

  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }),
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: "We couldn't submit your application. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  }

  if (resendKey && toEmail) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.APPLICATIONS_FROM_EMAIL ?? "careers@pg1restaurants.com",
        to: [toEmail],
        reply_to: data.email,
        subject: `Application — ${data.firstName} ${data.lastName} — ${data.position} (${data.brand})`,
        text: asText(data),
      }),
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: "We couldn't submit your application. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  }

  // Nothing configured — tell the client so it can show the phone/email fallback.
  return NextResponse.json(
    { error: "Applications destination is not configured." },
    { status: 503 },
  );
}
