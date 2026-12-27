import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { burst } from "../utils";

export function Beach() {
  const [t, setT] = useState(0); // 0 = tarde, 100 = anochecer
  const ref = useRef(null), visible = useInView(ref, { amount: 0.4 });
  useEffect(() => {
    if (!visible) return;
    const a = animate(0, 100, { duration: 18, ease: "linear", onUpdate: setT });
    return () => a.stop();
  }, [visible]);
  const sol = 55 + t * 1.3, noche = t / 100;
  return (
    <section className="bg-[#2e1f52]">
      <h2>Atardecer contigo</h2>
      <p>Hay atardeceres que uno quisiera guardar para siempre. Y hay amistades que también.</p>
      <svg ref={ref} viewBox="0 0 400 300" className="w-full max-w-4xl mx-auto mt-4 rounded-3xl shadow-2xl">
        <defs>
          <linearGradient id="cielo" x2="0" y2="1"><stop stopColor="#5b3f9e" /><stop offset=".6" stopColor="#f28fb0" /><stop offset="1" stopColor="#ffc56e" /></linearGradient>
          <linearGradient id="mar" x2="0" y2="1"><stop stopColor="#c56f9d" /><stop offset="1" stopColor="#2f3f86" /></linearGradient>
          <radialGradient id="brillo"><stop stopColor="#fffbe6" /><stop offset=".25" stopColor="#ffe08a" /><stop offset="1" stopColor="#ffb24a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="400" height="180" fill="url(#cielo)" />
        <rect width="400" height="180" fill="#120a2e" opacity={noche * 0.7} />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 97) % 400} cy={(i * 41) % 110} r="1.2" fill="#fff" opacity={Math.max(0, noche * 2 - i / 20)} />)}
        <motion.circle cx="200" cy={sol} r="75" fill="url(#brillo)" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 3, repeat: Infinity }} />
        <circle cx="200" cy={sol} r="24" fill="#fff1b8" />
        <rect y="170" width="400" height="90" fill="url(#mar)" />
        {Array.from({ length: 12 }, (_, i) => (
          <motion.rect key={i} x={188 - i * 3} y={174 + i * 6} width={24 + i * 6} height="2" rx="1" fill="#ffe7a3"
            animate={{ opacity: [0.2, 1, 0.2], x: [-6, 6, -6] }} transition={{ duration: 1.5 + (i % 3) / 2, repeat: Infinity }} />
        ))}
        <path d="M0 250Q110 225 220 250T400 240V300H0Z" fill="#e8b98a" />
        {[0, 1].map((i) => (
          <motion.path key={i} d="M-40 248Q10 236 60 248T160 248T260 248T360 248T460 248" fill="none" stroke="#fff" strokeWidth={4 - i * 2}
            animate={{ x: [-30, 30, -30], y: [-6, 8, -6], opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 5, delay: i * 1.4, repeat: Infinity }} />
        ))}
        <path d="M45 285Q60 210 40 135" stroke="#3b234f" strokeWidth="9" fill="none" />
        <motion.g animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity }}>
          <path d="M40 135q-40 -20 -55 15q30 -20 55 -15q-20 -45 -55 -30q35 0 55 30q10 -45 55 -35q-35 5 -55 35q40 -20 60 15q-30 -18 -60 -15" fill="#3b234f" />
        </motion.g>
      </svg>
    </section>
  );
}
