import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  value,
  suffix = "",
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

export function AnimatedHeading({
  as: Component = "h2",
  children,
  className,
  delay = 0,
  id,
}: {
  as?: any;
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string | undefined;
}) {
  const reduce = useReducedMotion();
  
  let lines: ReactNode[] = [];
  if (typeof children === "string") {
    lines = children.split("\n");
  } else if (Array.isArray(children)) {
    lines = children;
  } else {
    lines = [children];
  }

  return (
    <Component id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  body,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  body?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const titleLines = title.split("\n");
  
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end"
      }
    >
      <Reveal>
        <div>
          {eyebrow ? (
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="inline-block h-[2px] w-10 bg-brand" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <AnimatedHeading id={id} className="text-5xl sm:text-6xl lg:text-7xl">
            {accent ? (
              [
                ...titleLines.slice(0, -1),
                <span key="last">
                  {titleLines[titleLines.length - 1]}{" "}
                  <span className="text-brand">{accent}</span>
                </span>
              ]
            ) : (
              titleLines
            )}
          </AnimatedHeading>
        </div>
      </Reveal>
      {body ? (
        <Reveal delay={0.1}>
          <p
            className={
              align === "center"
                ? "mt-5 text-base leading-relaxed text-muted-foreground"
                : "text-base leading-relaxed text-muted-foreground lg:pb-2"
            }
          >
            {body}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function VerticalBrand({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`brand-vertical pointer-events-none select-none text-sm text-foreground/10 ${className ?? ""}`}
    >
      Lakzee Fitness · Lakzee Fitness
    </span>
  );
}