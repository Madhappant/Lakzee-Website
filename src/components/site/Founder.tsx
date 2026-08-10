import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { media } from "@/lib/media";
import { BRAND } from "@/lib/site";
import { Reveal, AnimatedHeading } from "@/components/site/Reveal";

export function Founder() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yDecor = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 35, reduce ? 0 : -35]);
  const yImage = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 20, reduce ? 0 : -20]);

  return (
    <section ref={ref} id="founder" className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <motion.div
        style={{ y: yDecor }}
        className="stripe-outline absolute -right-10 top-0 hidden h-full w-56 -skew-x-12 opacity-40 lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-16 z-10">
        <Reveal>
          <div className="relative">
            <div className="clip-angle-tl relative overflow-hidden border-b-4 border-brand">
              <motion.img
                style={{ y: yImage }}
                src={media.founder}
                alt={`${BRAND.founder}, founder of Lakzee Fitness`}
                loading="lazy"
                width={1121}
                height={1496}
                className="aspect-[3/4] w-full object-cover object-top scale-110"
              />
              <motion.div
                className="absolute inset-0 z-10 bg-brand clip-slash origin-bottom"
                initial={reduce ? { opacity: 0 } : { y: 0 }}
                whileInView={reduce ? { opacity: 0 } : { y: "101%" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                aria-hidden="true"
              />
            </div>
            <div className="absolute bottom-6 left-0 bg-background px-5 py-3 shadow-hard">
              <p className="eyebrow">Founded by</p>
              <p className="display text-3xl text-foreground">{BRAND.founder}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="border-l-2 border-brand pl-6 lg:pl-10">
            <p className="eyebrow mb-4">Founder&apos;s vision</p>
            <AnimatedHeading className="text-5xl sm:text-6xl lg:text-[4.5rem]">
              {["Passion meets", <span key="accent" className="text-brand">innovation</span>]}
            </AnimatedHeading>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Lakzee Fitness is more than just a brand — it is a movement toward a healthier, stronger you.
              Every plan, every session and every rep is built to make discipline sustainable.
            </p>

            <dl className="mt-9 grid gap-6 sm:grid-cols-2">
              <div className="border-t border-border pt-5">
                <dt className="eyebrow mb-2">Our mission</dt>
                <dd className="text-base text-foreground">To inspire a fit and disciplined lifestyle.</dd>
              </div>
              <div className="border-t border-border pt-5">
                <dt className="eyebrow mb-2">Our approach</dt>
                <dd className="text-base text-foreground">
                  Personalized training, community support and cutting-edge workouts.
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}