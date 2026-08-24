"use client";

import { useState } from "react";
import { salonInfo, prestations } from "@/data/site";
import PolishDrip from "./PolishDrip";

export default function ReservationForm() {
  const [name, setName] = useState("");
  const [prestation, setPrestation] = useState(prestations[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const canSubmit = Boolean(name && date && time);

  function buildWhatsAppLink() {
    const lines = [
      "Bonjour, je souhaite réserver :",
      `— ${prestation}`,
      "",
      `Nom : ${name}`,
      `Date : ${date}`,
      `Heure : ${time}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${salonInfo.whatsappNumber}?text=${text}`;
  }

  return (
    <section id="reservation" className="bg-ink text-cream">
      <PolishDrip color="#F4D000" bg="#0A0A0A" />
      <div className="max-w-xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <p className="font-mono text-opium-yellow text-xs tracking-[0.2em] uppercase mb-2">
          Réservation
        </p>
        <h2 className="font-display text-3xl md:text-4xl mb-3">
          Prenez rendez-vous.
        </h2>
        <p className="font-body text-cream/60 text-sm md:text-base mb-8">
          Remplissez le formulaire — votre demande part directement sur
          WhatsApp, Opium Nail Addict confirme la disponibilité avec vous.
        </p>

        <form className="grid gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wide text-cream/50 mb-1.5">
              Nom
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom"
              className="w-full rounded-lg bg-cream/5 border border-cream/15 px-4 py-3 font-body text-cream placeholder:text-cream/30 focus:outline-none focus:ring-2 focus:ring-opium-yellow/60"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wide text-cream/50 mb-1.5">
              Prestation
            </label>
            <div className="grid grid-cols-2 gap-2">
              {prestations.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrestation(p)}
                  className={`rounded-lg py-3 font-body text-sm font-medium transition-colors ${
                    prestation === p
                      ? "bg-opium-yellow text-ink"
                      : "bg-cream/5 border border-cream/15 text-cream/70 hover:bg-cream/10"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wide text-cream/50 mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg bg-cream/5 border border-cream/15 px-4 py-3 font-body text-cream focus:outline-none focus:ring-2 focus:ring-opium-yellow/60 [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wide text-cream/50 mb-1.5">
                Heure
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-lg bg-cream/5 border border-cream/15 px-4 py-3 font-body text-cream focus:outline-none focus:ring-2 focus:ring-opium-yellow/60 [color-scheme:dark]"
              />
            </div>
          </div>

          <a
            href={canSubmit ? buildWhatsAppLink() : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!canSubmit}
            onClick={(e) => {
              if (!canSubmit) e.preventDefault();
            }}
            className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-body font-semibold transition-colors ${
              canSubmit
                ? "bg-opium-yellow text-ink hover:bg-cream cursor-pointer"
                : "bg-cream/10 text-cream/30 cursor-not-allowed"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.03.24-3.46-.72-2.93-1.16-4.8-4.13-4.94-4.32-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.29.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.68-.17 1.36Z" />
            </svg>
            Réserver sur WhatsApp
          </a>
          {!canSubmit && (
            <p className="text-center font-body text-[12px] text-cream/35">
              Remplissez le nom, la date et l&apos;heure pour activer la
              réservation.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
