import { NextResponse } from "next/server";
import { Resend } from "resend";

type AppointmentPayload = {
  name: string;
  phone: string;
  email: string;
  message?: string;
  petName: string;
  petSpecies: string;
};

function validatePayload(body: unknown): body is AppointmentPayload {
  if (!body || typeof body !== "object") return false;
  const data = body as Record<string, unknown>;
  return (
    typeof data.name === "string" &&
    data.name.trim().length > 0 &&
    typeof data.phone === "string" &&
    data.phone.trim().length > 0 &&
    typeof data.email === "string" &&
    data.email.includes("@") &&
    typeof data.petName === "string" &&
    data.petName.trim().length > 0 &&
    typeof data.petSpecies === "string" &&
    data.petSpecies.trim().length > 0
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!validatePayload(body)) {
      return NextResponse.json(
        { error: "Invalid data. Please check all required fields." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const toEmail = process.env.APPOINTMENT_TO_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (!toEmail || !fromEmail) {
      return NextResponse.json(
        { error: "Email configuration is incomplete." },
        { status: 503 }
      );
    }

    const { name, phone, email, message, petName, petSpecies } = body;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Appointment request — ${petName} (${petSpecies})`,
      html: `
        <h2>New appointment request</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px;font-weight:bold;">Name:</td><td style="padding:8px;">${name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Phone:</td><td style="padding:8px;">${phone}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Email:</td><td style="padding:8px;">${email}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Pet:</td><td style="padding:8px;">${petName} (${petSpecies})</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Message:</td><td style="padding:8px;">${message || "—"}</td></tr>
        </table>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Could not send the email. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "A server error occurred." },
      { status: 500 }
    );
  }
}
