import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send, Loader2 } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { BRAND } from "@/lib/site";
import { validatePhone, validateEmail, validateName, validateMessage } from "@/lib/validation";

const inputClass =
  "min-h-[3.25rem] w-full rounded-md border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none transition-shadow";
const labelClass = "eyebrow mb-2 block text-muted-foreground";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const markTouched = (field: string) => setTouched((prev) => ({ ...prev, [field]: true }));

  const nameError = (touched.name || submitAttempted) ? validateName(name) : "";
  const phoneError = (touched.phone || submitAttempted) ? validatePhone(phone) : "";
  const emailError = (touched.email || submitAttempted) ? validateEmail(email) : "";
  const messageError = (touched.message || submitAttempted) ? validateMessage(message) : "";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    setSubmitAttempted(true);

    const nErr = validateName(name);
    const pErr = validatePhone(phone);
    const eErr = validateEmail(email);
    const mErr = validateMessage(message);
    
    if (nErr || pErr || eErr || mErr) return;

    setStatus("loading");
    setErrorMsg("");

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
          from_name: name,
          Name: name,
          Phone: phone,
          Email: email,
          Message: message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(result.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("We couldn't send your message right now. Please check your connection and try again.");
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
            <div className="rounded-xl border border-border bg-surface/50 p-6 shadow-xl backdrop-blur-sm sm:p-9">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid min-h-[360px] place-items-center text-center"
                  aria-live="polite"
                >
                  <div>
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Send className="size-7" />
                    </div>
                    <h3 className="mt-6 text-2xl text-foreground sm:text-3xl">Message Sent!</h3>
                    <p className="mx-auto mt-4 max-w-[280px] text-sm leading-relaxed text-muted-foreground">
                      Thanks, <strong>{name.split(" ")[0]}</strong>. We've received your message and will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setName("");
                        setPhone("");
                        setEmail("");
                        setMessage("");
                        setSubmitAttempted(false);
                        setTouched({});
                      }}
                      className="mt-8 rounded border border-border px-6 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      Send another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-6">
                  <div>
                    <h3 className="text-2xl text-foreground sm:text-3xl">Send Us a Message</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Have a question? We're here to help.
                    </p>
                  </div>

                  <div className="grid gap-5">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        inputMode="text"
                        autoComplete="name"
                        className={`${inputClass} ${nameError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                        placeholder="John Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={() => markTouched("name")}
                        aria-invalid={!!nameError}
                      />
                      {nameError && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                          {nameError}
                        </motion.p>
                      )}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <label htmlFor="contact-phone" className={labelClass}>
                          Mobile Number
                        </label>
                        <div className="relative">
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            className={`${inputClass} pl-[3.25rem] ${phoneError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                            placeholder="98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            onBlur={() => markTouched("phone")}
                            aria-invalid={!!phoneError}
                          />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                            +91
                          </span>
                        </div>
                        {phoneError && (
                          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                            {phoneError}
                          </motion.p>
                        )}
                      </div>
                      <div className="sm:col-span-1">
                        <label htmlFor="contact-email" className={labelClass}>
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          className={`${inputClass} ${emailError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onBlur={() => markTouched("email")}
                          aria-invalid={!!emailError}
                        />
                        {emailError && (
                          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                            {emailError}
                          </motion.p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        className={`min-h-[8rem] w-full resize-y rounded-md border border-border bg-surface p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none transition-shadow ${messageError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                        placeholder="Tell us how we can help you..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onBlur={() => markTouched("message")}
                        aria-invalid={!!messageError}
                      />
                      {messageError && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                          {messageError}
                        </motion.p>
                      )}
                    </div>
                    <div className="mt-2">
                      {status === "error" && (
                        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mb-4 rounded-md border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-500">
                          {errorMsg}
                        </motion.div>
                      )}
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="grid min-h-[3.5rem] w-full place-items-center rounded-md bg-brand text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-all hover:bg-brand-deep disabled:opacity-70 disabled:hover:bg-brand"
                      >
                        {status === "loading" ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="size-4 animate-spin" /> Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="size-4" aria-hidden="true" /> Send Message
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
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