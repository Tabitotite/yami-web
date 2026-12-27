import { Lily } from "./Lily.jsx";
import { Tilt } from "./Kawaii.jsx";
import { burst } from "../utils";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bloom } from "./Lily.jsx";

const COLORES = ["#fff8ee", "#f7c6da", "#d9c2ff"];
const BASE = [[45, 120, .9], [115, 175, 1.1], [195, 130, .85], [270, 215, 1.3], [355, 145, .95], [430, 190, 1.15], [500, 115, .85]];

function Planta({ x, alto, t, c, d, nueva }) {
  const y = 320 - alto;
  const vista = { viewport: { once: true } };
  return (
    <g className="sway" style={{ animationDelay: `-${d * 2}s` }}>
      <motion.path d={`M${x} 320C${x - 16} ${320 - alto / 3} ${x + 12} ${y + 40} ${x} ${y}`} stroke="#77a56f" strokeWidth="3.5" fill="none"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: d, duration: 1.2 }} {...vista} />
      <path d={`M${x - 3} 300q-30-12-34-56q28 18 34 56M${x - 2} 268q26-10 36-42q-32 8-36 42`} fill="#5f8c67" opacity=".9" />
      <g transform={`translate(${x} ${y + 62}) rotate(${x % 2 ? 34 : -34})`}>
        <path d="M0 0Q0-14 0-24" stroke="#77a56f" strokeWidth="2.5" fill="none" />
        <path d="M0-22C-11-30-9-46 0-56C9-46 11-30 0-22Z" fill={c} />
        <path d="M0-24Q-4-40 0-55" stroke="#8fbf74" strokeWidth="1.5" fill="none" />
      </g>
      <g transform={`translate(${x} ${y}) scale(${t})`}>
        {nueva && <motion.circle r="20" fill="none" stroke="#ffe9a8" initial={{ scale: 0, opacity: 1 }} animate={{ scale: 4, opacity: 0 }} transition={{ delay: 1, duration: 1.2 }} />}
        <motion.g initial={{ scale: .15, opacity: 0, rotate: -60 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} whileHover={{ scale: 1.12 }} whileTap={{ rotate: 60 }}
          transition={{ delay: d + .8, type: "spring", bounce: .4 }} {...vista}><Bloom c={c} /></motion.g>
      </g>
    </g>
  );
}

export function Garden() {
  const [mas, setMas] = useState([]);
  const sembrar = () => setMas((m) => [...m.slice(-9), { id: Date.now(), x: 40 + Math.random() * 460, alto: 60 + Math.random() * 120, c: COLORES[Math.floor(Math.random() * 3)] }]);
  return (
    <section>
      <h2>El jardín de los lirios</h2>
      <p className="lead">Para alguien que merece recibir flores incluso en los días en los que no hay una ocasión especial.</p>
      <motion.button aria-label="Tocar el lirio" className="block mx-auto mb-4" whileTap={{ rotate: [0, -14, 14, -8, 0], scale: 1.15 }} onClick={() => burst("🌸✨")}>
        <Tilt ancho={190}><Lily c="#f7c6da" s="100%" /></Tilt>
      </motion.button>
      <svg viewBox="0 0 540 330" className="w-full max-w-4xl mx-auto mt-2 overflow-visible">
        {BASE.map(([x, alto, t], i) => <Planta key={x} x={x} alto={alto} t={t} c={COLORES[i % 3]} d={i * .2} />)}
        {mas.map((p) => <Planta key={p.id} {...p} t={.8} d={0} nueva />)}
        {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${i * 9} 330q${(i % 5) - 2}-22 ${(i % 7) * 2 - 6}-${26 + (i * 13) % 28}`} stroke={i % 2 ? "#6f9a68" : "#4f7a62"} strokeWidth="3" fill="none" strokeLinecap="round" />)}
      </svg>
      <button className="btn mt-6" onClick={sembrar}>Sembrar un lirio</button>
    </section>
  );
}
