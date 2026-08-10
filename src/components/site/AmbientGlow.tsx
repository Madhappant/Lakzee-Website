import { motion, useReducedMotion } from "motion/react";

export function AmbientGlow({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  
  return (
    <motion.div
      className={`pointer-events-none absolute w-[100vw] max-w-[900px] aspect-square rounded-full -z-10 mix-blend-screen ${className}`}
      style={{
        background: "radial-gradient(circle, rgba(255,210,28,0.12), transparent 60%)"
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      animate={reduce ? {} : {
        x: ["0%", "3%", "-3%", "0%"],
        y: ["0%", "-3%", "3%", "0%"],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
      aria-hidden="true"
    />
  );
}
