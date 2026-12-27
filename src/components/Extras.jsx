import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CANTANTES, RAZONES, VALES } from "../data";
import { burst, load, save } from "../utils";
import { Bloom } from "./Lily.jsx";

const llano = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Fragmentos oficiales de 30 s desde la API de búsqueda de iTunes (necesita internet).
export function Vinilos({ audio }) {
  const [s, setS] = useState(null);
  const [temas, setTemas] = useState({});
  const ref = useRef(null);
  const [principal, setPrincipal] = audio.state;
  useEffect(() => {
    CANTANTES.forEach(([nombre]) => {
      const artista = nombre === "Alvarito Díaz" ? "Álvaro Díaz" : nombre;
      fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=25&term=${encodeURIComponent(artista)}`)
        .then((r) => r.json())
        .then((d) => setTemas((t) => ({ ...t, [nombre]: d.results.filter((x) => x.previewUrl && llano(x.artistName).includes(llano(artista))) })))
        .catch(() => setTemas((t) => ({ ...t, [nombre]: [] })));
    });
  }, []);
  useEffect(() => { if (principal) { ref.current.pause(); setS(null); } }, [principal]);
  const [tema, setTema] = useState(null);
  const elegir = (i) => {
    if (s === i) { ref.current.pause(); setS(null); return; }
    const lista = temas[CANTANTES[i][0]] || [];
    const t = lista[Math.floor(Math.random() * lista.length)];
    setS(i); setTema(t || null); setPrincipal(false); burst("🎵🎶");
    if (t) { ref.current.src = t.previewUrl; ref.current.play().catch(() => {}); } else ref.current.pause();
  };
  return (
    <section>
      <h2>Tus discos favoritos</h2>
      <p className="lead">Toca una funda y escucha un pedacito.</p>
      <audio ref={ref} onEnded={() => setS(null)} />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-8 max-w-3xl mx-auto mt-8">
        {CANTANTES.map(([nombre, c], i) => (
          <motion.button key={nombre} className="relative aspect-square" whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }} aria-pressed={s === i}
            onClick={() => elegir(i)}>
            <motion.span className="absolute inset-1" animate={{ x: s === i ? "28%" : "0%" }}>
              <span className={"disco" + (s === i ? " gira" : "")} style={{ "--c": c }} />
            </motion.span>
            <span className="funda" style={{ background: `linear-gradient(145deg, ${c}, #24163f)` }}><Foto nombre={nombre} /><span className="rotulo">{nombre}</span></span>
          </motion.button>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 min-h-[6rem]">
        {s !== null && (
          <>
            <p className="lead">{CANTANTES[s][2]}</p>
            {tema ? <p className="mt-2 text-sm">Suena “{tema.trackName}”. <a className="underline" href={tema.trackViewUrl} target="_blank" rel="noreferrer">Escuchar completa en Apple Music</a></p>
              : <p className="mt-2 text-sm">{temas[CANTANTES[s][0]] ? "No encontré canciones de este artista." : "Cargando, toca de nuevo en un momento."}</p>}
          </>
        )}
      </div>
    </section>
  );
}

export function Entrada() {
  const [rota, setRota] = useState(false);
  const cortar = () => { setRota(true); burst("🎸🎟️✨"); };
  return (
    <section>
      <h2>Tu entrada</h2>
      <p className="lead">{rota ? "¡Adentro! El concierto es en tu honor." : "Arrastra o toca el talón para entrar."}</p>
      <div className="flex justify-center mt-8 text-[#2e1f52]">
        <div className="bg-[#fff3dc] rounded-l-2xl p-5 text-left max-w-xs">
          <b className="block text-3xl" style={{ fontFamily: "Gloock" }}>Yami Fest</b>
          <span className="text-sm">14 de enero. Admite a una cumpleañera.</span>
          <p className="mt-3 font-bold leading-relaxed">{CANTANTES.map((c) => <span key={c[0]} className="block">{c[0]}</span>)}</p>
        </div>
        <motion.button className="talon" drag={!rota} dragSnapToOrigin onDragEnd={(_, i) => Math.abs(i.offset.x) + Math.abs(i.offset.y) > 40 && cortar()}
          onTap={() => (rota ? setRota(false) : cortar())} animate={rota ? { x: 26, y: 30, rotate: 16 } : { x: 0, y: 0, rotate: 0 }}>VIP</motion.button>
      </div>
    </section>
  );
}

export function Frasco() {
  const [n, setN] = useState(0);
  return (
    <section>
      <h2>Frasco de razones</h2>
      <p className="lead">Agita el frasco y saca un papelito.</p>
      <motion.button key={n} aria-label="Sacar una razón" className="block mx-auto mt-6" animate={n ? { rotate: [0, -14, 12, -8, 0] } : {}} onClick={() => { setN(n + 1); burst("💌💜"); }}>
        <svg viewBox="0 0 160 200" width="180">
          <path d="M45 30h70v20q30 14 30 45v70q0 28-30 28H45q-30 0-30-28V95q0-31 30-45z" fill="#ffffff2b" stroke="#fff" strokeWidth="3" />
          <rect x="40" y="12" width="80" height="22" rx="6" fill="#f2a7c3" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={28 + (i % 4) * 27} y={172 - Math.floor(i / 4) * 22} width="24" height="13" rx="3" transform={`rotate(${(i * 37) % 30 - 15} ${40 + (i % 4) * 27} ${178 - Math.floor(i / 4) * 22})`} fill={["#ffe9a8", "#d9c2ff", "#ffd3df", "#cde7a8"][i % 4]} />)}
          <path d="M30 100v55" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
        </svg>
      </motion.button>
      <div className="min-h-[7rem]">
        {n > 0 && <motion.p key={n} className="paper inline-block rounded p-4 mt-4" initial={{ y: -90, scale: .2, rotate: -20 }} animate={{ y: 0, scale: 1, rotate: -2 }}>{RAZONES[(n - 1) % RAZONES.length]}</motion.p>}
      </div>
    </section>
  );
}

export function Vales() {
  const [usos, setUsos] = useState(() => load("yami-favores", {}));
  const canjear = (i) => {
    const [icono, , , max] = VALES[i];
    const u = { ...usos, [i]: ((usos[i] || 0) + 1) % (max + 1) };
    setUsos(u); save("yami-favores", u);
    if (u[i]) burst(icono);
  };
  return (
    <section>
      <h2>Vales de favores</h2>
      <p className="lead">Toca un vale cuando quieras cobrarlo.</p>
      <div className="flex flex-wrap justify-center gap-5 mt-8">
        {VALES.map(([icono, titulo, detalle, max], i) => {
          const n = usos[i] || 0;
          return (
            <motion.button key={titulo} className="vale" whileHover={{ y: -8, rotate: i - 1 }} whileTap={{ scale: .93 }} onClick={() => canjear(i)}>
              <motion.span className="text-5xl" animate={{ rotate: [-8, 8, -8] }} transition={{ duration: 2.5, repeat: Infinity }}>{icono}</motion.span>
              <b className="text-lg">{titulo}</b><span className="text-sm">{detalle}</span>
              <span className="flex gap-1 mt-2" aria-label={`${max - n} de ${max} disponibles`}>{Array.from({ length: max }, (_, j) => <i key={j} className={"w-3 h-3 rounded-full " + (j < n ? "bg-gray-300" : "bg-[#a883dd]")} />)}</span>
              <AnimatePresence>{n === max && <motion.em initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>Canjeado</motion.em>}</AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

// Foto en public/cantantes/<nombre>.jpg; si no está, se ven las iniciales.
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ /g, "-");
function Foto({ nombre }) {
  const [falta, setFalta] = useState(false);
  return falta ? <span className="iniciales">{nombre.split(" ").map((p) => p[0]).join("")}</span>
    : <img className="foto" src={`cantantes/${slug(nombre)}.jpg`} alt={nombre} onError={() => setFalta(true)} />;
}

export function Cuenta() {
  const [ahora, setAhora] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setAhora(new Date()), 1000); return () => clearInterval(t); }, []);
  const hoy = ahora.getMonth() === 0 && ahora.getDate() === 14;
  let meta = new Date(ahora.getFullYear(), 0, 14);
  if (meta < ahora) meta = new Date(ahora.getFullYear() + 1, 0, 14);
  const s = Math.floor((meta - ahora) / 1000);
  useEffect(() => { if (hoy) burst("🎂🎉💜"); }, [hoy]);
  return (
    <div className="text-center mt-4">
      {hoy ? <p className="text-2xl">¡Hoy es tu día! 🎉</p> : (
        <div className="flex justify-center gap-3" aria-label="Cuenta regresiva para el 14 de enero">
          {[[Math.floor(s / 86400), "días"], [Math.floor(s / 3600) % 24, "horas"], [Math.floor(s / 60) % 60, "min"], [s % 60, "seg"]].map(([v, t]) => (
            <div key={t} className="rounded-2xl bg-white/10 px-3 py-2 min-w-[3.8rem]"><b className="block text-2xl">{v}</b><span className="text-xs">{t}</span></div>
          ))}
        </div>
      )}
    </div>
  );
}

// Silueta de un lirio: tallo, garganta y cinco puntas de pétalo.
const PUNTOS = [[150, 284], [150, 204], [52, 180], [112, 154], [62, 76], [129, 108], [150, 24], [171, 108], [238, 76], [188, 154], [248, 180], [150, 204]];
export function Constelacion() {
  const [n, setN] = useState(0);
  const total = PUNTOS.length, fin = n === total;
  const tocar = () => { setN(n + 1); if (n === total - 1) burst("⭐🌸✨💜"); };
  return (
    <section>
      <h2>Constelación secreta</h2>
      <p className="lead">{fin ? "Encontraste tu lirio. Yami, que este año florezcas muchísimo. 💜" : "Sigue la estrella que brilla y dibuja tu flor."}</p>
      <div className="cielo">
        <svg viewBox="0 0 300 300" className="w-full">
          {Array.from({ length: 70 }, (_, i) => <motion.circle key={i} cx={(i * 83) % 300} cy={(i * 47) % 300} r={i % 7 ? .7 : 1.5} fill="#fff" animate={{ opacity: [.15, .9, .15] }} transition={{ duration: 2 + (i % 5) * .6, delay: (i % 9) * .3, repeat: Infinity }} />)}
          <motion.path d="M0 20l46 22" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" animate={{ x: [-60, 340], y: [0, 160], opacity: [0, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 4 }} />
          <polyline points={PUNTOS.join(" ")} fill="none" stroke="#fff" strokeWidth=".8" strokeDasharray="2 6" opacity=".3" />
          {fin && <motion.g initial={{ opacity: 0, scale: .2, rotate: -90 }} animate={{ opacity: .9, scale: 1, rotate: 0 }} transition={{ duration: 1.6 }}><g transform="translate(150 140) scale(1.9)"><Bloom c="#f7c6da" /></g></motion.g>}
          {PUNTOS.slice(1, n).map(([x, y], i) => {
            const d = `M${PUNTOS[i]}L${x} ${y}`;
            return (
              <g key={i}>
                <motion.path d={d} stroke="#ffd9f0" strokeWidth="7" opacity=".3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
                <motion.path d={d} stroke="#fff2b8" strokeWidth="1.8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
              </g>
            );
          })}
          {PUNTOS.slice(0, total - 1).map(([x, y], i) => {
            const toca = !fin && (i === n || (n === total - 1 && i === 1));
            return (
              <g key={i} transform={`translate(${x} ${y})`} onClick={() => toca && tocar()} style={{ cursor: toca ? "pointer" : "default" }}>
                <circle r="18" fill="transparent" />
                {toca && <motion.circle fill="#ffe9a8" opacity=".35" animate={{ r: [8, 18, 8] }} transition={{ duration: 1.2, repeat: Infinity }} />}
                <motion.path d="M0-10Q1.5-1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5-10 0Q-1.5-1.5 0-10Z" fill={i < n || toca ? "#fff2b8" : "#cbb6ff"} animate={{ scale: toca ? [1, 1.5, 1] : i < n ? 1 : .65, rotate: toca ? 90 : 0 }} transition={{ duration: 1, repeat: toca ? Infinity : 0 }} />
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-3 text-sm opacity-80" aria-live="polite">{n} de {total} trazos de estrellas</p>
      {fin && <button className="btn mt-3" onClick={() => setN(0)}>Volver a dibujar</button>}
    </section>
  );
}
