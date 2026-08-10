import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { media } from "@/lib/media";
import { BRAND, NAV_LINKS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-16">
        <div>
          <div className="flex min-w-0 items-center gap-3">
            <img src={media["logo"]} alt="" loading="lazy" width={80} height={80} className="size-16 shrink-0 object-contain sm:size-20" />
            <span className="display truncate text-2xl tracking-[0.18em]">
              Lakzee <span className="text-brand">Fitness</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            {BRAND.tagline} — personalized training, a supportive community and cutting-edge workouts in
            Mettur Dam.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xl text-foreground">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>  
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xl text-foreground">Reach us</h2>
          <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{BRAND.address.join(", ")}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={`tel:${BRAND.phones[0]}`} className="hover:text-brand">
                {BRAND.phones.join(" · ")}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`} className="break-all hover:text-brand">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-brand">
                {BRAND.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-2 border-t border-border px-5 pt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-16">
        <p>© {new Date().getFullYear()} Lakzee Fitness</p>
        <p>Fitness friend forever</p>
      </div>
    </footer>
  );
}