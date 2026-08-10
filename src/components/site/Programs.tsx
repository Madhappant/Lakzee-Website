import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Counter, Reveal, SectionHeading } from "@/components/site/Reveal";
import { PROGRAMS, STATS } from "@/lib/site";

export function Programs() {
  const [active, setActive] = useState(0);

  return (
    <section id="programs" className="border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Featured programs"
          title="Join our healthy"
          accent="class together"
          body="Dynamic, engaging programs designed to suit all fitness levels. From strength training to yoga, experience workouts that inspire and challenge you."
        />

        <div className="mt-12 flex flex-wrap gap-10 border-y border-border py-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="min-w-40">
              <p className="display text-6xl text-brand">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-4">
          {PROGRAMS.map((program, i) => {
            const isActive = active === i;
            return (
              <Reveal key={program.title} delay={0.06 * i}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative block h-full w-full overflow-hidden bg-surface text-left"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className={`aspect-[4/5] w-full object-cover transition-all duration-700 ${
                      isActive ? "scale-105 opacity-70" : "scale-100 opacity-40 grayscale"
                    }`}
                  />
                  <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
                    <motion.div
                      className="absolute inset-0 bg-background clip-slash origin-bottom"
                      initial={{ y: 0 }}
                      whileInView={{ y: "101%" }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.1 }}
                    />
                  </div>
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span
                      className={`mb-3 inline-block text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors ${
                        isActive ? "text-brand" : "text-muted-foreground"
                      }`}
                    >
                      {program.meta}
                    </span>
                    <h3 className="text-2xl text-foreground">{program.title}</h3>
                    <p
                      className={`grid overflow-hidden text-sm leading-relaxed text-muted-foreground transition-all duration-500 ${
                        isActive ? "mt-3 max-h-32 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <span>{program.body}</span>
                    </p>
                    <span
                      className={`mt-5 grid size-10 place-items-center transition-colors duration-300 ${
                        isActive ? "bg-brand text-primary-foreground" : "border border-border text-foreground"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="size-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}