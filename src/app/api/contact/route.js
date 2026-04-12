import { NextResponse } from "next/server";

const CONTACT_EMAIL = "amandadevyana16@gmail.com";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildMailtoUrl({ email, subject, message, name }) {
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ];

  const params = new URLSearchParams({
    subject: `[Portfolio] ${subject}`,
    body: lines.join("\n"),
  });

  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request format" }, { status: 400 });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const subject = (data.subject || "").trim();
  const message = (data.message || "").trim();

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Incomplete data" }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey) {
    return NextResponse.json({
      success: true,
      fallback: true,
      targetEmail: toEmail,
      mailtoUrl: buildMailtoUrl({ email, subject, message, name }),
      message: `The email client will open to send to ${toEmail}`,
    });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <h2>New Message From the Portfolio</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr>
          <p>${safeMessage}</p>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      return NextResponse.json({ error: `Resend error: ${errText}` }, { status: 502 });
    }

    return NextResponse.json({ success: true, targetEmail: toEmail });
  } catch {
    return NextResponse.json({
      success: true,
      fallback: true,
      targetEmail: toEmail,
      mailtoUrl: buildMailtoUrl({ email, subject, message, name }),
      message: `Automatic sending failed. The email client will open to send to ${toEmail}`,
    });
  }
}
