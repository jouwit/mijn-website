"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Bestaande website (beheer / verbetering / SEO)");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Verzenden is niet gelukt.");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setTopic("Bestaande website (beheer / verbetering / SEO)");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Er ging iets mis bij het verzenden. Mail gerust direct naar info@jouwit.nl."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Naam *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jouw naam"
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            E-mailadres *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="naam@voorbeeld.nl"
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
        >
          Waar gaat je vraag over?
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm text-white transition focus:border-blue-400 focus:outline-none"
        >
          <option value="Bestaande website (beheer / verbetering / SEO)">
            Bestaande website (beheer, verbetering, SEO of campagnes)
          </option>
          <option value="Microsoft 365 & Azure advies (zakelijk)">
            Microsoft 365 &amp; Azure advies (onafhankelijke analyse)
          </option>
          <option value="Computerhulp & laptop service (particulier)">
            Computerhulp &amp; laptop service (€ 45/uur, no cure no pay)
          </option>
          <option value="Overige vraag">Overige vraag</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
        >
          Bericht *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Vertel kort waar we je mee kunnen helpen in Almelo, Enschede, Twente of op afstand..."
          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400 focus:outline-none"
        />
      </div>

      {status === "sent" && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">
          Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {errorMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Versturen..." : "Verstuur bericht →"}
        </button>

        <p className="text-xs text-slate-400">
          Of mail direct naar{" "}
          <a
            href="mailto:info@jouwit.nl"
            className="font-semibold text-blue-300 underline hover:text-blue-200"
          >
            info@jouwit.nl
          </a>
        </p>
      </div>
    </form>
  );
}