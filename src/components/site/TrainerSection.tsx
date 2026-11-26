import { ArrowRight } from "lucide-react";
import { TRAINERS } from "@/lib/site";
import {
  LuxuryReveal,
  NotchedCard,
  SectionHeader,
} from "@/components/site/LuxuryPrimitives";

export function TrainerSection() {
  return (
    <section
      id="trainers"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Lakzee Fitness"
          title="Meet the coaching team"
          description="Work directly with experienced coaches across strength foundations, women's fitness, youth conditioning, and stage prep."
        />

        <div className="mt-14 grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TRAINERS.map((trainer, idx) => {
            const isLeadCoach = idx === 1;
            const staggerClass = idx % 2 === 1 ? "xl:mt-8" : "";

            if (isLeadCoach) {
              return (
                <LuxuryReveal
                  key={trainer.name}
                  delay={0.06 * idx}
                  className={staggerClass}
                >
                  <NotchedCard
                    badge={trainer.role}
                    notchBg="#dbd4cc"
                    surfaceClass="bg-yale text-dust"
                    badgeClass="bg-goldenrod text-yale"
                    className="group flex flex-col p-5 md:p-6"
                  >
                    <div className="mt-7 overflow-hidden rounded-2xl bg-coffee">
                      <img
                        src={trainer.image}
                        alt={`${trainer.name}, ${trainer.role} at Lakzee Fitness`}
                        loading="lazy"
                        width={640}
                        height={860}
                        className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col pt-6">
                      <h3 className="text-3xl font-normal tracking-tight text-dust">
                        {trainer.name}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-dust/80">
                        {trainer.bio}
                      </p>
                      <p className="mt-5 border-t border-[#7d929e]/30 pt-4 text-xs text-steel">
                        Focus: {trainer.specialization}
                      </p>
                      <a
                        href="#prebooking"
                        className="group/btn mt-5 inline-flex min-h-11 items-center justify-between rounded-full bg-goldenrod px-5 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                      >
                        <span>Train with {trainer.name}</span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </NotchedCard>
                </LuxuryReveal>
              );
            }

            return (
              <LuxuryReveal
                key={trainer.name}
                delay={0.06 * idx}
                className={staggerClass}
              >
                <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-surface p-5">
                  <div className="overflow-hidden rounded-2xl bg-yale">
                    <img
                      src={trainer.image}
                      alt={`${trainer.name}, ${trainer.role} at Lakzee Fitness`}
                      loading="lazy"
                      width={640}
                      height={860}
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-6">
                    <p className="micro-label text-steel-accessible">
                      {trainer.role}
                    </p>
                    <h3 className="mt-2 text-3xl font-normal tracking-tight text-coffee">
                      {trainer.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-coffee/80">
                      {trainer.bio}
                    </p>
                    <p className="mt-5 border-t border-[#7d929e]/30 pt-4 text-xs text-coffee/70">
                      Focus: {trainer.specialization}
                    </p>
                    <a
                      href="#prebooking"
                      className="group/btn mt-5 inline-flex min-h-11 items-center justify-between rounded-full border border-yale px-5 text-xs font-semibold uppercase tracking-[0.14em] text-yale transition-colors hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
                    >
                      <span>Train with {trainer.name}</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </LuxuryReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
