import { Osito, Tilt } from "./Kawaii.jsx";
import { useState } from "react";
import { motion } from "framer-motion";
import { burst } from "../utils";

const M = [
  { b: "M58 62L90 64M142 62L110 64", m: "M86 112Q100 120 114 112", c: "#b694e8", t: "Hmp. Tócame si te atreves." },
  { b: "M58 56L90 70M142 56L110 70", m: "M88 116Q100 108 112 116", c: "#b694e8", t: "¡Oye! No estoy siendo tierno, solo vine a saludarte." },
  { b: "M56 48L92 76M144 48L108 76", m: "M84 120Q100 100 116 120Z", c: "#e27fa0", t: "¡YA BASTA! ¡Me vas a despeinar el peluche! >:(" },
  { b: "M60 58Q75 48 90 58M110 58Q125 48 140 58", m: "M84 108Q100 134 116 108Z", c: "#c9a5f5", t: "Bueno... sí te quiero. Feliz cumpleaños. 💜" },
];
export function Bear() {
  const [i, setI] = useState(0), k = M[i];
  return (
    <section>
      <h2>El osito cariñosito renegón</h2>
      <motion.button aria-label="Tocar al osito" className="mx-auto block"
        animate={i === 2 ? { x: [0, -12, 12, -12, 12, 0] } : { y: [0, -18, 0] }}
        onClick={() => { setI((i + 1) % 4); burst(i === 1 ? "💢" : "💜"); }}>
        <Tilt ancho={290}><Osito humor={i} /></Tilt>
      </motion.button>
      <p className="mt-3 text-xl min-h-[4rem]" aria-live="polite">{k.t}</p>
    </section>
  );
}
