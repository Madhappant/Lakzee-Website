import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const SWISS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LuxuryReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ImageCurtain({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  rightSlot,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <LuxuryReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="micro-label mb-3 text-steel-accessible">{eyebrow}</p>
        ) : null}
        <h2 className="text-4xl font-normal tracking-tight text-coffee md:text-6xl">
          {title}
        </h2>
      </div>
      {rightSlot ? (
        <div className="shrink-0">{rightSlot}</div>
      ) : description ? (
        <p className="max-w-[46ch] text-sm leading-relaxed text-coffee/80 sm:text-base">
          {description}
        </p>
      ) : null}
    </LuxuryReveal>
  );
}

/**
 * Signature inverted top-right concave corner cutout card.
 * Matches the surrounding light canvas (#dbd4cc by default) smoothly via exact 24px vector fillets.
 */
export function NotchedCard({
  badge,
  surfaceClass = "bg-yale text-dust",
  notchBg = "#dbd4cc",
  badgeClass = "bg-goldenrod text-yale",
  className = "",
  children,
}: {
  badge: string;
  surfaceClass?: string;
  notchBg?: string;
  badgeClass?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative rounded-[28px] p-8 md:p-10 ${surfaceClass} ${className}`}
    >
      {/* Top-right concave cutout housing floating pill */}
      <div
        className="absolute right-0 top-0 z-10 rounded-bl-[24px] pb-3 pl-3"
        style={{ backgroundColor: notchBg }}
      >
        {/* Left horizontal-to-vertical concave fillet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute -left-6 top-0 size-6"
        >
          <path d="M0 0C13.255 0 24 10.745 24 24V0H0Z" fill={notchBg} />
        </svg>

        {/* Bottom right vertical-to-horizontal concave fillet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute -bottom-6 right-0 size-6"
        >
          <path d="M0 0H24V24C24 10.745 13.255 0 0 0Z" fill={notchBg} />
        </svg>

        <span
          className={`inline-flex h-9 items-center rounded-full px-4 text-[0.7rem] font-bold uppercase tracking-[0.14em] ${badgeClass}`}
        >
          {badge}
        </span>
      </div>

      {children}
    </div>
  );
}

export function PillToggle<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layoutId = "pill-toggle",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutId?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#7d929e]/30 bg-surface p-1.5"
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`relative min-h-10 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
              active ? "text-dust" : "text-coffee/75 hover:text-coffee"
            }`}
          >
            {active ? (
              reduce ? (
                <span
                  className="absolute inset-0 rounded-full bg-yale"
                  aria-hidden="true"
                />
              ) : (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-yale"
                  aria-hidden="true"
                />
              )
            ) : null}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ScheduleRow({
  title,
  meta,
  body,
  actionLabel,
  active = false,
  onSelect,
  onBook,
}: {
  title: string;
  meta: string;
  body: string;
  actionLabel: string;
  active?: boolean;
  onSelect: () => void;
  onBook?: () => void;
}) {
  return (
    <article
      className={`group flex flex-col justify-between gap-5 rounded-3xl border p-6 transition-all duration-300 md:flex-row md:items-center md:px-8 md:py-6 ${
        active
          ? "border-yale bg-[#e6e0d8] ring-1 ring-yale/25"
          : "border-[#7d929e]/25 bg-[#e6e0d8]/80 hover:border-yale/60 hover:bg-[#e6e0d8]"
      }`}
    >
      <button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        className="grid min-w-0 flex-1 gap-2 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-6"
      >
        <div>
          <p className="micro-label text-steel-accessible">{meta}</p>
          <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-coffee">
            {title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-coffee/80">{body}</p>
      </button>

      <a
        href="#prebooking"
        onClick={() => {
          onBook?.();
        }}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-yale bg-transparent px-6 text-xs font-semibold uppercase tracking-[0.14em] text-yale transition-colors duration-200 hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
      >
        {actionLabel}
      </a>
    </article>
  );
}
