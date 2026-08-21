import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS } from "@/lib/site";
import { media } from "@/lib/media";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !open ? "border-b border-border bg-background/92 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-10">
          <a href="#home" className="flex min-w-0 items-center gap-3" aria-label={`${BRAND.name} home`}>
            <img
              src={media["logo"]}
              alt=""
              width={80}
              height={80}
              className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
            />
            <span className="display whitespace-nowrap text-xl tracking-[0.18em] sm:text-2xl">
              Lakzee <span className="text-brand">Fitness</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#prebooking"
              className="clip-angle-tl bg-brand px-6 py-3 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
              style={{ clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)" }}
            >
              Join Now
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid size-11 place-items-center border border-border text-foreground xl:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-background xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="display text-xl tracking-[0.18em]">
                Lakzee <span className="text-brand">Fitness</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center border border-border"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex h-[calc(100%-72px)] flex-col justify-center gap-1 px-6 pb-16" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35 }}
                  className="display border-b border-border py-4 text-3xl text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#prebooking"
                onClick={() => setOpen(false)}
                className="mt-8 grid min-h-14 place-items-center bg-brand text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
              >
                Join Now
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}