import { useState } from "react";
import { motion } from "framer-motion";
import { burst } from "../utils";
import { HeladoKawaii, Tilt } from "./Kawaii.jsx";

export function Pistachio() {
  const [n, setN] = useState(0);
  const [mimo, setMimo] = useState(0);
  const [top, setTop] = useState([]);
  const fin = n >= 4, feliz = n > 0 || mimo % 2 === 1;
  const morder = () => { setN(fin ? 0 : n + 1); if (fin) setTop([]); else burst("💚"); };
  const chispas = () => setTop((t) => [...t, ...Array.from({ length: 8 }, () => [200 + Math.random() * 50, 72 + Math.random() * 55, Math.random() * 180])].slice(-32));
  return (
    <section className="bg-[#dcecc4] text-[#33442a]">
      <h2>El rincón del pistacho</h2>
      <p>Un pequeño rincón con sabor a pistacho, porque hasta los detalles más pequeños dicen mucho de ti.</p>
      <Tilt ancho={460}>
        <svg viewBox="0 0 300 236" className="w-full overflow-visible">
          <radialGradient id="piel" cx=".4" cy=".35"><stop stopColor="#fff0e2" /><stop offset="1" stopColor="#f3bd9a" /></radialGradient>
          <linearGradient id="pelo" x2="1" y2="1"><stop stopColor="#8d5c8c" /><stop offset="1" stopColor="#3d2342" /></linearGradient>
          <circle cx="150" cy="112" r="108" fill="#fff" opacity=".55" />
          {[[24, 40], [282, 46], [276, 176], [18, 160]].map(([x, y], i) => (
            <motion.g key={x} animate={{ y: [0, -9, 0], rotate: [-18, 18, -18] }} transition={{ duration: 3 + i * .5, repeat: Infinity }}>
              <ellipse cx={x} cy={y} rx="11" ry="15" fill="#e6c08a" /><ellipse cx={x} cy={y} rx="6" ry="11" fill="#9cc562" />
            </motion.g>
          ))}
          <motion.g style={{ cursor: "pointer" }} onClick={() => { setMimo(mimo + 1); burst("💗"); }} animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
            <path d="M100 36C40 36 34 92 36 140c2 34-10 46-6 58q28 10 48-10h46q20 20 48 10c4-12-8-24-6-58 2-48-6-104-66-104" fill="url(#pelo)" />
            <path d="M48 216c4-42 26-54 52-54s48 12 52 54z" fill="#c7a6f2" />
            <path d="M84 164q16 16 32 0" fill="#fff7fc" />
            <ellipse cx="100" cy="112" rx="54" ry="55" fill="url(#piel)" />
            <path d="M44 114C36 66 62 46 100 46s64 20 56 68c-12-10-18-22-20-36-20 22-52 34-92 36" fill="url(#pelo)" />
            <path d="M62 68q20-18 48-14" stroke="#fff" strokeWidth="5" fill="none" opacity=".25" strokeLinecap="round" />
            <g transform="translate(142 62)"><path d="M0 0c-26-20-28 16 0 2 28 16 28-20 0-2" fill="#b9da80" stroke="#7fa84d" strokeWidth="2" /><circle r="5" fill="#7fa84d" /></g>
            {[78, 122].map((x) => feliz ? <path key={x} d={`M${x - 10} 118q10-13 20 0`} stroke="#3a2242" strokeWidth="4" fill="none" strokeLinecap="round" />
              : <g key={x} className="blink"><g className="mira"><ellipse cx={x} cy="116" rx="9" ry="12" fill="#3a2242" /><circle cx={x + 3} cy="111" r="4" fill="#fff" /><circle cx={x - 3} cy="121" r="2" fill="#fff" /></g></g>)}
            {[66, 134].map((x) => <ellipse key={x} cx={x} cy="134" rx="11" ry="6" fill="#ff7fab" opacity=".5" />)}
            <motion.path key={n} d="M88 140q12 20 24 0q-12 5-24 0" fill="#b03e66" style={{ transformBox: "fill-box", originX: .5, originY: 0 }} animate={n ? { scaleY: [1.3, .3, 1, .3, 1] } : {}} transition={{ duration: 1.3 }} />
          </motion.g>
          {!fin && (
            <motion.g key={n} animate={n ? { x: [-80, 0], rotate: [-18, 0] } : {}} transition={{ delay: .2, duration: .6 }}>
              <HeladoKawaii mordidas={n} />
              {top.map(([x, y, r], i) => <motion.rect key={i} x={x} width="7" height="3" rx="1.5" fill={["#ff7fab", "#ffd34d", "#8b63c7"][i % 3]} initial={{ y: y - 60 }} animate={{ y, rotate: r }} />)}
            </motion.g>
          )}
          <motion.circle cx="190" cy="176" r="13" fill="url(#piel)" animate={{ y: [0, -5, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
        </svg>
      </Tilt>
      <p className="mb-3">{["¡Se ve delicioso!", "Mmm... 💚", "¡Qué rico!", "Uno más...", "¡Se acabó! Estuvo perfecto."][n]}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button className="btn" onClick={morder}>{fin ? "Otro helado 🍦" : "Dar un bocado"}</button>
        {!fin && <button className="btn" onClick={chispas}>Echar chispitas</button>}
      </div>
    </section>
  );
}
