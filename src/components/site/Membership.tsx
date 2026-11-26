import { ArrowRight, Check } from "lucide-react";
import { MEMBERSHIPS } from "@/lib/site";
import {
  LuxuryReveal,
  NotchedCard,
  SectionHeader,
} from "@/components/site/LuxuryPrimitives";

export function Membership({
  selectedPlan,
  onSelectPlan,
}: {
  selectedPlan?: string;
  onSelectPlan?: (plan: string) => void;
}) {
  return (
    <section
      id="membership"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Lakzee Fitness"
          title="Membership plans"
          description="Choose a tier below to pre-select it in the booking form. Current studio rates and offers are confirmed directly when our team calls you back."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {MEMBERSHIPS.map((plan, idx) => {
            const isSelected = selectedPlan === plan.tier;

            if (plan.featured) {
              return (
                <LuxuryReveal
                  key={plan.tier}
                  delay={0.07 * idx}
                  className="h-full"
                >
                  <NotchedCard
                    badge="Most popular"
                    notchBg="#dbd4cc"
                    surfaceClass="bg-yale text-dust"
                    badgeClass="bg-goldenrod text-yale"
                    className={`flex h-full flex-col transition-all duration-300 ${
                      isSelected
                        ? "ring-2 ring-goldenrod ring-offset-2 ring-offset-dust"
                        : ""
                    }`}
                  >
                    <div>
                      <h3 className="text-4xl font-normal tracking-tight text-dust sm:text-5xl">
                        {plan.tier}
                      </h3>
                      <p className="micro-label mt-2.5 text-steel">
                        {plan.rateNote}
                      </p>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-dust/80">
                      {plan.summary}
                    </p>

                    <div
                      className="my-7 h-px bg-[#7d929e]/30"
                      aria-hidden="true"
                    />

                    <ul className="grid flex-1 gap-3.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-dust"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-goldenrod text-yale">
                            <Check
                              className="size-3 stroke-[2.25]"
                              aria-hidden="true"
                            />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#prebooking"
                      onClick={() => onSelectPlan?.(plan.tier)}
                      className="group mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors duration-200 hover:bg-brand-deep"
                    >
                      <span>
                        {isSelected
                          ? `${plan.tier} selected`
                          : `Select ${plan.tier}`}
                      </span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </NotchedCard>
                </LuxuryReveal>
              );
            }

            return (
              <LuxuryReveal
                key={plan.tier}
                delay={0.07 * idx}
                className="h-full"
              >
                <article
                  className={`flex h-full flex-col rounded-[28px] border p-8 transition-colors duration-300 md:p-10 ${
                    isSelected
                      ? "border-yale bg-surface ring-2 ring-yale/25"
                      : "border-[#7d929e]/25 bg-surface hover:border-yale/45"
                  }`}
                >
                  <div>
                    <h3 className="text-4xl font-normal tracking-tight text-coffee sm:text-5xl">
                      {plan.tier}
                    </h3>
                    <p className="micro-label mt-2.5 text-steel-accessible">
                      {plan.rateNote}
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-coffee/80">
                    {plan.summary}
                  </p>

                  <div
                    className="my-7 h-px bg-[#7d929e]/30"
                    aria-hidden="true"
                  />

                  <ul className="grid flex-1 gap-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-coffee"
                      >
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-yale text-dust">
                          <Check
                            className="size-3 stroke-[2.25]"
                            aria-hidden="true"
                          />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#prebooking"
                    onClick={() => onSelectPlan?.(plan.tier)}
                    className={`group mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                      isSelected
                        ? "bg-goldenrod text-yale hover:bg-brand-deep"
                        : "border border-yale bg-transparent text-yale hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
                    }`}
                  >
                    <span>
                      {isSelected
                        ? `${plan.tier} selected`
                        : `Select ${plan.tier}`}
                    </span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </LuxuryReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
