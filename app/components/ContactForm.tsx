"use client";

import { useActionState } from "react";
import { submitQuote, type ContactState } from "../actions";

const initialState: ContactState = { ok: false, message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);

  const fieldClass =
    "w-full rounded-md border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 outline-none transition focus:border-white focus:bg-white/15";

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="sr-only">
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            placeholder="First Name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="lastName" className="sr-only">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            placeholder="Last Name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Email"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="sr-only">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Phone"
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Message"
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand transition hover:bg-mist disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send Request"}
      </button>

      {state.message && (
        <p
          role="status"
          className={`text-sm ${state.ok ? "text-emerald-200" : "text-red-200"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
