import { useEffect, useState } from "react";

const ITEMS = [
  ["cumple", "Pastel", "M4 21h16M5 21v-8h14v8M5 16q3.500 3 7 0t7 0M12 13V9M12 6V4"],
  ["jardin", "Jardín", "M12 21v-9M12 12C6 11 6 5 7 3q3 2 5 4 2-2 5-4c1 2 1 8-5 9M12 19q-5 0-6-4 5 0 6 4"],
  ["animales", "Animalitos", "M7 18c0-3 2-6 5-6s5 3 5 6-3 2-5 2-5 1-5-2M5 11h.01M9 6h.01M15 6h.01M19 11h.01"],
  ["carta", "Carta", "M3 6h18v12H3zM3 7l9 7 9-7"],
  ["regalo", "Regalo", "M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C7 7 6 3 9 3s3 4 3 4 0-4 3-4 2 4-3 4"],
];

export function Nav() {
  const [activa, setActiva] = useState("cumple");
  useEffect(() => {
    const ob = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActiva(e.target.id)), { rootMargin: "-45% 0px -50%" });
    ITEMS.forEach(([id]) => { const el = document.getElementById(id); el && ob.observe(el); });
    return () => ob.disconnect();
  }, []);
  return (
    <nav className="menu" aria-label="Secciones">
      {ITEMS.map(([id, nombre, d]) => (
        <button key={id} title={nombre} aria-label={nombre} aria-current={activa === id}
          onClick={() => document.getElementById(id).scrollIntoView({ behavior: "smooth" })}>
          <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
        </button>
      ))}
    </nav>
  );
}
