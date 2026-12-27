import { Nav } from "./components/Nav.jsx";
import { Ambient } from "./components/Ambient.jsx";
import { Beach } from "./components/Beach.jsx";
import { Pistachio } from "./components/Pistachio.jsx";
import { Garden } from "./components/Garden.jsx";
import { useState } from "react";
import { motion } from "framer-motion";
import { burst } from "./utils";
import { useAudio } from "./useAudio";
import { Stars } from "./components/Stars.jsx";
import { Ramo } from "./components/Lily.jsx";
import { Bear } from "./components/Bear.jsx";
import { Player } from "./components/Player.jsx";
import { Cake } from "./components/Cake.jsx";
import { Pets } from "./components/Pets.jsx";
import { Vinilos, Entrada, Frasco, Vales, Cuenta, Constelacion } from "./components/Extras.jsx";
import { Letter } from "./components/Letter.jsx";
import { Petals } from "./components/Petals.jsx";
export default function App() {
  const [go, setGo] = useState(false),
    [gift, setGift] = useState(false),
    audio = useAudio(),
    [leaving, setLeaving] = useState(false);
  if (!go)
    return (
      <motion.section
        className="sunset portada min-h-screen flex flex-col items-center justify-center"
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.05 : 1 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        onAnimationComplete={() => { if (leaving) { setGo(true); scrollTo(0, 0); } }}
      >
        <Stars />
        <div className="luna" aria-hidden="true" />
        <div className="nubes" aria-hidden="true" />
        <Ramo lado="izq" />
        <Ramo lado="der" />
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.5,
          }}
          className="text-3xl md:text-5xl max-w-2xl relative"
        >
          {
            "Hay personas que hacen más bonito el mundo simplemente existiendo..."
          }
        </motion.h1>
        <p className="my-6 text-xl relative">
          {"Yami, este pequeño universo es para ti. 💜"}
        </p>
        <button
          className="btn relative"
          onClick={() => {
            setLeaving(true);
            audio.state[1](true);
          }}
        >
          Descubrir tu regalo ✨
        </button>
      </motion.section>
    );
  const W = (id, c) => (
    <motion.div id={id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}>{c}</motion.div>
  );
  return (
    <motion.main
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 1.2,
      }}
      className="pb-16"
    >
      <Ambient />
      <Nav />
      {W(
        "cumple",
        <section>
          <Stars />
          <h1 className="text-[clamp(1.8rem,7vw,4.5rem)] relative break-words">
            {"¡FELIZ CUMPLEAÑOS, YAMI!"}
          </h1>
          <p className="text-2xl mt-3">{"14 de enero"}</p>
          <Cuenta />
          <Cake />
        </section>,
      )}
      {W(
        "jardin",
        <Garden />,
      )}
      {W("animales", <Pets />)}
      {W("discos", <Vinilos audio={audio} />)}
      {W("entrada", <Entrada />)}
      <Bear />
      <Pistachio />
      <Beach />
      {W("razones", <Frasco />)}
      {W("vales", <Vales />)}
      {W("carta", <Letter />)}
      {W("cielo", <Constelacion />)}
      {W(
        "regalo",
        <section className="bg-[#1c1233] min-h-[70vh]">
          <h2>{gift ? "Una última cosita" : "¿Creías que eso era todo?"}</h2>
          <motion.button
            aria-label="Abrir regalo"
            className="relative w-44 h-44 mt-12"
            whileHover={{
              rotate: 3,
            }}
            onClick={() => {
              setGift(true);
              burst("🎊💜💗✨");
            }}
          >
            <div className="absolute bottom-0 inset-x-2 h-28 bg-[#a883dd]" />
            <motion.div
              className="absolute inset-x-0 top-8 h-10 bg-[#d9c2ff] text-3xl"
              animate={
                gift
                  ? {
                      y: -60,
                      rotate: -20,
                    }
                  : {
                      y: 0,
                      rotate: 0,
                    }
              }
            >
              <span className="absolute -top-7 left-1/2 -translate-x-1/2">
                {"🎀"}
              </span>
            </motion.div>
            <div className="absolute bottom-0 left-1/2 -ml-3 w-6 h-28 bg-[#f2a7c3]" />
          </motion.button>
          {gift && (
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="mt-8 max-w-lg mx-auto"
            >
              <p
                className="text-2xl"
                style={{
                  fontFamily: "Gloock",
                }}
              >
                {
                  "Gracias por existir, Yami. Que la vida siempre te regale motivos para florecer. 💜"
                }
              </p>
              <p className="mt-4">
                {"Hecho con mucho cariño, especialmente para ti."}
              </p>
            </motion.div>
          )}
        </section>,
      )}
      <Petals />
      <Player audio={audio} />
    </motion.main>
  );
}
