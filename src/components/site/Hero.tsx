import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { media } from "@/lib/media";
import { BRAND, STATS } from "@/lib/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Lakzee Fitness studio introduction"
      className="bg-dust px-4 pt-24 pb-10 sm:px-6 lg:px-10 lg:pt-28 lg:pb-14"
    >
      <div className="relative mx-auto flex min-h-[82svh] max-w-[1440px] flex-col justify-end overflow-hidden rounded-3xl bg-yale">
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={reduce ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <img
            src={media.hero}
            alt="Athlete training with battle ropes on the Lakzee Fitness floor"
            width={1920}
            height={1088}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="size-full object-cover object-[72%_center] opacity-85"
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f3b59] via-[#0f3b59]/75 to-[#0f3b59]/30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f3b59]/95 via-[#0f3b59]/60 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full p-7 sm:p-10 lg:p-16">
          <div className="max-w-3xl">
            <p className="micro-label inline-flex items-center gap-2 text-goldenrod">
              <MapPin className="size-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Kunjandiyur, Mettur Dam</span>
            </p>

            <h1 className="mt-5 max-w-[14ch] text-[2.85rem] leading-[1.02] font-normal tracking-tight text-dust sm:text-6xl lg:text-[5.25rem]">
              Train with purpose. Build lasting strength.
            </h1>

            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-dust/85 sm:text-lg">
              Coached weight loss, strength conditioning, and physique
              preparation at {BRAND.name} under {BRAND.founder} and our Mettur
              Dam coaching team.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#prebooking"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-goldenrod px-7 text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors duration-200 hover:bg-brand-deep"
              >
                <span>Reserve a slot</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#transformations"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#dbd4cc]/35 bg-yale/50 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-dust backdrop-blur-sm transition-colors duration-200 hover:border-goldenrod hover:text-goldenrod"
              >
                See transformations
              </a>
            </div>
          </div>

          <div className="mt-14 grid items-end gap-8 border-t border-[#7d929e]/35 pt-7 lg:grid-cols-12">
            <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="micro-label text-steel">{stat.label}</dt>
                  <dd className="display tabular-metrics mt-2 text-3xl font-medium tracking-tight text-dust sm:text-4xl">
                    {stat.value}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
              <div className="col-span-2 sm:col-span-1">
                <dt className="micro-label text-steel">Training format</dt>
                <dd className="display mt-2 text-3xl font-medium tracking-tight text-dust sm:text-4xl">
                  Studio &amp; online
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#7d929e]/35 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <p className="text-sm font-medium text-dust">
                  {BRAND.name} Studio
                </p>
                <p className="mt-0.5 text-xs text-dust/75">
                  Salem Main Road, Opposite Bharat Petrol Bunk
                </p>
              </div>
              <span className="rounded-full bg-goldenrod px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-yale">
                {BRAND.tagline}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
