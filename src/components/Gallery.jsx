import { useState } from "react";
import { motion } from "framer-motion";
import { load, save } from "../utils";
import { FOTOS } from "../data";
export function Gallery() {
  const [f, setF] = useState(() => load("yami-fotos", FOTOS));
  const set = (i, p) =>
    setF((old) => {
      const n = old.map((x, j) =>
        j === i
          ? {
              ...x,
              ...p,
            }
          : x,
      );
      save("yami-fotos", n);
      return n;
    });
  const pick = (i, file) => {
    if (!file) return;
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 700 / Math.max(im.width, im.height)),
        c = document.createElement("canvas");
      c.width = im.width * k;
      c.height = im.height * k;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      set(i, {
        src: c.toDataURL("image/jpeg", 0.8),
      });
    };
    im.src = URL.createObjectURL(file);
  };
  return (
    <section>
      <h2>{"Nuestros recuerdos"}</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {f.map((p, i) => (
          <motion.div
            key={i}
            className="bg-[#fff8ee] p-3 w-60 shadow-2xl text-[#2e1f52]"
            style={{
              rotate: [-4, 3, -2][i % 3],
            }}
            whileHover={{
              rotate: 0,
              scale: 1.05,
            }}
          >
            <label className="h-56 flex items-center justify-center bg-[#e6d4ff] cursor-pointer">
              {p.src ? (
                <img
                  src={p.src}
                  alt={p.texto || "Recuerdo"}
                  className="w-full h-full object-cover"
                />
              ) : (
                "📸 Subir foto"
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => pick(i, e.target.files[0])}
              />
            </label>
            <input
              value={p.texto}
              placeholder="Escribe un recuerdo"
              className="w-full bg-transparent text-center mt-2"
              style={{
                fontFamily: "Caveat",
                fontSize: "1.4rem",
              }}
              onChange={(e) =>
                set(i, {
                  texto: e.target.value,
                })
              }
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
