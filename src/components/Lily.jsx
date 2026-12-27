const TONOS = { "#fff8ee": ["#f6e58d", "#fffdf6", "#d8c6ec"], "#f7c6da": ["#d92f7c", "#fbb4d2", "#fff0f6"], "#d9c2ff": ["#6b35b8", "#b892f5", "#f3eaff"] };
const PETALO = "M0 3C-9-3-25-20-19-36C-16-46-6-48 0-60C4-49 16-47 20-35C25-19 10-4 0 3Z";

// Flor de lirio centrada en (0,0): sépalos detrás, pétalos delante, pecas y estambres.
export function Bloom({ c }) {
  const id = "t" + c.slice(1), [centro, medio, borde] = TONOS[c];
  return (
    <g>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-58">
        <stop stopColor="#cfe58a" /><stop offset=".22" stopColor={centro} /><stop offset=".6" stopColor={medio} /><stop offset="1" stopColor={borde} />
      </linearGradient>
      <g className="abre">
        {[60, 180, 300, 0, 120, 240].map((a, i) => (
          <g key={a} transform={`rotate(${a}) scale(${i < 3 ? ".82 1" : "1"})`}>
            <path d={PETALO} fill="#2a1044" opacity=".22" transform="translate(2 3)" />
            <path d={PETALO} fill={`url(#${id})`} stroke={borde} strokeWidth=".9" />
            {i < 3 && <path d={PETALO} fill="#4b1d6b" opacity=".16" />}
            <path d="M-1-2Q-3-28 0-54Q3-28 1-2Z" fill="#fff" opacity=".45" />
            <path d="M-3-6Q-13-18-12-34M3-6Q13-18 12-34" stroke={centro} fill="none" strokeWidth=".8" opacity=".55" />
            {i > 2 && <path d="M-5-13h.1M5-15h.1M-8-20h.1M6-23h.1M-4-24h.1M9-17h.1" stroke="#7d1f5c" strokeWidth="2" strokeLinecap="round" />}
          </g>
        ))}
      </g>
      {[[-24, -22], [-15, -36], [2, -40], [18, -33], [26, -17], [-4, -48]].map(([x, y], i) => (
        <g key={x}>
          <path d={`M0 0Q${x * .1} ${y * .8} ${x} ${y}`} stroke="#e2f2a8" fill="none" strokeWidth="1.3" strokeLinecap="round" />
          {i < 5 ? <ellipse cx={x} cy={y} rx="5" ry="2" fill="#b4471f" transform={`rotate(${x * 2.4} ${x} ${y})`} /> : <circle cx={x} cy={y} r="3" fill="#a8cc5c" />}
        </g>
      ))}
    </g>
  );
}

export function Lily({ c, s }) {
  return (
    <svg viewBox="0 0 100 180" width={s} className="sway" role="img" aria-label="lirio">
      <path d="M50 60Q43 120 50 180" stroke="#6f9a68" strokeWidth="3.5" fill="none" />
      <path d="M48 160Q14 145 10 96Q42 118 48 160M49 140Q80 125 90 92Q55 100 49 140" fill="#83ad78" />
      <g transform="translate(50 56)"><Bloom c={c} /></g>
    </svg>
  );
}

// Ramo para las esquinas de la portada: tres lirios y un capullo.
export function Ramo({ lado }) {
  return (
    <svg viewBox="0 0 220 260" className={"ramo " + lado} aria-hidden="true">
      <g className="sway">
        <path d="M70 260Q62 180 60 108M76 260Q100 200 148 160M66 260Q40 210 34 180M72 260Q100 140 122 62" stroke="#6f9a68" strokeWidth="4" fill="none" />
        <path d="M70 260Q4 220 8 140Q52 190 70 260M74 260Q130 250 190 196Q112 196 74 260M72 250Q60 160 90 120Q96 190 72 250" fill="#6d9871" />
        <path d="M122 66C108 48 112 26 128 10C140 30 138 52 122 66Z" fill="#f7c6da" stroke="#e879a6" />
        <g transform="translate(60 105) rotate(-18) scale(1.15)"><Bloom c="#fff8ee" /></g>
        <g transform="translate(150 158) rotate(34)"><Bloom c="#f7c6da" /></g>
        <g transform="translate(34 182) rotate(-40) scale(.75)"><Bloom c="#d9c2ff" /></g>
      </g>
    </svg>
  );
}
