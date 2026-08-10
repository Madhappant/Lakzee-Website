import { ArrowRight } from "lucide-react";
import { media } from "@/lib/media";
import { Reveal, VerticalBrand } from "@/components/site/Reveal";

export function Welcome() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-border bg-background py-24 lg:py-32">
      <VerticalBrand className="absolute left-4 top-24 hidden text-base lg:block" />
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:px-16">
        <Reveal>
          <div>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="inline-block h-[2px] w-10 bg-brand" aria-hidden="true" />
              Welcome
            </p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl">
              Welcome to
              <br />
              <span className="text-brand">Lakzee Fitness</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
              Empower your fitness journey with Lakzee Fitness — your destination for health, strength and
              vitality. Discover personalized fitness plans, expert training and a supportive community that
              inspires you to achieve your goals.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Whether you are just starting out or taking your fitness to the next level, Lakzee Fitness has
              something for everyone.
            </p>
            <a
              href="#who-we-are"
              className="group mt-9 inline-flex min-h-14 items-center gap-3 border border-brand px-8 text-sm font-bold uppercase tracking-[0.18em] text-brand transition-colors duration-200 hover:bg-brand hover:text-primary-foreground"
            >
              Discover Lakzee
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-24 w-24 border-l-2 border-t-2 border-brand lg:block" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-border bg-muted">
              <img
                src={media.welcome}
                alt="Two members training together with a medicine ball at Lakzee Fitness"
                loading="lazy"
                width={934}
                height={1064}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden bg-brand px-6 py-4 lg:block">
              <span className="display text-2xl leading-none text-primary-foreground">Fitness friend forever</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}