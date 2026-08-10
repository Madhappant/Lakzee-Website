import { Check } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { AmbientGlow } from "@/components/site/AmbientGlow";
import { MEMBERSHIPS } from "@/lib/site";

export function Membership() {
  return (
    <section id="membership" className="relative z-0 overflow-hidden bg-surface py-24 lg:py-32">
      <AmbientGlow delay={0.6} className="right-[-15%] top-[-10%]" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Membership packages"
          title="Pick your"
          accent="commitment"
          body="Pricing is confirmed at the studio — reserve your slot now and our team shares the current offer for your chosen package."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {MEMBERSHIPS.map((plan, i) => (
            <Reveal key={plan.tier} delay={0.08 * i}>
              <article
                className={`relative flex h-full flex-col p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? "border-2 border-brand bg-background"
                    : "border border-border bg-background"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 left-8 bg-brand px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-primary-foreground">
                    Most popular
                  </span>
                ) : null}
                <h3 className="text-3xl text-foreground">{plan.tier}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{plan.summary}</p>
                <p className="mt-7 flex items-end gap-1">
                  <span className="display text-6xl text-brand">{plan.price}</span>
                  <span className="pb-2 text-sm text-muted-foreground">{plan.period}</span>
                </p>
                <p className="mt-1 text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Pricing available on request
                </p>
                <ul className="mt-7 grid gap-3 border-t border-border pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#prebooking"
                  className={`mt-8 grid min-h-13 place-items-center text-sm font-bold uppercase tracking-[0.18em] transition-colors duration-200 ${
                    plan.featured
                      ? "bg-brand text-primary-foreground hover:bg-brand-deep"
                      : "border border-border text-foreground hover:border-brand hover:text-brand"
                  }`}
                >
                  Join now
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}