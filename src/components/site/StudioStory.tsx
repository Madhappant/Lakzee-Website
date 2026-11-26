import { media } from "@/lib/media";
import { BRAND, MISSION, WHAT_SETS_US_APART } from "@/lib/site";
import {
  ImageCurtain,
  LuxuryReveal,
  SectionHeader,
} from "@/components/site/LuxuryPrimitives";

export function StudioStory() {
  const leadFeature = WHAT_SETS_US_APART[0];
  const sideFeatures = WHAT_SETS_US_APART.slice(1);

  return (
    <section
      id="about"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div
          id="founder"
          className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-5">
            <ImageCurtain className="group overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-yale">
              <div className="overflow-hidden">
                <img
                  src={media.founder}
                  alt={`${BRAND.founder}, founder and head coach at ${BRAND.name}`}
                  loading="lazy"
                  width={1121}
                  height={1496}
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#7d929e]/30 px-7 py-6">
                <div>
                  <p className="display text-2xl font-medium tracking-tight text-dust">
                    {BRAND.founder}
                  </p>
                  <p className="micro-label mt-1 text-steel">
                    Founder &amp; head coach
                  </p>
                </div>
                <a
                  href="#prebooking"
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-goldenrod px-5 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                >
                  Train with us
                </a>
              </div>
            </ImageCurtain>
          </div>

          <LuxuryReveal delay={0.08} className="lg:col-span-7 lg:pt-4">
            <p className="micro-label mb-3 text-steel-accessible">
              Founder &amp; head coach
            </p>
            <h2 className="max-w-[16ch] text-4xl font-normal tracking-tight text-coffee md:text-6xl">
              Discipline built to fit everyday life
            </h2>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-coffee/85 sm:text-[1.0625rem]">
              {BRAND.name} was started by {BRAND.founder} with a practical
              belief: lasting results come from clear coaching, consistent
              training blocks, and a room where beginners feel as welcome as
              competitive athletes.
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-coffee/85 sm:text-[1.0625rem]">
              Whether you walk in on day one looking to lose weight or step on
              stage in peak conditioning, every program pairs structured
              workouts with realistic nutrition and personal accountability.
            </p>

            <div id="vision" className="mt-10 grid gap-5 sm:grid-cols-2">
              {MISSION.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-[#7d929e]/25 bg-surface p-7 transition-colors duration-300 hover:border-yale/40"
                >
                  <h3 className="text-2xl font-medium tracking-tight text-coffee">
                    {item.title}
                  </h3>
                  <div
                    className="my-3.5 h-px bg-[#7d929e]/30"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-coffee/80">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </LuxuryReveal>
        </div>

        <div
          id="who-we-are"
          className="mt-20 border-t border-[#7d929e]/30 pt-20 lg:mt-28 lg:pt-24"
        >
          <SectionHeader
            eyebrow={BRAND.name}
            title="What makes Lakzee work"
            description="Commercial iron, qualified supervision, and structured classes under one roof in Mettur Dam."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {leadFeature ? (
              <LuxuryReveal className="lg:col-span-6">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-coffee p-4 text-dust sm:p-5">
                  <div className="flex-1 overflow-hidden rounded-2xl">
                    <img
                      src={leadFeature.image}
                      alt={leadFeature.title}
                      loading="lazy"
                      width={800}
                      height={520}
                      className="aspect-[16/10] size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 lg:aspect-auto lg:min-h-[320px]"
                    />
                  </div>
                  <div className="p-4 pt-6 sm:p-5">
                    <h3 className="text-2xl font-medium tracking-tight text-dust sm:text-3xl">
                      {leadFeature.title}
                    </h3>
                    <div
                      className="my-3.5 h-px bg-[#7d929e]/30"
                      aria-hidden="true"
                    />
                    <p className="max-w-[46ch] text-sm leading-relaxed text-dust/80">
                      {leadFeature.body}
                    </p>
                  </div>
                </article>
              </LuxuryReveal>
            ) : null}

            <div className="grid gap-6 lg:col-span-6">
              {sideFeatures.map((item, idx) => (
                <LuxuryReveal key={item.title} delay={0.08 * (idx + 1)}>
                  <article className="group grid h-full items-center overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-surface p-4 sm:grid-cols-[240px_minmax(0,1fr)] sm:gap-5 sm:p-5">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-dust">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        width={800}
                        height={520}
                        className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-4 sm:p-3">
                      <h3 className="text-2xl font-medium tracking-tight text-coffee">
                        {item.title}
                      </h3>
                      <div
                        className="my-3 h-px bg-[#7d929e]/30"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-coffee/80">
                        {item.body}
                      </p>
                    </div>
                  </article>
                </LuxuryReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
