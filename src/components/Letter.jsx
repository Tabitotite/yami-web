import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CARTA } from "../data";
import { load, save } from "../utils";

const out = [0.23, 1, 0.32, 1];

export function Letter() {
  const [step, setStep] = useState("closed"); // closed → opening → read
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(() => load("yami-carta", CARTA));
  const opening = step === "opening";
  const paper = "paper w-full max-w-xl mx-auto text-left rounded p-7 shadow-2xl";
  return (
    <section className="bg-[#43306e]">
      <h2>Una carta para ti</h2>
      <AnimatePresence mode="wait">
        {step !== "read" ? (
          <motion.div key="env" exit={{ opacity: 0, y: 40, transition: { duration: 0.25 } }}>
            <div className="envelope">
              <motion.div className="note" animate={{ y: opening ? -80 : 0 }}
                transition={{ delay: 0.45, duration: 0.6, ease: out }}
                onAnimationComplete={() => opening && setStep("read")} />
              <div className="pocket" />
              <motion.div className="flap" animate={{ rotateX: opening ? 180 : 0, zIndex: opening ? 0 : 3 }}
                transition={{ duration: 0.45, ease: out }} />
            </div>
            <button className="btn mt-6" disabled={opening} onClick={() => setStep("opening")}>
              Abrir mi cartita 💌
            </button>
          </motion.div>
        ) : (
          <motion.div key="letter" initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: out }}>
            {edit ? (
              <textarea className={paper + " h-[34rem]"} value={text} aria-label="Texto de la carta"
                onChange={(e) => { setText(e.target.value); save("yami-carta", e.target.value); }} />
            ) : (
              <div className={paper}>{text}<p className="mt-4 text-right">De parte de tu ingeniero de confianza 💻💜</p></div>
            )}
            <button className="mt-3 underline text-sm" onClick={() => setEdit(!edit)}>
              {edit ? "Listo" : "Editar carta"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
