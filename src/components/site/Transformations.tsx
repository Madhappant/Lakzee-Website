import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { PillToggle, SectionHeader } from "@/components/site/LuxuryPrimitives";
import { TRANSFORMATIONS, type TransformationCategory } from "@/lib/site";

type Filter = "all" | TransformationCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All results" },
  { value: "women", label: "Women" },
  { value: "men", label: "Men" },
];

export function Transformations() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    if (filter === "all") return TRANSFORMATIONS;
    return TRANSFORMATIONS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="transformations"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Online coaching"
          title="Real clients. Measured progress."
          rightSlot={
            <PillToggle
              options={FILTERS}
              value={filter}
              onChange={setFilter}
              ariaLabel="Filter transformations"
              layoutId="transformations-filter"
            />
          }
        />
        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-coffee/80 sm:text-base">
          Drag any divider across the photo to compare before and after client
          transformations completed through Lakzee coaching.{" "}
          <Link
            to="/online-coaching"
            className="font-medium text-yale underline decoration-[#7d929e]/50 underline-offset-4 transition-colors hover:text-goldenrod"
          >
            Read the online coaching breakdown
          </Link>
          .
        </p>

        <motion.div
          layout={!reduce}
          className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduce}
                initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-surface p-4"
              >
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  label={`${item.name} ${item.id}`}
                />
                <div className="flex items-start justify-between gap-4 border-t border-[#7d929e]/30 px-3 pt-5 pb-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-2xl font-medium tracking-tight text-coffee">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-coffee/75">{item.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-yale px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-dust">
                    Online coaching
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
