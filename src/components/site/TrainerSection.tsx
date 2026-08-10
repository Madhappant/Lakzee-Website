import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { TRAINERS } from "@/lib/site";

export function TrainerSection() {
  return (
    <section id="trainers" className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="The team"
          title="Meet our best"
          accent="trainers"
          body="Our expert trainers bring years of experience and a passion for fitness. With personalized guidance and motivation, they make every step of your journey a success."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {TRAINERS.map((trainer, i) => (
            <Reveal key={trainer.name} delay={0.06 * i}>
              <article className="group relative h-full overflow-hidden border border-border bg-background">
                <div className="relative overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name}, ${trainer.role} at Lakzee Fitness`}
                    loading="lazy"
                    width={640}
                    height={860}
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-0 top-5 bg-brand px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-primary-foreground">
                    {trainer.name}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-foreground">{trainer.name}</h3>
                  <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand">
                    {trainer.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>
                  <p className="mt-4 border-t border-border pt-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {trainer.specialization}
                  </p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-brand"
                  >
                    View profile
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}