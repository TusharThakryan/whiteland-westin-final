import { NextResponse } from "next/server";

// Handles every lead capture form on the site (hero enquiry, site visit modal,
// lead-qualification quiz, floor-plan gate, footer newsletter).
// Wire LEADS_WEBHOOK_URL to your CRM / Zapier / Sheet catcher to go live -
// until then, leads are validated and logged server-side so nothing is lost.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, phone, email, source, message, configuration, budget, timeline } = body || {};

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone number are required." },
      { status: 400 }
    );
  }

  const phoneDigits = String(phone).replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  const lead = {
    name: String(name).slice(0, 120),
    phone: phoneDigits,
    email: email ? String(email).slice(0, 160) : null,
    message: message ? String(message).slice(0, 1000) : null,
    configuration: configuration || null,
    budget: budget || null,
    timeline: timeline || null,
    source: source || "website",
    receivedAt: new Date().toISOString(),
  };

  // Always log server-side so no lead is lost during local/dev testing.
  console.log("[Whiteland Westin lead]", lead);

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("Lead webhook forwarding failed:", err);
      // Don't fail the user's request just because the webhook is down -
      // the lead is already logged above.
    }
  }

  return NextResponse.json({ ok: true });
}
