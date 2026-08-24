import { galleryPhotos } from "@/data/site";
import PlaceholderImage from "./PlaceholderImage";

export default function Gallery() {
  return (
    <section id="galerie" className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
      <div className="mb-10 md:mb-12">
        <p className="font-mono text-ink/40 text-xs tracking-[0.2em] uppercase mb-2">
          Portfolio
        </p>
        <h2 className="font-display text-3xl md:text-4xl">
          Le travail parle de lui-même.
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {galleryPhotos.map((file, i) => (
          <div
            key={file}
            className="relative aspect-square rounded-xl overflow-hidden"
          >
            <PlaceholderImage
              src={`/images/gallery/${file}`}
              alt={`Réalisation Opium Nail Addict ${i + 1}`}
              label={`Remplacer par ${file}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
