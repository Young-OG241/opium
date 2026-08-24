import { salonInfo } from "@/data/site";

export default function Footer() {
  return (
    <footer id="contact" className="bg-cream text-ink border-t border-ink/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="font-display text-lg mb-1">
            OPIUM <span className="bg-opium-yellow px-1.5">NAIL ADDICT</span>
          </p>
          <p className="font-body text-sm text-ink/55">{salonInfo.tagline}</p>
        </div>

        <div className="font-body text-sm space-y-1 md:text-right">
          <a
            href={`https://wa.me/${salonInfo.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-60 transition-opacity"
          >
            {salonInfo.phoneDisplay}
          </a>
          <p className="text-ink/55">{salonInfo.city}</p>
        </div>
      </div>
      <div className="border-t border-ink/10 py-4 text-center font-mono text-[11px] text-ink/35">
        © {new Date().getFullYear()} Opium Nail Addict · Libreville
      </div>
    </footer>
  );
}
