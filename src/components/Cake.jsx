import { useState } from "react";
import { motion } from "framer-motion";
import { burst } from "../utils";

const INK = "#4a2670";
const ciclo = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" });
const PISOS = [[45, 222, 210, "#d5baff", "#7c54bd"], [70, 170, 160, "#ffdbe9", "#d8739f"], [95, 120, 110, "#eadcff", "#9d75d8"]];
const FRUTAS = [[104, 120], [196, 120], [78, 170], [222, 170], [54, 222], [246, 222]];

export function Cake() {
  const [v, setV] = useState([true, true, true, true, true]);
  const [corte, setCorte] = useState(false);
  const [chispas, setChispas] = useState([]);
  const fin = v.every((x) => !x);
  const apagar = (i) => {
    const n = v.map((x, j) => (j === i ? false : x));
    setV(n);
    if (n.every((x) => !x)) burst("🎉✨💜🌸");
  };
  const soplar = () => v.forEach((_, i) => setTimeout(() => setV((a) => a.map((x, j) => (j === i ? false : x))), i * 180));
  const decorar = () => setChispas((c) => [...c, ...Array.from({ length: 10 }, () => [75 + Math.random() * 150, 140 + Math.random() * 110, Math.random() * 180])].slice(-60));
  return (
    <div className="max-w-md mx-auto mt-6">
      <svg viewBox="0 0 300 300" className="w-full overflow-visible">
        <ellipse cx="150" cy="276" rx="135" ry="18" fill="#f7ecff" />
        <ellipse cx="150" cy="272" rx="122" ry="13" fill="#cbb0ee" />
        <motion.g style={{ originY: 1, cursor: "pointer" }} whileTap={{ scaleX: 1.08, scaleY: .9 }} onClick={decorar}>
          {PISOS.map(([x, y, w, a, b], i) => (
            <g key={y}>
              <linearGradient id={"piso" + i}><stop stopColor={b} /><stop offset=".35" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
              <path d={`M${x} ${y}v42a${w / 2} 14 0 0 0 ${w} 0v-42z`} fill={`url(#piso${i})`} />
              <path d={`M${x} ${y}` + `q${w / 16} ${30} ${w / 8} 0`.repeat(8) + "z"} fill="#fff7fc" />
              <ellipse cx="150" cy={y} rx={w / 2} ry="13" fill="#fff7fc" />
            </g>
          ))}
          {chispas.map(([x, y, r], i) => <motion.rect key={i} x={x} width="9" height="3.5" rx="2" fill={["#ffe08a", "#8fd3c1", "#ff7fab"][i % 3]} initial={{ y: y - 90, rotate: 0 }} animate={{ y, rotate: r }} />)}
          {FRUTAS.map(([x, y], i) => (
            <motion.g key={x} animate={{ y: [0, -4, 0] }} transition={ciclo(2, i * .25)}>
              <path d={`M${x} ${y + 10}c-18-9-14-24 0-18 14-6 18 9 0 18`} fill="#ff5f8f" />
              <path d={`M${x - 7} ${y - 9}l7 5 7-5`} stroke="#8fbf62" strokeWidth="4" fill="none" />
            </motion.g>
          ))}
          {[126, 174].map((x) => fin
            ? <path key={x} d={`M${x - 8} 194q8-10 16 0`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
            : <g key={x} className="blink"><circle cx={x} cy="192" r="7" fill={INK} /><circle cx={x + 2} cy="189" r="2.5" fill="#fff" /></g>)}
          <path d={fin ? "M139 197q11 20 22 0z" : "M141 199q9 9 18 0"} stroke={INK} strokeWidth="3.5" fill={fin ? "#ff7fab" : "none"} strokeLinecap="round" />
          {[108, 192].map((x) => <ellipse key={x} cx={x} cy="202" rx="10" ry="6" fill="#ff5f8f" opacity=".45" />)}
          <text x="150" y="253" textAnchor="middle" fontSize="26" fill="#fff" fontFamily="Gloock">Yami</text>
        </motion.g>
        {v.map((on, i) => (
          <g key={i} transform={`translate(${118 + i * 16} ${i % 2 ? 68 : 76})`} onClick={() => apagar(i)} style={{ cursor: "pointer" }}>
            <rect x="-8" y="-28" width="16" height="72" fill="transparent" />
            <rect x="-4" width="8" height={i % 2 ? 52 : 44} rx="3" fill={i % 2 ? "#8fd3c1" : "#ffd36e"} />
            <path d="M-4 12l8-6M-4 26l8-6M-4 40l8-6" stroke="#fff" strokeWidth="2" />
            {on ? (
              <motion.g animate={{ scaleY: [1, 1.2, .92, 1], rotate: [-4, 4, -4] }} transition={ciclo(.6, i * .1)} style={{ originY: 1 }}>
                <ellipse cy="-13" rx="13" ry="17" fill="#ffc14d" opacity=".3" />
                <path d="M0-26Q12-6 0-2Q-12-6 0-26" fill="#ffb02e" /><path d="M0-15Q6-6 0-4Q-6-6 0-15" fill="#fff6c9" />
              </motion.g>
            ) : <motion.circle r="6" fill="#eee" initial={{ y: -8, opacity: .9 }} animate={{ y: -55, x: 8, opacity: 0, scale: 2 }} transition={{ duration: 1.5 }} />}
          </g>
        ))}
        {corte && (
          <motion.g initial={{ x: -70, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", delay: .1 }}>
            <ellipse cx="300" cy="272" rx="38" ry="9" fill="#fff" />
            <path d="M272 240l52-12v36l-52 8z" fill="#ffd0e0" /><path d="M272 252l52-11v9l-52 10z" fill="#fff7fc" />
            <path d="M272 240l34-22 18 10z" fill="#fff7fc" /><circle cx="305" cy="222" r="8" fill="#ff5f8f" />
          </motion.g>
        )}
      </svg>
      <p aria-live="polite" className="min-h-[3.5rem] text-lg">
        {corte ? "El primer pedazo es para ti, Yami. Gracias por caerme tan bien. 💜" : fin ? "Cierra los ojos y pide un deseo... 🌠" : "Sopla las velas y toca el pastel para decorarlo."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button className="btn" onClick={() => { decorar(); burst("🍓✨"); }}>Decorar</button>
        {!fin && <button className="btn" onClick={soplar}>Soplar las velas</button>}
        {fin && <button className="btn" onClick={() => setCorte(!corte)}>{corte ? "Guardar el pedazo" : "Cortar el pastel 🍰"}</button>}
        {fin && <button className="btn" onClick={() => { setCorte(false); setV(v.map(() => true)); }}>Encender de nuevo</button>}
      </div>
    </div>
  );
}
