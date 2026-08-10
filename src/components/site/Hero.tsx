import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { media } from "@/lib/media";
import { BRAND } from "@/lib/site";
import { AnimatedHeading } from "@/components/site/Reveal";

export function Hero() {
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const yDecor = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 30]);

  return (
    <section
      id="home"
      aria-label="Lakzee Fitness introduction"
      className="texture-grain relative flex min-h-svh items-center overflow-hidden bg-background"
    >
      <motion.div
        className="absolute inset-0 size-full"
        initial={{ scale: 1 }}
        animate={{ scale: reduce ? 1 : 1.06 }}
        transition={{ duration: 10, delay: 1.5, ease: "linear" }}
      >
        <img
          src={media.hero}
          alt="Athlete training with battle ropes in a dark gym"
          width={1920}
          height={1088}
          className="size-full object-cover object-[70%_center]"
        />
      </motion.div>
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div
        className="stripe-outline absolute bottom-0 left-[46%] hidden h-[70%] w-40 -skew-x-12 opacity-70 lg:block"
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 right-0 hidden w-px bg-border lg:block" aria-hidden="true" />
      <motion.div
        style={{ y: yDecor }}
        className="absolute right-5 top-1/2 hidden lg:block"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.25, y: "-50%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="brand-vertical text-lg text-foreground"
        >
          Lakzee Fitness
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-24 pt-32 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="eyebrow"
        >
          {BRAND.tagline}
        </motion.p>

        <AnimatedHeading
          as={motion.h1}
          delay={0.8}
          className="mt-6 max-w-4xl text-[3.4rem] leading-[0.88] sm:text-7xl lg:text-[7.5rem]"
        >
          {["Build your", <span key="accent" className="text-brand">strongest <span className="text-foreground">self.</span></span>]}
        </AnimatedHeading>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-8 flex max-w-xl flex-col gap-4 border-l-2 border-brand pl-5"
        >
          <span className="display text-2xl tracking-[0.12em] text-foreground">Lakzee Fitness</span>
          <p className="text-base leading-relaxed text-muted-foreground">
            Train harder. Move better. Become stronger.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#prebooking"
            className="group relative grid min-h-14 overflow-hidden place-items-center border border-brand bg-transparent px-9 text-sm font-bold uppercase tracking-[0.18em] text-brand transition-colors duration-300 hover:text-primary-foreground"
            style={{ clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)" }}
          >
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-brand transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            <span className="relative z-10 flex items-center gap-2">
              Start your journey
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
          <a
            href="#programs"
            className="group relative grid min-h-14 overflow-hidden place-items-center border border-border px-9 text-sm font-bold uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-brand hover:text-brand"
          >
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-brand/10 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            <span className="relative z-10 flex items-center gap-2">
              View programs
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0" aria-hidden="true" />
            </span>
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
    </section>
  );
}