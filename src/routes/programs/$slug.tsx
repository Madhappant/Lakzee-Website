import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { FaqSection, PageBreadcrumbs } from "@/components/site/SeoPageBlocks";
import {
  BRAND,
  MEMBERSHIPS,
  PROGRAM_DETAILS,
  TRAINERS,
  TRANSFORMATIONS,
  type ProgramDetail,
} from "@/lib/site";

export const Route = createFileRoute("/programs/$slug")({
  loader: ({ params }) => {
    const program = PROGRAM_DETAILS.find((item) => item.slug === params.slug);
    if (!program) {
      throw notFound();
    }
    return { program };
  },
  head: ({ loaderData }) => {
    const program: ProgramDetail | undefined = loaderData?.program;
    if (!program) {
      return {
        meta: [
          { title: "Program Not Found | Lakzee Fitness Studio" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const url = `${BRAND.domain}/programs/${program.slug}`;
    const pageTitle = `${program.seoTitle} | ${BRAND.name} Studio`;
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: pageTitle,
          description: program.seoDescription,
          isPartOf: { "@id": `${BRAND.domain}/#website` },
          about: { "@id": `${url}#service` },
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
              item: `${BRAND.domain}/programs`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: program.title,
              item: url,
            },
          ],
        },
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: program.title,
          serviceType: program.meta,
          description: program.directAnswer,
          provider: { "@id": `${BRAND.domain}/#studio` },
          areaServed: [
            { "@type": "City", name: "Mettur Dam" },
            { "@type": "AdministrativeArea", name: "Salem" },
          ],
          url,
        },
        {
          "@type": "FAQPage",
          mainEntity: program.faqs.map((faq) => ({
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

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: program.seoDescription },
        {
          name: "robots",
          content:
            "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: program.seoDescription },
        { property: "og:url", content: url },
        { name: "twitter:title", content: pageTitle },
        { name: "twitter:description", content: program.seoDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(schema),
        },
      ],
    };
  },
  component: ProgramDetailPage,
});

function ProgramDetailPage() {
  const { program } = Route.useLoaderData();
  const coach =
    TRAINERS.find((t) => t.name === program.leadCoachName) ?? TRAINERS[1];
  const recommendedPlan =
    MEMBERSHIPS.find((m) => m.tier === program.recommendedTier) ??
    MEMBERSHIPS[1];
  const proofItems = TRANSFORMATIONS.filter((item) =>
    program.transformationIds.includes(item.id),
  );
  const siblings = PROGRAM_DETAILS.filter(
    (item) => item.slug !== program.slug,
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-dust text-coffee">
      <Navbar />
      <main className="px-4 pt-28 pb-20 sm:px-6 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <PageBreadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Programs", to: "/programs" },
              { label: program.title },
            ]}
          />

          <section className="grid gap-10 overflow-hidden rounded-3xl bg-yale p-8 text-dust md:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="micro-label text-goldenrod">{program.meta}</p>
              <h1 className="mt-4 max-w-[18ch] text-4xl font-normal tracking-tight text-dust md:text-6xl">
                {program.seoTitle}
              </h1>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-dust/85">
                {program.directAnswer}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/#prebooking"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                >
                  <span>Reserve {program.title} slot</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${BRAND.phones[0]}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#dbd4cc]/35 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
                >
                  Call {BRAND.phones[0]}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#7d929e]/30">
                <img
                  src={program.image}
                  alt={program.title}
                  width={1200}
                  height={825}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </section>

          <section className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#7d929e]/25 bg-surface p-8 lg:col-span-7">
              <p className="micro-label text-steel-accessible">
                What this track covers
              </p>
              <h2 className="mt-3 text-3xl font-normal tracking-tight text-coffee">
                How sessions work at {BRAND.name}
              </h2>
              <ul className="mt-7 grid gap-4">
                {program.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border-t border-[#7d929e]/25 pt-4 text-sm leading-relaxed text-coffee/85"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-yale text-goldenrod">
                      <Check
                        className="size-3 stroke-[2.25]"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:col-span-5">
              {coach ? (
                <article className="flex items-center gap-5 rounded-3xl border border-[#7d929e]/25 bg-surface p-6">
                  <img
                    src={coach.image}
                    alt={`${coach.name}, ${coach.role}`}
                    width={160}
                    height={215}
                    loading="lazy"
                    className="h-28 w-24 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div>
                    <p className="micro-label text-steel-accessible">
                      Assigned lead coach
                    </p>
                    <h2 className="mt-1 text-2xl font-medium tracking-tight text-coffee">
                      {coach.name}
                    </h2>
                    <p className="text-xs font-medium text-yale">
                      {coach.role}
                    </p>
                    <p className="mt-2 text-sm text-coffee/80">{coach.bio}</p>
                  </div>
                </article>
              ) : null}

              {recommendedPlan ? (
                <article className="rounded-3xl bg-coffee p-7 text-dust">
                  <p className="micro-label text-goldenrod">
                    Recommended studio tier
                  </p>
                  <h2 className="mt-2 text-3xl font-normal tracking-tight text-dust">
                    {recommendedPlan.tier}
                  </h2>
                  <p className="mt-2 text-sm text-dust/80">
                    {recommendedPlan.summary}
                  </p>
                  <p className="micro-label mt-4 text-steel">
                    {recommendedPlan.rateNote}
                  </p>
                </article>
              ) : null}
            </div>
          </section>

          {proofItems.length > 0 ? (
            <section className="mt-20 border-t border-[#7d929e]/30 pt-16">
              <p className="micro-label mb-3 text-steel-accessible">
                Documented outcomes
              </p>
              <h2 className="text-3xl font-normal tracking-tight text-coffee md:text-5xl">
                Client results in this category
              </h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {proofItems.map((item) => (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-3xl border border-[#7d929e]/25 bg-surface p-4"
                  >
                    <BeforeAfterSlider
                      before={item.before}
                      after={item.after}
                      label={`${item.name} ${item.id}`}
                    />
                    <div className="px-3 pt-5 pb-2">
                      <h3 className="text-xl font-medium text-coffee">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-coffee/75">{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-20">
            <FaqSection
              eyebrow="Program answers"
              title={`${program.title} FAQs`}
              items={program.faqs}
            />
          </div>

          <section className="mt-20 border-t border-[#7d929e]/30 pt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label mb-2 text-steel-accessible">
                  Explore more tracks
                </p>
                <h2 className="text-3xl font-normal tracking-tight text-coffee">
                  Related studio programs
                </h2>
              </div>
              <Link
                to="/programs"
                className="micro-label link-underline text-yale hover:text-coffee"
              >
                View all programs
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.slug}
                  to="/programs/$slug"
                  params={{ slug: sibling.slug }}
                  className="rounded-3xl border border-[#7d929e]/25 bg-surface p-7 transition-colors hover:border-yale"
                >
                  <p className="micro-label text-steel-accessible">
                    {sibling.meta}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-coffee">
                    {sibling.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-coffee/80">
                    {sibling.body}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
