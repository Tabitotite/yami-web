import { useEffect, useRef, useState } from "react";
import { CANCION } from "../data";

// Solo audio: reproduce public/cancion.mp3.
export function Player({ audio }) {
  const [on, setOn] = audio.state;
  const [falta, setFalta] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    on ? ref.current.play().catch(() => setOn(false)) : ref.current.pause();
  }, [on]);
  const [titulo, artista] = CANCION.nombre.split(" - ");
  return (
    <div className="player">
      <audio ref={ref} src="cancion.mp3" loop onError={() => { setFalta(true); setOn(false); }} />
      <div className="flex items-center gap-3">
        <button className="play" aria-label={on ? "Pausar" : "Reproducir"} disabled={falta} onClick={() => setOn(!on)}>
          <svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d={on ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5l11 7-11 7z"} /></svg>
        </button>
        <div className="text-left leading-tight">
          <b className="block text-sm">{titulo}</b>
          <span className="text-xs opacity-70">{falta ? "Falta public/cancion.mp3" : artista}</span>
        </div>
        <span className={"eq" + (on ? " on" : "")} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: i * .13 + "s" }} />)}
        </span>
      </div>
    </div>
  );
}
