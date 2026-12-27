import { motion } from "framer-motion";
export function Petals() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
      aria-hidden={true}
    >
      {Array.from(
        {
          length: 12,
        },
        (_, i) => (
          <motion.span
            key={i}
            className="absolute w-3 h-4 rounded-full bg-[#f7c6da]/60"
            style={{
              left: ((i * 31) % 100) + "%",
              top: -20,
            }}
            animate={{
              y: ["0vh", "110vh"],
              x: [0, 40, -30, 20],
              rotate: 360,
            }}
            transition={{
              duration: 14 + (i % 5) * 3,
              delay: i * 1.3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ),
      )}
    </div>
  );
}
