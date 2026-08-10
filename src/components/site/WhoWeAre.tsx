import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { WHAT_SETS_US_APART } from "@/lib/site";

export function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Who we are"
          title="More than just"
          accent="a gym."
          body="At Lakzee Fitness we are a lifestyle brand dedicated to empowering individuals across fitness, nutrition and mental well-being. We help you push your limits, unlock your potential and embrace a stronger version of yourself."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {WHAT_SETS_US_APART.map((item, i) => (
            <Reveal key={item.title} delay={0.08 * i}>
              <article className="group h-full border border-border bg-background">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    width={800}
                    height={520}
                    className="aspect-[16/10] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="border-t-2 border-brand p-7">
                  <h3 className="text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}