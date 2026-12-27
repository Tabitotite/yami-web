export const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
export const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
export function burst(chars = "💜✨🌸⭐") {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const a = [...chars];
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.textContent = a[i % a.length];
    s.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:-30px;pointer-events:none;z-index:50`;
    document.body.append(s);
    s.animate(
      [
        {
          transform: "none",
        },
        {
          transform: `translateY(110vh) rotate(${Math.random() * 600}deg)`,
        },
      ],
      {
        duration: 2000 + Math.random() * 2000,
      },
    ).onfinish = () => s.remove();
  }
}
