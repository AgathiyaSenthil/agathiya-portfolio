import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const DEFAULT_TO_EMAIL = "agathiya410@gmail.com";
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getSafeResendDiagnostics(error) {
  return {
    name: typeof error?.name === "string" ? error.name : "UNKNOWN",
    statusCode: typeof error?.statusCode === "number" ? error.statusCode : null,
    message:
      typeof error?.message === "string" ? error.message : "Unknown email error",
  };
}

function getHelpfulClientError(diag) {
  const msg = diag.message.toLowerCase();

  if (
    diag.statusCode === 403 ||
    msg.includes("verify a domain") ||
    msg.includes("only send testing emails")
  ) {
    return "Email sender verification is required before sending to this recipient. Please email agathiya410@gmail.com directly.";
  }

  if (diag.statusCode === 401 || msg.includes("api key")) {
    return "Email service authentication failed on the server. Please reach out directly at agathiya410@gmail.com.";
  }

  return "Sorry, your message could not be delivered right now. Please try again or email agathiya410@gmail.com.";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  const rawName = typeof body?.name === "string" ? body.name : "";
  const rawEmail = typeof body?.email === "string" ? body.email : "";
  const rawMessage = typeof body?.message === "string" ? body.message : "";

  const name = sanitizeHeaderValue(rawName);
  const email = sanitizeHeaderValue(rawEmail);
  const message = rawMessage.trim();

  if (!name) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (name.length > MAX_NAME_LENGTH) {
    return NextResponse.json(
      { error: "Name is too long. Please keep it under 120 characters." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > MAX_EMAIL_LENGTH) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message) {
    return NextResponse.json(
      { error: "Please enter a message before sending." },
      { status: 400 }
    );
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: "Message is too long. Please keep it under 5000 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (!resendApiKey) {
    console.error(
      "Contact API configuration error: RESEND_API_KEY is missing."
    );
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Please reach out directly at agathiya410@gmail.com.",
      },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: contactToEmail,
      replyTo: email,
      subject: `Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #493329; line-height: 1.6; max-width: 600px;">
          <h2 style="margin-bottom: 12px; color: #B55230;">New Portfolio Contact Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #EAE0CE;" />
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message).replace(/\r?\n/g, "<br />")}</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      const diag = getSafeResendDiagnostics(error);
      console.error("Resend email delivery failed:", diag);
      return NextResponse.json(
        { error: getHelpfulClientError(diag) },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your message has been sent directly to my inbox.",
      },
      { status: 200 }
    );
  } catch (error) {
    const diag = getSafeResendDiagnostics(error);
    console.error("Failed to send contact email via Resend:", diag);
    return NextResponse.json(
      { error: getHelpfulClientError(diag) },
      { status: 500 }
    );
  }
}
