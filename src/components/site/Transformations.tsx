import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { SectionHeading } from "@/components/site/Reveal";
import { TRANSFORMATIONS, type TransformationCategory, type TransformationMode } from "@/lib/site";

type Filter = "all" | TransformationCategory | TransformationMode;
const FILTERS: Filter[] = ["all", "men", "women"];

export function Transformations() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    if (filter === "all") return TRANSFORMATIONS;
    return TRANSFORMATIONS.filter(
      (item) => item.category === filter || item.mode === filter,
    );
  }, [filter]);

  return (
    <section id="transformations" className="border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Our portfolio"
          title="Real people."
          accent="Real transformations."
          body="Explore our journey of transforming lives through fitness, nutrition and wellness — online and inside the studio. Drag any slider to compare before and after."
        />

        <div className="mt-12 flex flex-wrap gap-3" role="group" aria-label="Filter transformations">
          {FILTERS.map((option) => {
            const isActive = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                aria-pressed={isActive}
                className={`min-h-11 px-6 text-[0.72rem] font-bold uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isActive
                    ? "bg-brand text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-brand hover:text-brand"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="border border-border bg-surface"
              >
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  label={`${item.name} ${item.id}`}
                />
                <div className="flex items-start justify-between gap-4 border-t-2 border-brand p-5">
                  <div className="min-w-0">
                    <h3 className="truncate text-xl text-foreground">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                  </div>
                  <span className="shrink-0 border border-border px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-brand">
                    {item.mode}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}