"use client";

import { useState, type FormEvent } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ContactForm() {
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [onderwerp, setOnderwerp] = useState(
    "Bestaande website (beheer / verbetering / SEO)"
  );
  const [bericht, setBericht] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const cleanNaam = naam.trim();
    const cleanEmail = email.trim();
    const cleanOnderwerp = onderwerp.trim();
    const cleanBericht = bericht.trim();

    if (!cleanNaam || !cleanEmail || !cleanOnderwerp || !cleanBericht) {
      setStatus("error");
      setErrorMessage("Vul alle verplichte velden in.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          naam: cleanNaam,
          email: cleanEmail,
          onderwerp: cleanOnderwerp,
          bericht: cleanBericht,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.error || "Verzenden is niet gelukt.");
      }

      // GTM / GA4 conversie-event versturen (zonder persoonsgegevens)
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "contact_form_submit",
          form_name: "contactformulier",
          form_topic: cleanOnderwerp,
          page_path: window.location.pathname,
        });

        if (typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", {
            event_category: "contact",
            event_label: cleanOnderwerp,
            page_path: window.location.pathname,
          });
        }
      }

      setStatus("sent");
      setNaam("");
      setEmail("");
      setOnderwerp("Bestaande website (beheer / verbetering / SEO)");
      setBericht("");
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
    <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-naam"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Naam *
          </label>
          <input
            id="contact-naam"
            name="naam"
            type="text"
            required
            value={naam}
            onChange={(e) => setNaam(e.target.value)}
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
          htmlFor="contact-onderwerp"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
        >
          Waar gaat je vraag over? *
        </label>
        <select
          id="contact-onderwerp"
          name="onderwerp"
          value={onderwerp}
          onChange={(e) => setOnderwerp(e.target.value)}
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
          htmlFor="contact-bericht"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
        >
          Bericht *
        </label>
        <textarea
          id="contact-bericht"
          name="bericht"
          rows={4}
          required
          value={bericht}
          onChange={(e) => setBericht(e.target.value)}
          placeholder="Vertel kort waar we je mee kunnen helpen in Overijssel, Gelderland, Noord-Brabant of op afstand..."
          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-400 focus:outline-none"
        />
      </div>

      {status === "sent" && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">
          Bedankt voor je bericht! We hebben je een bevestiging gestuurd en
          nemen zo snel mogelijk contact met je op.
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