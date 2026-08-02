"use client";

import { useState, type FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function AppointmentForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          message: formData.get("message"),
          petName: formData.get("petName"),
          petSpecies: formData.get("petSpecies"),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-xl shadow-navy-900/10 ring-1 ring-navy-100 md:p-8"
    >
      <h2 className="font-serif text-xl font-bold text-navy-900 md:text-2xl">
        Book a consultation
      </h2>
      <p className="mt-1 text-sm text-navy-500">
        Fill out the form and we&apos;ll get back to you as soon as possible.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-medium text-navy-700">
            Full name *
          </label>
          <input id="name" name="name" type="text" required className={inputClass} placeholder="John Smith" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-xs font-medium text-navy-700">
            Phone *
          </label>
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="07xx xxx xxx" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="mb-1 block text-xs font-medium text-navy-700">
            Email *
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="email@example.com" />
        </div>
        <div>
          <label htmlFor="petName" className="mb-1 block text-xs font-medium text-navy-700">
            Pet name *
          </label>
          <input id="petName" name="petName" type="text" required className={inputClass} placeholder="Rex" />
        </div>
        <div>
          <label htmlFor="petSpecies" className="mb-1 block text-xs font-medium text-navy-700">
            Pet species *
          </label>
          <select id="petSpecies" name="petSpecies" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Select species
            </option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Rabbit">Rabbit</option>
            <option value="Bird">Bird</option>
            <option value="Hamster">Hamster</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1 block text-xs font-medium text-navy-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className={inputClass}
            placeholder="Briefly describe the reason for your visit..."
          />
        </div>
      </div>

      {status === "success" && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Your request was sent successfully! We&apos;ll contact you soon.
        </p>
      )}

      {status === "error" && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send request"}
      </button>
    </form>
  );
}
