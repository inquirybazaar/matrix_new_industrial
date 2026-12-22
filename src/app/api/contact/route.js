// Forwards contact form enquiries to CONTACT_WEBHOOK_URL (any endpoint that accepts a JSON POST).
const FIELDS = ["name", "phone", "email", "company", "industry", "message"];
const REQUIRED = ["name", "phone", "email", "message"];

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const data = Object.fromEntries(
    FIELDS.map((f) => [f, typeof body?.[f] === "string" ? body[f].trim().slice(0, 2000) : ""])
  );

  if (REQUIRED.some((f) => !data[f])) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    console.error("CONTACT_WEBHOOK_URL is not set, so the enquiry was not delivered.");
    return Response.json({ error: "Contact form is not configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("Contact webhook failed:", error);
    return Response.json({ error: "Could not send enquiry" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
