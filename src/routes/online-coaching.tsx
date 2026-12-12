import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { Footer } from "@/components/site/Footer";
import { PillToggle } from "@/components/site/LuxuryPrimitives";
import { Navbar } from "@/components/site/Navbar";
import { FaqSection, PageBreadcrumbs } from "@/components/site/SeoPageBlocks";
import {
  BRAND,
  TRANSFORMATIONS,
  type TransformationCategory,
} from "@/lib/site";

const TITLE = "Online Fitness & Fat Loss Coaching | Lakzee Fitness Studio";
const DESCRIPTION =
  "Remote fat loss and body recomposition coaching by Lakzee Fitness coaches Sakthi Vel & Bhuvana, backed by 60-day and 120-day client transformations.";
const CANONICAL_URL = `${BRAND.domain}/online-coaching`;

const ONLINE_FAQS = [
  {
    question: "How does online fitness coaching with Lakzee Fitness work?",
    answer:
      "Online coaching delivers structured training progressions and nutrition guidance tailored to your schedule, equipment access, and bodyweight goal, paired with regular progress reviews from head coach Sakthi Vel and women's coach Bhuvana.",
  },
  {
    question:
      "What client transformation results has Lakzee Fitness documented online?",
    answer:
      "Documented Lakzee online coaching transformations include women's weight loss blocks from 85 kg down to 64 kg and men's 60-day cuts from 90 kg down to 79 kg, alongside 120-day conditioning and recomposition programs.",
  },
  {
    question:
      "Do I need a full gym membership for online transformation coaching?",
    answer:
      "No. Whether you train on the Lakzee Fitness floor in Mettur Dam, at another local gym, or with home workouts, coaches structure programming around the equipment available to you.",
  },
];

const ONLINE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${BRAND.domain}/#website` },
      about: { "@id": `${CANONICAL_URL}#service` },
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
          name: "Online Coaching",
          item: CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${CANONICAL_URL}#service`,
      name: "Online Fitness & Fat Loss Transformation Coaching",
      description: DESCRIPTION,
      provider: { "@id": `${BRAND.domain}/#studio` },
      areaServed: { "@type": "Country", name: "India" },
      url: CANONICAL_URL,
    },
    {
      "@type": "FAQPage",
      mainEntity: ONLINE_FAQS.map((faq) => ({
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

export const Route = createFileRoute("/online-coaching")({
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
        children: JSON.stringify(ONLINE_SCHEMA),
      },
    ],
  }),
  component: OnlineCoachingPage,
});

function OnlineCoachingPage() {
  const [filter, setFilter] = useState<"all" | TransformationCategory>("all");

  const items = useMemo(() => {
    if (filter === "all") return TRANSFORMATIONS;
    return TRANSFORMATIONS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-dust text-coffee">
      <Navbar />
      <main className="px-4 pt-28 pb-20 sm:px-6 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <PageBreadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Online Coaching" }]}
          />

          <section className="rounded-3xl bg-yale p-8 text-dust md:p-14">
            <p className="micro-label text-goldenrod">
              Remote transformation blocks
            </p>
            <h1 className="mt-4 max-w-[19ch] text-4xl font-normal tracking-tight text-dust md:text-6xl">
              Online fat-loss &amp; strength coaching
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-dust/85">
              Train with Lakzee Fitness from anywhere through structured 60-day
              and 120-day coaching blocks. Programs pair progressive resistance
              workouts with realistic nutrition tracking, backed by{" "}
              <strong className="font-medium text-dust">
                50+ completed challenges
              </strong>{" "}
              and documented client weight drops from 85 kg down to 64 kg and 90
              kg down to 79 kg.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/#prebooking"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
              >
                <span>Start online coaching</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/programs"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#dbd4cc]/35 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
              >
                Compare in-studio tracks
              </Link>
            </div>
          </section>

          <section className="mt-16">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="micro-label mb-3 text-steel-accessible">
                  Verified client proof
                </p>
                <h2 className="text-3xl font-normal tracking-tight text-coffee md:text-5xl">
                  Interactive before &amp; after results
                </h2>
              </div>
              <PillToggle
                options={[
                  { value: "all", label: "All results" },
                  { value: "women", label: "Women" },
                  { value: "men", label: "Men" },
                ]}
                value={filter}
                onChange={setFilter}
                ariaLabel="Filter online transformations"
                layoutId="online-page-filter"
              />
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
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
                    <h3 className="text-xl font-medium tracking-tight text-coffee">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-coffee/75">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20 border-t border-[#7d929e]/30 pt-16">
            <h2 className="text-3xl font-normal tracking-tight text-coffee">
              In-studio training vs. online coaching
            </h2>
            <div className="mt-8 overflow-x-auto rounded-3xl border border-[#7d929e]/30 bg-surface">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#7d929e]/30 bg-yale text-dust">
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]">
                      Format criteria
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]">
                      Mettur Dam Studio Floor
                    </th>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]">
                      Online Coaching Block
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7d929e]/25 text-sm text-coffee/85">
                  <tr>
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-coffee"
                    >
                      Location
                    </th>
                    <td className="px-6 py-4">
                      Salem Main Road, Kunjandiyur, Mettur Dam
                    </td>
                    <td className="px-6 py-4">Train anywhere remotely</td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-coffee"
                    >
                      Form &amp; coaching supervision
                    </th>
                    <td className="px-6 py-4">In-person floor supervision</td>
                    <td className="px-6 py-4">
                      Weekly structured progression &amp; check-ins
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-coffee"
                    >
                      Nutrition accountability
                    </th>
                    <td className="px-6 py-4">VIP &amp; coaching plans</td>
                    <td className="px-6 py-4">
                      Included in transformation blocks
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-20">
            <FaqSection
              eyebrow="Online coaching answers"
              title="Online coaching FAQs"
              items={ONLINE_FAQS}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
