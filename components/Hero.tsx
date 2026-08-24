import { salonInfo } from "@/data/site";
import PlaceholderImage from "./PlaceholderImage";

export default function Hero() {
  return (
    <section id="top" className="relative bg-ink text-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <p className="font-mono text-opium-yellow text-xs tracking-[0.2em] uppercase mb-4">
            {salonInfo.city}
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-5">
            Des ongles<br />qui font{" "}
            <span className="bg-opium-yellow text-ink px-2">tourner</span>{" "}
            les têtes.
          </h1>
          <p className="font-body text-cream/65 text-base md:text-lg max-w-md mb-8">
            Manucure et pédicure sur-mesure, à Libreville. Réservez votre
            créneau en quelques secondes.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#reservation"
              className="inline-flex items-center rounded-full bg-opium-yellow text-ink font-body font-semibold text-sm px-6 py-3.5 hover:bg-cream transition-colors"
            >
              Réserver maintenant
            </a>
            <a
              href="#galerie"
              className="inline-flex items-center rounded-full border border-cream/30 text-cream font-body font-medium text-sm px-6 py-3.5 hover:bg-cream/10 transition-colors"
            >
              Voir le travail
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-cream/10">
          <PlaceholderImage
            src="/images/hero/hero.jpeg"
            alt="Opium Nail Addict — manucure"
            label="Remplacer par hero-1.jpg"
            dark
          />
        </div>
      </div>
    </section>
  );
}
