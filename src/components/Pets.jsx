import { Mascota3D, Tilt } from "./Kawaii.jsx";
import { useState } from "react";
import { motion } from "framer-motion";
import { burst } from "../utils";

function Mascota({ gato, frase, decir }) {
  const [n, setN] = useState(0);
  return (
    <motion.button aria-label={gato ? "Tocar gatito" : "Tocar perrito"}
      onClick={() => { setN(n + 1); decir(frase); burst("🐾💜"); }}>
      <motion.div key={n} animate={n ? { y: [0, -26, 0], scaleY: [1, 1.08, .9, 1] } : {}}>
        <Tilt ancho={230}><Mascota3D gato={gato} activo={n % 2 === 1} /></Tilt>
      </motion.div>
    </motion.button>
  );
}
export function Pets() {
  const [m, decir] = useState("Toca a un animalito.");
  return (
    <section className="bg-[#43306e]">
      <h2>El rincón de los animalitos</h2>
      <div className="flex flex-wrap justify-center gap-6 pt-8">
        <Mascota gato frase="Miau. Ronroneo oficial de cumpleaños activado." decir={decir} />
        <Mascota frase="¡Guau! ¡Muevo la colita porque es tu día!" decir={decir} />
      </div>
      <p className="mt-6 text-lg" aria-live="polite">{m}</p>
    </section>
  );
}
