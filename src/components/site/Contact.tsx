import { useState, type FormEvent } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { BRAND } from "@/lib/site";
import { submitContactFn } from "@/lib/actions";

const inputClass =
  "min-h-13 w-full border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d75d96f8-8947-4389-9290-70be77464ce3",
          subject: "New Contact Message - Lakzee Fitness",
          from_name: data.name,
          Name: data.name,
          Phone: data.phone,
          Email: data.email || "Not provided",
          Message: data.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(result.message || "Failed to send message.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-16">
        <SectionHeading
          eyebrow="Let's keep in touch"
          title="Talk to"
          accent="Lakzee Fitness"
          body="Call, message or walk in. Our team answers every enquiry about programs, training slots and membership."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal>
            <div className="grid gap-px bg-border">
              <div className="bg-background p-6">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Phone className="size-4" aria-hidden="true" /> Phone
                </p>
                <div className="flex flex-wrap gap-4">
                  {BRAND.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone}`} className="display text-2xl text-foreground hover:text-brand">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="bg-background p-6">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Mail className="size-4" aria-hidden="true" /> Email
                </p>
                <a href={`mailto:${BRAND.email}`} className="break-all text-base text-foreground hover:text-brand">
                  {BRAND.email}
                </a>
              </div>
              <div className="bg-background p-6">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Instagram className="size-4" aria-hidden="true" /> Social media
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-base text-foreground hover:text-brand"
                >
                  {BRAND.instagram}
                </a>
              </div>
              <div className="bg-background p-6">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" /> Address
                </p>
                <address className="not-italic text-base leading-relaxed text-muted-foreground">
                  {BRAND.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="grid gap-px bg-border sm:grid-cols-3">
                <a
                  href={`tel:${BRAND.phones[0]}`}
                  className="grid min-h-14 place-items-center bg-brand text-[0.72rem] font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-brand-deep"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="size-4" aria-hidden="true" /> Call
                  </span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid min-h-14 place-items-center bg-background text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-brand"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                  </span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="grid min-h-14 place-items-center bg-background text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-brand"
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="size-4" aria-hidden="true" /> Instagram
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="border border-border bg-background p-7">
              <h3 className="text-3xl text-foreground">Send a message</h3>
              <div className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="contact-name" className="eyebrow mb-2 block">
                    Name
                  </label>
                  <input id="contact-name" name="name" required className={inputClass} placeholder="Your name" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="eyebrow mb-2 block">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      className={inputClass}
                      placeholder="90876 89926"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="eyebrow mb-2 block">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={inputClass}
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="eyebrow mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    className="w-full border border-border bg-surface p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none"
                    placeholder="Tell us about your goal"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="grid min-h-14 place-items-center bg-brand text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-brand-deep disabled:opacity-70"
                >
                  <span className="flex items-center gap-2">
                    <Send className="size-4" aria-hidden="true" /> {status === "loading" ? "Sending..." : "Send message"}
                  </span>
                </button>
                <div aria-live="polite" className="min-h-5 text-sm">
                  {status === "success" && (
                    <p className="text-brand">Thanks — your message is with the Lakzee team. We'll call you back shortly.</p>
                  )}
                  {status === "error" && (
                    <p className="text-red-500 font-medium">{errorMsg}</p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-12 border border-border">
            <iframe
              title="Lakzee Fitness location on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&output=embed`}
              loading="lazy"
              className="h-[380px] w-full grayscale"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}