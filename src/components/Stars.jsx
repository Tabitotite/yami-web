import { motion } from "framer-motion";
export const Stars = () => (
  <div className="absolute inset-0 pointer-events-none">
    {Array.from(
      {
        length: 35,
      },
      (_, i) => (
        <motion.span
          key={i}
          className="absolute text-xs"
          style={{
            left: ((i * 37) % 100) + "%",
            top: ((i * 53) % 70) + "%",
          }}
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3,
            delay: i * 0.12,
            repeat: Infinity,
          }}
        >
          {"✦"}
        </motion.span>
      ),
    )}
  </div>
);
