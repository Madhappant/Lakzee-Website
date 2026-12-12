import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { PageBreadcrumbs } from "@/components/site/SeoPageBlocks";
import { BRAND } from "@/lib/site";

const TITLE = "Privacy Policy | Lakzee Fitness Studio";
const DESCRIPTION =
  "How Lakzee Fitness Studio in Mettur Dam handles contact inquiries and studio pre-booking form details.";
const CANONICAL_URL = `${BRAND.domain}/privacy-policy`;

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: CANONICAL_URL },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-dust text-coffee">
      <Navbar />
      <main className="px-4 pt-28 pb-20 sm:px-6 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-4xl">
          <PageBreadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}
          />
          <article className="rounded-3xl border border-[#7d929e]/25 bg-surface p-8 md:p-12">
            <p className="micro-label text-steel-accessible">
              Studio privacy notice
            </p>
            <h1 className="mt-3 text-4xl font-normal tracking-tight text-coffee">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-coffee/80">
              {BRAND.name} Studio respects your privacy. This policy explains
              what details are collected when you submit a pre-booking request
              or contact message on {BRAND.domain}.
            </p>
            <div className="mt-8 space-y-6 border-t border-[#7d929e]/25 pt-8 text-sm leading-relaxed text-coffee/85">
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  1. Information You Submit
                </h2>
                <p className="mt-2">
                  Our slot pre-booking and contact forms collect only the
                  details you choose to enter: full name, phone number, email
                  address, preferred membership plan or fitness goal, and
                  inquiry message.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  2. How Submissions Are Used
                </h2>
                <p className="mt-2">
                  Submitted inquiries are delivered via Web3Forms directly to
                  our coaching desk strictly so a trainer or studio coordinator
                  can respond with training schedules, trial visits, online
                  coaching details, or membership rates.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  3. Contact &amp; Data Requests
                </h2>
                <p className="mt-2">
                  To update or remove an inquiry you previously submitted, email{" "}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-medium text-yale underline"
                  >
                    {BRAND.email}
                  </a>{" "}
                  or call {BRAND.phones.join(" / ")}.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
