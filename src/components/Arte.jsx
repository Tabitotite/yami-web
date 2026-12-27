import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Devuelve la ruta de public/arte/<nombre>.png solo si el archivo existe.
export function useArte(nombre) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    setSrc(null);
    if (!nombre) return;
    const img = new Image();
    let vivo = true;
    img.onload = () => vivo && setSrc(img.src);
    img.src = `arte/${nombre}.png`;
    return () => { vivo = false; };
  }, [nombre]);
  return src;
}

// Ilustración 3D viva: respira, se inclina hacia el cursor y reacciona al toque.
// "variante" cambia la expresión; si no hay imagen base, muestra el dibujo (children).
export function Personaje({ nombre, variante, alt, ancho = 260, children = null }) {
  const base = useArte(nombre), otra = useArte(variante);
  const [toque, setToque] = useState(0);
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0));
  if (!base) return children;
  const mover = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - .5) * 22);
    rx.set(((e.clientY - r.top) / r.height - .5) * -16);
  };
  return (
    <motion.div className="relative inline-block cursor-pointer" style={{ width: ancho, maxWidth: "80vw", rotateX: rx, rotateY: ry, transformPerspective: 700 }}
      onPointerMove={mover} onPointerLeave={() => { rx.set(0); ry.set(0); }} onTap={() => setToque(toque + 1)}>
      <motion.div key={toque} animate={toque ? { scaleX: [1, 1.12, .94, 1.03, 1], scaleY: [1, .86, 1.08, .98, 1], y: [0, 6, -28, 0, 0] } : {}} transition={{ duration: .8 }} style={{ originY: 1 }}>
        <motion.img src={otra || base} alt={alt} className="w-full drop-shadow-2xl" style={{ originY: 1 }}
          animate={{ scaleY: [1, 1.025, 1], rotate: [0, -1.2, 0, 1.2, 0] }}
          transition={{ scaleY: { duration: 3.2, repeat: Infinity }, rotate: { duration: 9, repeat: Infinity } }} />
      </motion.div>
    </motion.div>
  );
}
