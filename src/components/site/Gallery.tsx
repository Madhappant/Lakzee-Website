import { useCallback, useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { GALLERY } from "@/lib/site";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yDecor = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 25, reduce ? 0 : -25]);

  const step = useCallback((dir: number) => {
    setOpen((current) =>
      current === null ? current : (current + dir + GALLERY.length) % GALLERY.length,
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
    <section ref={ref} id="gallery" className="relative border-t border-border bg-background py-24 lg:py-32 overflow-hidden">
      <motion.div
        style={{ y: yDecor }}
        className="stripe-brand absolute left-0 top-1/4 hidden h-64 w-32 -skew-y-12 opacity-10 lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-16 z-10">
        <SectionHeading
          eyebrow="Inside the studio"
          title="The Lakzee"
          accent="floor"
          body="Equipment, training, cardio, strength, members and coaches — a look inside Lakzee Fitness."
        />

        <div className="mt-14 columns-2 gap-4 md:columns-3 xl:columns-4 [&>*]:mb-4">
          {GALLERY.map((item, i) => (
            <Reveal key={item.src} delay={0.02 * i} y={16}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open image: ${item.alt}`}
                className="group relative block w-full overflow-hidden border border-border bg-surface"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span
                  className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 grid place-items-center opacity-0 translate-y-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0" aria-hidden="true">
                  <span className="font-sans text-brand font-bold tracking-[0.2em] text-sm flex items-center gap-2">
                    VIEW <ArrowRight className="size-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-background/97 p-4"
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 grid size-12 place-items-center border border-border text-foreground hover:border-brand hover:text-brand"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 grid size-12 place-items-center border border-border text-foreground hover:border-brand hover:text-brand"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 grid size-12 place-items-center border border-border text-foreground hover:border-brand hover:text-brand"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <motion.img
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={current.src}
              alt={current.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82svh] w-auto max-w-[92vw] object-contain"
            />
            <p className="absolute bottom-6 max-w-[80vw] text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {current.alt}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}