import { Link } from "@tanstack/react-router";
import { Check, ChevronRight, Minus } from "lucide-react";
import { MEMBERSHIPS } from "@/lib/site";

export function PageBreadcrumbs({
  items,
  light = false,
}: {
  items: { label: string; to?: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] ${
          light ? "text-steel" : "text-steel-accessible"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <ChevronRight
                  className="size-3.5 shrink-0"
                  aria-hidden="true"
                />
              ) : null}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    light ? "hover:text-goldenrod" : "hover:text-coffee"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast
                      ? light
                        ? "font-semibold text-goldenrod"
                        : "font-semibold text-coffee"
                      : undefined
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const MEMBERSHIP_MATRIX: {
  feature: string;
  basic: boolean | string;
  premium: boolean | string;
  vip: boolean | string;
}[] = [
  {
    feature: "Open gym floor & free weights",
    basic: true,
    premium: true,
    vip: true,
  },
  {
    feature: "Commercial cardio line",
    basic: true,
    premium: true,
    vip: true,
  },
  { feature: "Locker access", basic: true, premium: true, vip: true },
  {
    feature: "Group classes (Spin, HIIT, Yoga, Zumba)",
    basic: false,
    premium: true,
    vip: true,
  },
  {
    feature: "Structured training plan",
    basic: false,
    premium: true,
    vip: true,
  },
  {
    feature: "Monthly progress review",
    basic: false,
    premium: true,
    vip: true,
  },
  {
    feature: "1-on-1 personal training & diet guidance",
    basic: false,
    premium: false,
    vip: true,
  },
  {
    feature: "Priority training slots",
    basic: false,
    premium: false,
    vip: true,
  },
  {
    feature: "Fee confirmation",
    basic: "Visit / Call",
    premium: "Visit / Call",
    vip: "Visit / Call",
  },
];

function MatrixCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-xs font-medium text-coffee/80">{value}</span>;
  }
  if (value) {
    return (
      <span
        className="inline-grid size-6 place-items-center rounded-full bg-yale text-goldenrod"
        aria-label="Included"
      >
        <Check className="size-3.5 stroke-[2.25]" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className="inline-flex text-steel-accessible"
      aria-label="Not included"
    >
      <Minus className="size-4" aria-hidden="true" />
    </span>
  );
}

export function MembershipComparisonTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#7d929e]/30 bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">
            Comparison of Basic, Premium, and VIP membership plans at Lakzee
            Fitness Studio
          </caption>
          <thead>
            <tr className="border-b border-[#7d929e]/30 bg-yale text-dust">
              <th
                scope="col"
                className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Feature
              </th>
              {MEMBERSHIPS.map((plan) => (
                <th
                  key={plan.tier}
                  scope="col"
                  className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>{plan.tier}</span>
                  {plan.featured ? (
                    <span className="ml-2 rounded-full bg-goldenrod px-2.5 py-0.5 text-[0.62rem] font-bold text-yale">
                      Popular
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#7d929e]/25">
            {MEMBERSHIP_MATRIX.map((row) => (
              <tr key={row.feature} className="hover:bg-[#dbd4cc]/35">
                <th
                  scope="row"
                  className="px-6 py-4 text-sm font-medium text-coffee"
                >
                  {row.feature}
                </th>
                <td className="px-6 py-4">
                  <MatrixCell value={row.basic} />
                </td>
                <td className="px-6 py-4">
                  <MatrixCell value={row.premium} />
                </td>
                <td className="px-6 py-4">
                  <MatrixCell value={row.vip} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FaqSection({
  eyebrow = "Common questions",
  title = "Frequently asked questions",
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: { question: string; answer: string }[];
}) {
  return (
    <section className="border-t border-[#7d929e]/30 pt-16 lg:pt-20">
      <div className="max-w-2xl">
        <p className="micro-label mb-3 text-steel-accessible">{eyebrow}</p>
        <h2 className="text-3xl font-normal tracking-tight text-coffee md:text-5xl">
          {title}
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {items.map((faq) => (
          <article
            key={faq.question}
            className="rounded-3xl border border-[#7d929e]/25 bg-surface p-7"
          >
            <h3 className="text-xl font-medium tracking-tight text-coffee">
              {faq.question}
            </h3>
            <div className="my-3.5 h-px bg-[#7d929e]/25" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-coffee/85">
              {faq.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
