import { Reveal } from "@/components/site/Reveal";
import { AmbientGlow } from "@/components/site/AmbientGlow";
import { MISSION } from "@/lib/site";

export function VisionMission() {
  return (
    <section id="vision" className="relative z-0 border-t border-border bg-background py-24 lg:py-32 overflow-hidden">
      <AmbientGlow delay={0.2} className="left-[-10%] top-[-20%]" />
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal>
            <div>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="inline-block h-[2px] w-10 bg-brand" aria-hidden="true" />
                Vision &amp; Mission
              </p>
              <h2 className="text-5xl sm:text-6xl">
                Our <span className="text-brand">vision</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                To inspire individuals to embrace a healthier lifestyle through innovative, personalized and
                holistic fitness solutions — a world where everyone feels empowered to achieve their physical
                and mental well-being goals.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-px bg-border sm:grid-cols-2">
            {MISSION.map((item, i) => (
              <Reveal key={item.title} delay={0.06 * i}>
                <article className="group h-full bg-surface p-7 transition-colors duration-300 hover:bg-surface-2">
                  <span className="display text-4xl text-brand/40 transition-colors duration-300 group-hover:text-brand">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}