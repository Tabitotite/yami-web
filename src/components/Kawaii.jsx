import { motion } from "framer-motion";

const INK = "#35204f";
const vivo = (animate, duration = 3, delay = 0) => ({ animate, transition: { duration, delay, repeat: Infinity, ease: "easeInOut" }, style: { transformBox: "fill-box" } });
const Bola = ({ id, a, b }) => (
  <radialGradient id={id} cx=".35" cy=".28" r=".8"><stop stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>
);

// Volumen 3D: la figura se inclina hacia el dedo o cursor y las pupilas lo siguen.
export function Tilt({ children, ancho = 260 }) {
  const mover = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--x", (e.clientX - r.left) / r.width - .5);
    el.style.setProperty("--y", (e.clientY - r.top) / r.height - .5);
  };
  const soltar = (e) => { e.currentTarget.style.setProperty("--x", 0); e.currentTarget.style.setProperty("--y", 0); };
  return <div className="tilt" style={{ width: ancho }} onPointerMove={mover} onPointerLeave={soltar}>{children}</div>;
}

const Ojos = ({ y, dx = 27, cerrados, felices }) => [-1, 1].map((s) => {
  const x = 100 + s * dx;
  if (cerrados || felices) return <path key={s} d={`M${x - 10} ${y}q10 ${felices ? -13 : 10} 20 0`} stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />;
  return (
    <g key={s} className="blink"><g className="mira">
      <ellipse cx={x} cy={y} rx="9" ry="11" fill={INK} />
      <circle cx={x + 3} cy={y - 4} r="3.5" fill="#fff" /><circle cx={x - 3} cy={y + 4} r="1.6" fill="#fff" />
    </g></g>
  );
});
const Rubor = ({ y }) => [56, 144].map((x) => <ellipse key={x} cx={x} cy={y} rx="11" ry="6" fill="#ff7fab" opacity=".55" />);
const Sombra = () => <ellipse cx="100" cy="212" rx="68" ry="9" fill="#12082a" opacity=".35" />;

// humor: 0 renegón, 1 ofendido, 2 enojado, 3 tierno
export function Osito({ humor }) {
  const tierno = humor === 3, furia = humor === 2;
  const pelo = "url(#oso)";
  return (
    <svg viewBox="0 0 200 224" className="w-full overflow-visible">
      <Bola id="oso" a={furia ? "#f3b6d8" : "#dcc6ff"} b={furia ? "#b05597" : "#7e56bd"} />
      <Sombra />
      {[62, 138].map((x) => <g key={x}><ellipse cx={x} cy="192" rx="30" ry="22" fill={pelo} /><ellipse cx={x} cy="197" rx="15" ry="11" fill="#f6e9ff" /></g>)}
      <motion.g {...vivo({ scaleY: [1, 1.04, 1] })}>
        <ellipse cx="100" cy="158" rx="54" ry="48" fill={pelo} />
        <ellipse cx="100" cy="166" rx="31" ry="30" fill="#f1e4ff" />
        <path d="M100 180c-24-16-12-31 0-19 12-12 24 3 0 19" fill="#f27fb0" />
      </motion.g>
      <motion.g {...vivo(furia ? { rotate: [-5, 5, -5] } : { rotate: [-3, 3, -3] }, furia ? .25 : 4)}>
        {[50, 150].map((x) => <g key={x}><circle cx={x} cy="34" r="25" fill={pelo} /><circle cx={x} cy="36" r="13" fill="#f2a7c3" /></g>)}
        <ellipse cx="100" cy="84" rx="70" ry="62" fill={pelo} />
        <path d="M88 26q8-18 14-2q10-12 9 5" fill={pelo} />
        <ellipse cx="100" cy="110" rx="31" ry="23" fill="#fbf4ff" />
        <Ojos y={84} felices={tierno} />
        {!tierno && <path d={furia ? "M57 54L90 76M143 54L110 76" : "M56 62L90 71M144 62L110 71"} stroke={INK} strokeWidth="6" strokeLinecap="round" />}
        <ellipse cx="100" cy="100" rx="9" ry="6.5" fill={INK} />
        <path d={tierno ? "M87 113q13 22 26 0z" : furia ? "M86 124q14-17 28 0z" : "M89 120q11-10 22 0"} stroke={INK} strokeWidth="4" fill={tierno || furia ? "#e8628f" : "none"} strokeLinejoin="round" />
        <Rubor y={104} />
      </motion.g>
      <motion.g {...vivo({ y: tierno ? [0, -9, 0] : [0, 3, 0] }, tierno ? .7 : 3)}>
        <path d={tierno ? "M56 150Q18 140 22 104M144 150Q182 140 178 104" : "M52 142Q80 186 138 160M148 142Q120 186 62 160"} stroke="#9a70d6" strokeWidth="23" fill="none" strokeLinecap="round" />
      </motion.g>
      {furia && <motion.text x="158" y="30" fontSize="34" {...vivo({ scale: [1, 1.4, 1] }, .5)}>💢</motion.text>}
    </svg>
  );
}

