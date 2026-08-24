// Séparateur en forme de gouttes de vernis à ongles — signature visuelle
// propre au métier, plutôt qu'une ligne ou un dégradé décoratif générique.

export default function PolishDrip({
  color = "#F4D000",
  bg = "#0A0A0A",
  className = "",
}: {
  color?: string;
  bg?: string;
  className?: string;
}) {
  const encodedColor = encodeURIComponent(color);
  const svgTile = `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='30' viewBox='0 0 56 30'><path d='M8,0 L8,14 C8,19 12,22 16,22 C20,22 24,19 24,14 C24,10 20,6 16,0' fill='${encodedColor}'/><path d='M40,0 L40,10 C40,13.5 37,16 34,16 C31,16 28,13.5 28,10 C28,7 31,4 34,0' fill='${encodedColor}' opacity='0.5'/><path d='M52,0 L52,7 C52,9.7 50,11.5 48,11.5 C46,11.5 44,9.7 44,7 C44,5 46,2.5 48,0' fill='${encodedColor}' opacity='0.28'/></svg>`;

  return (
    <div
      className={`w-full h-8 ${className}`}
      style={{
        background: bg,
        backgroundImage: `url("data:image/svg+xml,${svgTile}")`,
        backgroundRepeat: "repeat-x",
        backgroundPosition: "left top",
        backgroundSize: "56px 30px",
      }}
      aria-hidden="true"
    />
  );
}
