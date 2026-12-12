import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { PageBreadcrumbs } from "@/components/site/SeoPageBlocks";
import { BRAND } from "@/lib/site";

const TITLE = "Terms & Conditions | Lakzee Fitness Studio";
const DESCRIPTION =
  "Website inquiry, studio booking, and general training information terms for Lakzee Fitness Studio, Mettur Dam.";
const CANONICAL_URL = `${BRAND.domain}/terms`;

export const Route = createFileRoute("/terms")({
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-dust text-coffee">
      <Navbar />
      <main className="px-4 pt-28 pb-20 sm:px-6 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-4xl">
          <PageBreadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Terms & Conditions" },
            ]}
          />
          <article className="rounded-3xl border border-[#7d929e]/25 bg-surface p-8 md:p-12">
            <p className="micro-label text-steel-accessible">
              Website &amp; studio terms
            </p>
            <h1 className="mt-3 text-4xl font-normal tracking-tight text-coffee">
              Terms &amp; Conditions
            </h1>
            <div className="mt-8 space-y-6 border-t border-[#7d929e]/25 pt-8 text-sm leading-relaxed text-coffee/85">
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  1. Slot Pre-Booking &amp; Studio Rates
                </h2>
                <p className="mt-2">
                  Submitting a pre-booking request does not obligate payment
                  online. Membership options (Basic, Premium, VIP) and current
                  studio rates are confirmed directly during your callback or
                  studio visit at {BRAND.address.join(", ")}.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  2. Training &amp; Transformation Guidance
                </h2>
                <p className="mt-2">
                  Individual fitness and fat-loss timelines vary based on
                  consistency, nutrition adherence, starting baseline, and
                  health background. Consult your physician prior to intense
                  training if you are recovering from injury or managing medical
                  conditions.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-medium text-coffee">
                  3. Studio Desk Contact
                </h2>
                <p className="mt-2">
                  Questions regarding memberships or coaching terms may be
                  directed to {BRAND.email} or by phone at{" "}
                  {BRAND.phones.join(" / ")}.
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