export function Mascota3D({ gato, activo }) {
  const id = gato ? "gat" : "per", f = `url(#${id})`, osc = gato ? "#9676cf" : "#b87945";
  const dormido = gato && activo, feliz = !gato && activo;
  return (
    <svg viewBox="0 0 200 224" className="w-full overflow-visible">
      <Bola id={id} a={gato ? "#fff" : "#fff0d2"} b={gato ? "#b9a0e8" : "#dd9e62"} />
      <Sombra />
      <motion.path d={gato ? "M140 190Q196 188 184 132q-5-20 8-30" : "M142 176Q180 168 182 126"} stroke={osc} strokeWidth="18" fill="none" strokeLinecap="round"
        {...vivo({ rotate: feliz ? [-18, 22, -18] : [-6, 10, -6] }, feliz ? .22 : dormido ? 5 : 1.8)} style={{ transformBox: "fill-box", originX: 0, originY: 1 }} />
      <motion.g {...vivo({ scaleY: [1, 1.05, 1] }, dormido ? 4 : 2)} style={{ transformBox: "fill-box", originY: 1 }}>
        <ellipse cx="100" cy="166" rx="54" ry="44" fill={f} />
        <ellipse cx="100" cy="174" rx="30" ry="28" fill="#fffaf2" />
      </motion.g>
      <motion.g animate={{ rotate: dormido ? 9 : 0, y: dormido ? 14 : 0 }}>
        {gato ? [["M36 70L38 8L90 36Z", "M45 56L46 23L75 39Z"], ["M164 70L162 8L110 36Z", "M155 56L154 23L125 39Z"]].map(([a, b], i) => (
          <motion.g key={a} {...vivo({ rotate: [0, 0, i ? 9 : -9, 0] }, 3.5, i)}><path d={a} fill={f} stroke={f} strokeWidth="8" strokeLinejoin="round" /><path d={b} fill="#f7a8c4" /></motion.g>
        )) : null}
        <ellipse cx="100" cy="88" rx="68" ry="58" fill={f} />
        {!gato && ["M52 42Q4 40 18 112Q46 118 62 62Z", "M148 42Q196 40 182 112Q154 118 138 62Z"].map((d, i) => (
          <motion.path key={d} d={d} fill={osc} {...vivo({ rotate: feliz ? [-9, 9, -9] : [-3, 3, -3] }, feliz ? .4 : 3)} style={{ transformBox: "fill-box", originX: i ? 0 : 1, originY: 0 }} />
        ))}
        {gato && <path d="M86 34q4 10 2 18M100 31v22M114 34q-4 10-2 18" stroke={osc} strokeWidth="5" fill="none" strokeLinecap="round" />}
        <ellipse cx="100" cy="112" rx="30" ry="21" fill="#fffaf2" />
        <Ojos y={90} dx={31} cerrados={dormido} felices={feliz} />
        <path d="M92 103q8-5 16 0l-8 9z" fill={gato ? "#f27fa5" : INK} />
        <path d="M100 112q-7 11-15 3M100 112q7 11 15 3" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        {feliz && <motion.path d="M91 119q9 30 18 0z" fill="#f2668f" {...vivo({ scaleY: [1, 1.3, 1] }, .35)} style={{ transformBox: "fill-box", originY: 0 }} />}
        {gato && <path d="M58 106L20 100M58 116L24 122M142 106L180 100M142 116L176 122" stroke={INK} strokeWidth="1.8" opacity=".6" />}
        <Rubor y={110} />
      </motion.g>
      {[76, 124].map((x, i) => (
        <motion.ellipse key={x} cx={x} cy="204" rx="18" ry="11" fill={f} {...vivo({ y: feliz ? [0, -16, 0] : [0, 0, 0] }, .5, i * .25)} />
      ))}
      {gato && !activo && <motion.g {...vivo({ x: [-10, 12, -10], rotate: [0, 360] }, 4)}><circle cx="34" cy="198" r="15" fill="#f27fb0" /><path d="M22 192q14 2 22 18M27 186q14 8 16 20" stroke="#ffd3e4" strokeWidth="2" fill="none" /></motion.g>}
      {dormido && [0, 1, 2].map((i) => <motion.text key={i} x="160" y="60" fill="#fff" fontSize={16 + i * 5} {...vivo({ y: [0, -46], x: [0, 16], opacity: [0, 1, 0] }, 2.4, i * .8)}>z</motion.text>)}
    </svg>
  );
}

export function HeladoKawaii({ mordidas }) {
  return (
    <motion.g {...vivo({ rotate: [-4, 4, -4] }, 2.2)} style={{ transformBox: "fill-box", originX: .5, originY: 1 }}>
      <Bola id="pis" a="#eaf8c4" b="#86ad55" />
      <path d="M197 138h56l-28 72z" fill="#e0a25c" />
      <path d="M205 140l33 40M225 139l20 22M245 140l-33 40M225 139l-20 22" stroke="#a96d30" strokeWidth="2" />
      <motion.g {...vivo({ scaleY: [1, .93, 1], scaleX: [1, 1.05, 1] }, 1.4)}>
        <circle cx="225" cy="88" r="28" fill="url(#pis)" />
        <circle cx="225" cy="122" r="37" fill="url(#pis)" />
        <path d="M189 127q8 24 18 4q8 22 18 5q10 20 18-1q10 14 18-10z" fill="#a9c97a" />
        <path d="M212 116q5-7 10 0M230 116q5-7 10 0M219 127q6 8 13 0" stroke="#33442a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M210 80l6 4M236 72l4 6M228 96l6-2" stroke="#5f7d3a" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      <motion.ellipse cx="205" cy="146" rx="4" ry="6" fill="#a9c97a" {...vivo({ y: [0, 34], opacity: [1, 0] }, 1.8)} />
      {[[192, 112], [200, 90], [196, 136]].slice(0, mordidas).map(([x, y]) => <circle key={y} cx={x} cy={y} r="15" fill="#dcecc4" />)}
    </motion.g>
  );
}
