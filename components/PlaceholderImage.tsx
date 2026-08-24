"use client";

import { useEffect, useState, ReactNode } from "react";

// Affiche la vraie photo si le fichier existe dans /public/images/,
// sinon retombe sur un placeholder avec le nom du fichier attendu.
//
// La vérification se fait entièrement côté client via un objet Image()
// chargé en useEffect (plutôt que sur l'évènement onError d'un <img>
// directement), pour éviter un piège React/SSR : si l'image échoue très
// vite, l'évènement d'erreur natif peut se déclencher avant que React
// ait fini d'attacher ses gestionnaires pendant l'hydratation, et
// l'échec passerait alors inaperçu.

type Props = {
  src: string;
  alt: string;
  label?: ReactNode;
  className?: string;
  dark?: boolean; // true = fond sombre (ex: section Hero), adapte le contraste du placeholder
};

export default function PlaceholderImage({
  src,
  alt,
  label,
  className = "",
  dark = false,
}: Props) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const fileName = src.split("/").pop();

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => {
      if (!cancelled) setStatus("ok");
    };
    img.onerror = () => {
      if (!cancelled) setStatus("error");
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (status !== "ok") {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 border ${
          dark
            ? "bg-cream/[0.04] border-cream/15"
            : "bg-ink/[0.04] border-ink/10"
        } ${className}`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={dark ? "text-cream/30" : "text-ink/25"}
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span
          className={`font-mono text-[10px] uppercase tracking-wide text-center px-2 ${
            dark ? "text-cream/40" : "text-ink/35"
          }`}
        >
          {label ?? `Remplacer par ${fileName}`}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
