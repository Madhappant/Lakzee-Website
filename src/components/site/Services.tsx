import { ArrowUpRight, Dumbbell, HeartPulse, Target, Users } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SERVICES } from "@/lib/site";

const ICONS = {
  heart: HeartPulse,
  dumbbell: Dumbbell,
  users: Users,
  target: Target,
};

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Our best services"
          title="Everything you need"
          accent="under one roof"
          body="Cardio, strength, group energy and one-on-one coaching — every service at Lakzee Fitness is built around measurable progress."
        />

        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.title} delay={0.06 * i}>
                <article className="group relative h-full bg-background p-8 transition-colors duration-300 hover:bg-surface-2">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="grid size-14 place-items-center border border-border text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-primary-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
                  <a
                    href="#prebooking"
                    className="mt-7 inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand"
                  >
                    Learn more
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}