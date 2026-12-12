import { Link, useLocation } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { media } from "@/lib/media";
import { BRAND, NAV_LINKS } from "@/lib/site";

export function Footer() {
  const { pathname } = useLocation();
  const resolveAnchor = (hash: string) =>
    pathname === "/" ? hash : `/${hash}`;

  return (
    <footer className="overflow-hidden border-t border-[#7d929e]/30 bg-yale pt-20 pb-10 text-dust lg:pt-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <img
              src={media["logo"]}
              alt=""
              loading="lazy"
              width={56}
              height={56}
              className="size-11 shrink-0 rounded-full bg-[#dbd4cc]/10 object-contain p-0.5"
            />
            <span className="display truncate text-2xl font-medium tracking-tight text-dust sm:text-3xl">
              {BRAND.name}
            </span>
          </div>
          <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-dust/75">
            {BRAND.tagline}. Personalized strength training, conditioning, and
            transformation coaching in Mettur Dam.
          </p>
        </div>

        <nav className="lg:col-span-3" aria-label="Footer navigation">
          <h2 className="micro-label text-goldenrod">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={resolveAnchor(link.href)}
                  className="text-sm text-dust/80 transition-colors hover:text-goldenrod"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="micro-label text-goldenrod">Studio desk</h2>
          <ul className="mt-5 grid gap-3.5 text-sm text-dust/80">
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-goldenrod stroke-[1.75]"
                aria-hidden="true"
              />
              <span>{BRAND.address.join(", ")}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone
                className="size-4 shrink-0 text-goldenrod stroke-[1.75]"
                aria-hidden="true"
              />
              <span className="tabular-metrics flex flex-wrap gap-x-4">
                {BRAND.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className="transition-colors hover:text-goldenrod"
                  >
                    {num}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail
                className="size-4 shrink-0 text-goldenrod stroke-[1.75]"
                aria-hidden="true"
              />
              <a
                href={`mailto:${BRAND.email}`}
                className="break-all transition-colors hover:text-goldenrod"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram
                className="size-4 shrink-0 text-goldenrod stroke-[1.75]"
                aria-hidden="true"
              />
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-goldenrod"
              >
                {BRAND.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className="mx-auto mt-16 max-w-[1440px] px-5 lg:mt-20 lg:px-10"
        aria-hidden="true"
      >
        <p className="display pointer-events-none select-none truncate text-[clamp(3.25rem,11vw,9rem)] leading-[0.9] font-normal tracking-tight text-dust/[0.08]">
          {BRAND.name}
        </p>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1440px] flex-col gap-4 border-t border-[#7d929e]/30 px-5 pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            to="/programs"
            className="transition-colors hover:text-goldenrod"
          >
            Programs Hub
          </Link>
          <Link
            to="/online-coaching"
            className="transition-colors hover:text-goldenrod"
          >
            Online Coaching
          </Link>
          <Link
            to="/privacy-policy"
            className="transition-colors hover:text-goldenrod"
          >
            Privacy Policy
          </Link>
          <Link to="/terms" className="transition-colors hover:text-goldenrod">
            Terms
          </Link>
          <a
            href="/llms.txt"
            className="transition-colors hover:text-goldenrod"
          >
            llms.txt
          </a>
        </div>
        <p className="micro-label text-steel">{BRAND.tagline}</p>
      </div>
    </footer>
  );
}
