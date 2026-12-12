import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { NotchedCard, SectionHeader } from "@/components/site/LuxuryPrimitives";
import {
  FaqSection,
  MembershipComparisonTable,
  PageBreadcrumbs,
} from "@/components/site/SeoPageBlocks";
import { BRAND, PROGRAM_DETAILS, SERVICES, STUDIO_FAQS } from "@/lib/site";

const TITLE = "Training Programs in Mettur Dam | Lakzee Fitness Studio";
const DESCRIPTION =
  "Explore weight loss, women's coaching, physique prep, rehab, spinning, and youth fitness programs at Lakzee Fitness Studio in Kunjandiyur, Mettur Dam.";
const CANONICAL_URL = `${BRAND.domain}/programs`;

const PROGRAMS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${BRAND.domain}/#website` },
      about: { "@id": `${BRAND.domain}/#studio` },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BRAND.domain}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Programs",
          item: CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Lakzee Fitness Studio Programs",
      itemListElement: PROGRAM_DETAILS.map((prog, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: prog.title,
        url: `${BRAND.domain}/programs/${prog.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: STUDIO_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export const Route = createFileRoute("/programs/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(PROGRAMS_SCHEMA),
      },
    ],
  }),
  component: ProgramsHubPage,
});

function ProgramsHubPage() {
  const lead = PROGRAM_DETAILS[0];
  const rest = PROGRAM_DETAILS.slice(1);

  return (
    <div className="min-h-screen bg-dust text-coffee">
      <Navbar />
      <main className="px-4 pt-28 pb-20 sm:px-6 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <PageBreadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Programs" }]}
          />

          <div className="rounded-3xl bg-yale p-8 text-dust md:p-14">
            <p className="micro-label text-goldenrod">
              Kunjandiyur, Mettur Dam
            </p>
            <h1 className="mt-4 max-w-[18ch] text-4xl font-normal tracking-tight text-dust md:text-6xl">
              Gym &amp; personal training programs in Mettur Dam
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-dust/85">
              Lakzee Fitness Studio coaches six specialized tracks spanning
              structured fat loss, women&apos;s strength foundations,
              bodybuilding stage preparation, mobility rehabilitation, group
              cardio, and youth athletics under Sakthi Vel and team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/#prebooking"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
              >
                <span>Reserve a studio slot</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/online-coaching"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#dbd4cc]/35 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
              >
                Explore online coaching
              </Link>
            </div>
          </div>

          <section className="mt-16 lg:mt-20">
            <SectionHeader
              eyebrow="Training tracks"
              title="Choose your coaching focus"
              description="Inspect any program below for equipment setup, assigned coach, proof transformations, and track FAQs."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {lead ? (
                <NotchedCard
                  badge="Most requested"
                  notchBg="#dbd4cc"
                  surfaceClass="bg-yale text-dust"
                  badgeClass="bg-goldenrod text-yale"
                  className="flex flex-col"
                >
                  <div className="mt-6 overflow-hidden rounded-2xl">
                    <img
                      src={lead.image}
                      alt={lead.title}
                      width={1200}
                      height={800}
                      loading="eager"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <p className="micro-label mt-6 text-steel">{lead.meta}</p>
                  <h2 className="mt-2 text-3xl font-normal tracking-tight text-dust">
                    {lead.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dust/80">
                    {lead.body}
                  </p>
                  <Link
                    to="/programs/$slug"
                    params={{ slug: lead.slug }}
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                  >
                    <span>Explore program</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </NotchedCard>
              ) : null}

              {rest.map((program) => (
                <article
                  key={program.slug}
                  className="flex flex-col rounded-[28px] border border-[#7d929e]/25 bg-surface p-7 transition-colors hover:border-yale/45"
                >
                  <div className="overflow-hidden rounded-2xl bg-dust">
                    <img
                      src={program.image}
                      alt={program.title}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <p className="micro-label mt-6 text-steel-accessible">
                    {program.meta}
                  </p>
                  <h2 className="mt-2 text-2xl font-medium tracking-tight text-coffee">
                    {program.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-coffee/80">
                    {program.body}
                  </p>
                  <Link
                    to="/programs/$slug"
                    params={{ slug: program.slug }}
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-yale px-6 text-xs font-semibold uppercase tracking-[0.14em] text-yale transition-colors hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
                  >
                    <span>Explore program</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20 border-t border-[#7d929e]/30 pt-16">
            <SectionHeader
              eyebrow="Floor equipment"
              title="Core training zones at Lakzee"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#7d929e]/25 bg-surface p-7"
                >
                  <h3 className="text-xl font-medium tracking-tight text-coffee">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-coffee/80">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20 border-t border-[#7d929e]/30 pt-16">
            <SectionHeader
              eyebrow="Membership comparison"
              title="Compare Basic, Premium & VIP"
              description="Current studio membership rates and offers are confirmed on visit or call (+91-90876-89926 / +91-90875-20750)."
            />
            <div className="mt-10">
              <MembershipComparisonTable />
            </div>
          </section>

          <div className="mt-20">
            <FaqSection items={STUDIO_FAQS} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
