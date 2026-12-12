import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "@/lib/site";
import { SectionHeader } from "@/components/site/LuxuryPrimitives";

const INITIAL_COUNT = 8;

const BENTO_SPANS: Record<number, string> = {
  0: "md:col-span-2 md:row-span-2",
  5: "md:col-span-2",
};

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();

  const items = showAll ? GALLERY : GALLERY.slice(0, INITIAL_COUNT);

  const step = useCallback((dir: number) => {
    setOpen((current) =>
      current === null
        ? current
        : (current + dir + GALLERY.length) % GALLERY.length,
    );
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const current = open === null ? null : GALLERY[open];

  return (
    <section
      id="gallery"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Kunjandiyur, Mettur Dam"
          title="Inside the Mettur Dam floor"
          description="Free weights, racks, cardio zones, and stage athletes photographed inside the studio. Click any photo to inspect full size."
        />

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] md:grid-cols-4">
          {items.map((item, i) => {
            const spanClass = BENTO_SPANS[i] ?? "";
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View photo: ${item.alt}`}
                className={`group relative overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-surface text-left ${spanClass}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f3b59]/90 via-[#0f3b59]/45 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <span className="micro-label block truncate text-dust">
                    {item.alt}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {GALLERY.length > INITIAL_COUNT ? (
          <div className="mt-10 flex justify-start">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="min-h-11 rounded-full border border-yale bg-transparent px-7 text-xs font-semibold uppercase tracking-[0.16em] text-yale transition-colors duration-200 hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
            >
              {showAll
                ? "Show fewer photos"
                : `Show all ${GALLERY.length} studio photos`}
            </button>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {current && open !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Studio photo viewer"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-yale/95 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border border-[#7d929e]/40 bg-yale text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
            >
              <X className="size-5 stroke-[1.75]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 grid size-12 place-items-center rounded-full border border-[#7d929e]/40 bg-yale text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
            >
              <ChevronLeft
                className="size-5 stroke-[1.75]"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 grid size-12 place-items-center rounded-full border border-[#7d929e]/40 bg-yale text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
            >
              <ChevronRight
                className="size-5 stroke-[1.75]"
                aria-hidden="true"
              />
            </button>
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78svh] w-auto max-w-[90vw] rounded-3xl border border-[#7d929e]/30 object-contain"
            />
            <div className="absolute bottom-5 max-w-[85vw] text-center">
              <p className="text-sm text-dust">{current.alt}</p>
              <p className="micro-label tabular-metrics mt-1 text-steel">
                Photo {open + 1} of {GALLERY.length}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
