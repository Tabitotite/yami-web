// Capas de fondo: luces, estrellas y nubes de atardecer (solo CSS, ligero).
export function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      {Array.from({ length: 45 }, (_, i) => <b key={i} style={{ left: (i * 37.7) % 100 + "%", top: (i * 53.3) % 100 + "%", animationDelay: (i % 9) * .5 + "s" }} />)}
      {[12, 44, 76].map((t, i) => <i key={t} style={{ top: t + "%", animationDuration: 70 + i * 25 + "s", animationDelay: -i * 30 + "s" }} />)}
    </div>
  );
}
