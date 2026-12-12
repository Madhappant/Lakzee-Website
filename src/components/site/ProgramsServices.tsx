import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Dumbbell,
  HeartPulse,
  Target,
  Users,
} from "lucide-react";
import { media } from "@/lib/media";
import {
  BRAND,
  PROGRAM_DETAILS,
  PROGRAMS,
  SERVICES,
  WHY_CHOOSE,
} from "@/lib/site";
import {
  ImageCurtain,
  LuxuryReveal,
  NotchedCard,
  ScheduleRow,
  SectionHeader,
} from "@/components/site/LuxuryPrimitives";

const ICONS = {
  heart: HeartPulse,
  dumbbell: Dumbbell,
  users: Users,
  target: Target,
};

const GOAL_MAP: Record<string, string> = {
  "Structured weight loss": "Weight Loss",
  "Recovery & rehabilitation": "General Fitness",
  "Spinning & cardio class": "General Fitness",
  "Children & youth fitness": "Beginner Fitness",
};

export function ProgramsServices({
  onSelectGoal,
}: {
  onSelectGoal?: (goal: string) => void;
}) {
  const [active, setActive] = useState(0);
  const current = PROGRAMS[active] ?? PROGRAMS[0];
  const currentSlug =
    PROGRAM_DETAILS.find((item) => item.title === current?.title)?.slug ??
    "structured-weight-loss";
  const reduce = useReducedMotion();

  return (
    <section
      id="programs"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Training format"
          title="Programs tailored to your goal"
          description="Select any training track below to inspect how sessions are structured inside the studio."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-4 lg:col-span-7">
            {PROGRAMS.map((program, i) => (
              <ScheduleRow
                key={program.title}
                title={program.title}
                meta={program.meta}
                body={program.body}
                actionLabel="Book this track"
                active={active === i}
                onSelect={() => setActive(i)}
                onBook={() => {
                  const mapped = GOAL_MAP[program.title];
                  if (mapped && onSelectGoal) onSelectGoal(mapped);
                }}
              />
            ))}
          </div>

          {current ? (
            <div className="lg:col-span-5">
              <NotchedCard
                badge={current.meta}
                notchBg="#dbd4cc"
                surfaceClass="bg-yale text-dust"
                badgeClass="bg-goldenrod text-yale"
              >
                <div className="group mt-6 overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.image}
                      src={current.image}
                      alt={current.title}
                      loading="lazy"
                      width={1600}
                      height={1100}
                      initial={reduce ? false : { opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? { opacity: 1 } : { opacity: 0.4 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="aspect-[16/11] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </AnimatePresence>
                </div>

                <div className="mt-6 border-t border-[#7d929e]/30 pt-6">
                  <p className="text-3xl font-normal tracking-tight text-dust">
                    {current.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-dust/80">
                    {current.body}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#prebooking"
                      onClick={() => {
                        const mapped = GOAL_MAP[current.title];
                        if (mapped && onSelectGoal) onSelectGoal(mapped);
                      }}
                      className="group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                    >
                      <span>Book this track</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                    <Link
                      to="/programs/$slug"
                      params={{ slug: currentSlug }}
                      className="micro-label link-underline text-dust/85 transition-colors hover:text-goldenrod"
                    >
                      Program guide
                    </Link>
                    <Link
                      to="/programs"
                      className="micro-label link-underline text-steel transition-colors hover:text-goldenrod"
                    >
                      All programs
                    </Link>
                  </div>
                </div>
              </NotchedCard>
            </div>
          ) : null}
        </div>

        <div
          id="services"
          className="mt-20 border-t border-[#7d929e]/30 pt-20 lg:mt-28 lg:pt-24"
        >
          <SectionHeader
            eyebrow="Studio & online"
            title="Everything under one roof"
            description="Cardio endurance, progressive resistance, group classes, and personal coaching on one floor."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map((service, idx) => {
              const Icon = ICONS[service.icon];
              return (
                <LuxuryReveal key={service.title} delay={0.05 * idx}>
                  <article className="flex h-full flex-col rounded-3xl border border-[#7d929e]/25 bg-surface p-8 transition-colors duration-300 hover:border-yale/45">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-yale text-goldenrod">
                      <Icon
                        className="size-5 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-coffee">
                      {service.title}
                    </h3>
                    <div
                      className="my-4 h-px bg-[#7d929e]/30"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-coffee/80">
                      {service.body}
                    </p>
                  </article>
                </LuxuryReveal>
              );
            })}
          </div>
        </div>

        <div
          id="why"
          className="mt-20 rounded-3xl bg-coffee p-8 text-dust md:p-12 lg:mt-28"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <LuxuryReveal className="lg:col-span-7">
              <p className="micro-label mb-3 text-goldenrod">{BRAND.name}</p>
              <h2 className="max-w-[16ch] text-4xl font-normal tracking-tight text-dust md:text-5xl">
                Why members stay consistent here
              </h2>
              <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {WHY_CHOOSE.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-3.5 border-t border-[#7d929e]/30 pt-4"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-goldenrod text-yale">
                      <Check
                        className="size-3 stroke-[2.25]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-sm leading-relaxed text-dust/85">
                      {reason}
                    </span>
                  </li>
                ))}
              </ul>
            </LuxuryReveal>

            <div className="lg:col-span-5">
              <ImageCurtain className="group overflow-hidden rounded-3xl border border-[#7d929e]/30 bg-yale">
                <img
                  src={media.rope}
                  alt="Member conditioning with battle ropes at Lakzee Fitness"
                  loading="lazy"
                  width={633}
                  height={827}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 lg:aspect-[5/6]"
                />
              </ImageCurtain>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
