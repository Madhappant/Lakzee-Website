import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocation } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS } from "@/lib/site";
import { media } from "@/lib/media";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const resolveAnchor = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) {
      return () => {
        document.body.style.overflow = "";
      };
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled && !open
            ? "border-b border-[#7d929e]/30 bg-yale/92 backdrop-blur-md"
            : "border-b border-[#7d929e]/20 bg-yale/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10">
          <a
            href={isHome ? "#home" : "/"}
            className="flex min-w-0 items-center gap-3.5"
            aria-label={`${BRAND.name} home`}
          >
            <img
              src={media["logo"]}
              alt=""
              width={56}
              height={56}
              className="size-10 shrink-0 rounded-full bg-[#dbd4cc]/10 object-contain p-0.5 sm:size-11"
            />
            <span className="display whitespace-nowrap text-xl font-medium tracking-tight text-dust sm:text-2xl">
              {BRAND.name}
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 xl:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={resolveAnchor(link.href)}
                className="link-underline text-sm font-medium text-dust/85 transition-colors duration-200 hover:text-dust"
              >
                {link.label}
              </a>
            ))}
            <a
              href={resolveAnchor("#prebooking")}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors duration-200 hover:bg-brand-deep"
            >
              Reserve a slot
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-full border border-[#7d929e]/40 bg-yale text-dust transition-colors hover:border-goldenrod hover:text-goldenrod xl:hidden"
          >
            <Menu className="size-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[60] flex flex-col bg-yale xl:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-20 items-center justify-between border-b border-[#7d929e]/30 px-5">
              <div className="flex items-center gap-3">
                <img
                  src={media["logo"]}
                  alt=""
                  width={44}
                  height={44}
                  className="size-10 object-contain"
                />
                <span className="display text-xl font-medium tracking-tight text-dust">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full border border-[#7d929e]/40 bg-yale text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
              >
                <X className="size-5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6"
              aria-label="Mobile links"
            >
              <div className="divide-y divide-[#7d929e]/25">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={resolveAnchor(link.href)}
                    onClick={() => setOpen(false)}
                    className="display flex min-h-14 items-center justify-between text-2xl font-normal tracking-tight text-dust transition-colors hover:text-goldenrod"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="mt-8 grid gap-3 pb-4">
                <a
                  href={resolveAnchor("#prebooking")}
                  onClick={() => setOpen(false)}
                  className="grid min-h-12 place-items-center rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors hover:bg-brand-deep"
                >
                  Reserve a slot
                </a>
                <a
                  href={`tel:${BRAND.phones[0]}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#7d929e]/40 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
                >
                  <Phone
                    className="size-4 text-goldenrod stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <span>Call {BRAND.phones[0]}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
