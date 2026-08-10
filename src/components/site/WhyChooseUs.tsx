import { Check } from "lucide-react";
import { Counter, Reveal } from "@/components/site/Reveal";
import { AmbientGlow } from "@/components/site/AmbientGlow";
import { media } from "@/lib/media";
import { STATS, WHY_CHOOSE } from "@/lib/site";

export function WhyChooseUs() {
  return (
    <section id="why" className="relative z-0 overflow-hidden border-t border-border bg-background py-24 lg:py-32">
      <AmbientGlow delay={0.4} className="left-[-15%] top-[10%]" />
      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-16">
        <Reveal>
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="inline-block h-[2px] w-10 bg-brand" aria-hidden="true" />
              Why choose Lakzee
            </p>
            <h2 className="text-5xl sm:text-6xl lg:text-[4.5rem]">
              Discipline that
              <br />
              <span className="text-brand">changes bodies</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              We provide a welcoming and motivating environment for all fitness levels. Whether you want to
              lose weight, build strength or improve overall wellness, our expert trainers guide you every
              step of the way.
            </p>

            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {WHY_CHOOSE.map((reason) => (
                <li key={reason} className="flex min-w-0 items-start gap-3 border-t border-border pt-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-brand text-primary-foreground">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-muted-foreground">{reason}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-10">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="display text-5xl text-brand">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div className="clip-angle overflow-hidden border-r-4 border-brand">
              <img
                src={media.rope}
                alt="Athlete training hard with battle ropes at Lakzee Fitness"
                loading="lazy"
                width={633}
                height={827}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div
              className="stripe-brand absolute -bottom-5 -left-5 hidden h-24 w-24 opacity-90 lg:block"
              aria-hidden="true"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}