"use server";

import { Resend } from "resend";

export type ContactState = {
  ok: boolean;
  message: string;
};

function str(data: FormData, key: string) {
  return (data.get(key) ?? "").toString().trim();
}

export async function submitQuote(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const firstName = str(formData, "firstName");
  const lastName = str(formData, "lastName");
  const email = str(formData, "email");
  const phone = str(formData, "phone");
  const message = str(formData, "message");

  // Basic server-side validation — Server Functions are reachable directly via POST.
  if (!firstName || !lastName) {
    return { ok: false, message: "Please enter your first and last name." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (!message) {
    return { ok: false, message: "Please include a short message." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "info@cjacksoncontractors.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  // When no API key is configured (e.g. local development) we still accept the
  // request and log it so the form is fully testable without credentials.
  if (!apiKey) {
    console.info("[quote request — RESEND_API_KEY not set, not emailed]", {
      firstName,
      lastName,
      email,
      phone,
      message,
    });
    return {
      ok: true,
      message: "Thanks! Your request has been received. We'll be in touch soon.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `C. Jackson Contractors <${from}>`,
      to,
      replyTo: email,
      subject: `New quote request from ${firstName} ${lastName}`,
      text: [
        `Name:  ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone || "—"}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return {
        ok: false,
        message: "Something went wrong sending your request. Please try again.",
      };
    }
  } catch (err) {
    console.error("Resend threw:", err);
    return {
      ok: false,
      message: "Something went wrong sending your request. Please try again.",
    };
  }

  return {
    ok: true,
    message: "Thanks! Your request has been received. We'll be in touch soon.",
  };
}
