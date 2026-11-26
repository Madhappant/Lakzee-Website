import { useState, type FormEvent } from "react";
import {
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND } from "@/lib/site";
import {
  validatePhone,
  validateEmail,
  validateName,
  validateMessage,
} from "@/lib/validation";
import {
  LuxuryReveal,
  SectionHeader,
} from "@/components/site/LuxuryPrimitives";

const inputClass =
  "h-12 w-full rounded-2xl border border-[#7d929e]/40 bg-[#dbd4cc]/55 px-4 text-sm leading-normal text-coffee placeholder:text-steel-accessible focus:border-yale focus:ring-2 focus:ring-yale/20 focus:outline-none transition-colors";
const labelClass = "mb-2 block text-sm font-medium text-coffee";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [touched, setTouched] = useState<{
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    message?: boolean;
  }>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const markTouched = (field: "name" | "phone" | "email" | "message") =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const nameError = touched.name || submitAttempted ? validateName(name) : "";
  const phoneError =
    touched.phone || submitAttempted ? validatePhone(phone) : "";
  const emailError =
    touched.email || submitAttempted ? validateEmail(email) : "";
  const messageError =
    touched.message || submitAttempted ? validateMessage(message) : "";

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
        setErrorMsg(
          result.message ||
            `Message could not be sent right now. Retry or call ${BRAND.phones[0]}.`,
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        `Network request failed. Check your connection and retry, or message us on WhatsApp.`,
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeader
          eyebrow="Studio desk"
          title="Visit or message the studio"
          description="Call, message on WhatsApp, or walk into the Kunjandiyur floor for training slots, online coaching, and membership rates."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <LuxuryReveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-coffee p-8 text-dust md:p-10">
              <div className="divide-y divide-[#7d929e]/30">
                <div className="pb-6">
                  <p className="micro-label flex items-center gap-2 text-goldenrod">
                    <Phone
                      className="size-3.5 stroke-[1.75]"
                      aria-hidden="true"
                    />{" "}
                    Phone
                  </p>
                  <div className="mt-3 flex flex-wrap gap-5">
                    {BRAND.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        className="display tabular-metrics text-2xl font-medium tracking-tight text-dust transition-colors hover:text-goldenrod sm:text-3xl"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="py-6">
                  <p className="micro-label flex items-center gap-2 text-goldenrod">
                    <Mail
                      className="size-3.5 stroke-[1.75]"
                      aria-hidden="true"
                    />{" "}
                    Email
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-2.5 inline-block break-all text-base text-dust transition-colors hover:text-goldenrod"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div className="py-6">
                  <p className="micro-label flex items-center gap-2 text-goldenrod">
                    <Instagram
                      className="size-3.5 stroke-[1.75]"
                      aria-hidden="true"
                    />{" "}
                    Instagram
                  </p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-block text-base text-dust transition-colors hover:text-goldenrod"
                  >
                    {BRAND.instagram}
                  </a>
                </div>

                <div className="pt-6">
                  <p className="micro-label flex items-center gap-2 text-goldenrod">
                    <MapPin
                      className="size-3.5 stroke-[1.75]"
                      aria-hidden="true"
                    />{" "}
                    Studio address
                  </p>
                  <address className="mt-2.5 not-italic text-base leading-relaxed text-dust/80">
                    {BRAND.address.join(", ")}
                  </address>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(BRAND.mapsQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="micro-label link-underline mt-3 inline-block text-goldenrod transition-colors hover:text-dust"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-2.5 border-t border-[#7d929e]/30 pt-6 sm:grid-cols-3">
                <a
                  href={`tel:${BRAND.phones[0]}`}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-goldenrod text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-brand-deep"
                >
                  <Phone className="size-3.5 stroke-[2]" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#dbd4cc]/30 text-xs font-semibold uppercase tracking-[0.12em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
                >
                  <MessageCircle
                    className="size-3.5 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#dbd4cc]/30 text-xs font-semibold uppercase tracking-[0.12em] text-dust transition-colors hover:border-goldenrod hover:text-goldenrod"
                >
                  <Instagram
                    className="size-3.5 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </LuxuryReveal>

          <LuxuryReveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-[28px] border border-[#7d929e]/25 bg-surface p-7 sm:p-10">
              {status === "success" ? (
                <div
                  className="flex min-h-[380px] flex-col items-start justify-center"
                  aria-live="polite"
                >
                  <span className="grid size-14 place-items-center rounded-full bg-yale text-goldenrod">
                    <Send className="size-6 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-4xl font-normal tracking-tight text-coffee">
                    Message sent
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-coffee/80">
                    Thank you,{" "}
                    <strong className="text-coffee">
                      {name.trim().split(" ")[0]}
                    </strong>
                    . We have received your note and our coaching desk will
                    reply shortly.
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
                    className="mt-8 min-h-11 rounded-full border border-yale px-6 text-xs font-semibold uppercase tracking-[0.14em] text-yale transition-colors hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-5">
                  <div>
                    <h3 className="text-3xl font-normal tracking-tight text-coffee sm:text-4xl">
                      Send a message
                    </h3>
                    <p className="mt-2 text-sm text-coffee/75">
                      Ask about coaching timings, trial visits, or online
                      transformation plans.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      inputMode="text"
                      autoComplete="name"
                      className={`${inputClass} ${nameError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={() => markTouched("name")}
                      aria-invalid={!!nameError}
                    />
                    {nameError ? (
                      <p
                        className="mt-1.5 text-xs font-medium text-red-700"
                        aria-live="polite"
                      >
                        {nameError}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>
                        Mobile number
                      </label>
                      <div className="relative">
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          className={`${inputClass} tabular-metrics pl-12 ${phoneError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                          placeholder="98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          onBlur={() => markTouched("phone")}
                          aria-invalid={!!phoneError}
                        />
                        <span className="tabular-metrics pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-steel-accessible">
                          +91
                        </span>
                      </div>
                      {phoneError ? (
                        <p
                          className="mt-1.5 text-xs font-medium text-red-700"
                          aria-live="polite"
                        >
                          {phoneError}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        className={`${inputClass} ${emailError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => markTouched("email")}
                        aria-invalid={!!emailError}
                      />
                      {emailError ? (
                        <p
                          className="mt-1.5 text-xs font-medium text-red-700"
                          aria-live="polite"
                        >
                          {emailError}
                        </p>
                      ) : null}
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
                      className={`min-h-32 w-full resize-y rounded-2xl border border-[#7d929e]/40 bg-[#dbd4cc]/55 p-4 text-sm text-coffee placeholder:text-steel-accessible focus:border-yale focus:ring-2 focus:ring-yale/20 focus:outline-none transition-colors ${messageError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                      placeholder="Tell us how we can help you..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onBlur={() => markTouched("message")}
                      aria-invalid={!!messageError}
                    />
                    {messageError ? (
                      <p
                        className="mt-1.5 text-xs font-medium text-red-700"
                        aria-live="polite"
                      >
                        {messageError}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-2">
                    {status === "error" ? (
                      <div
                        role="alert"
                        className="mb-4 rounded-2xl border border-red-700/40 bg-red-700/10 p-3.5 text-sm font-medium text-red-800"
                      >
                        {errorMsg}
                      </div>
                    ) : null}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="grid min-h-12 w-full place-items-center rounded-full bg-goldenrod text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors duration-200 hover:bg-brand-deep disabled:opacity-70"
                    >
                      {status === "loading" ? (
                        <span className="flex items-center gap-2">
                          <Loader2
                            className="size-4 animate-spin"
                            aria-hidden="true"
                          />{" "}
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send
                            className="size-3.5 stroke-[2]"
                            aria-hidden="true"
                          />{" "}
                          Send message
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </LuxuryReveal>
        </div>

        <LuxuryReveal className="mt-10 overflow-hidden rounded-3xl border border-[#7d929e]/30 bg-surface">
          <iframe
            title="Lakzee Fitness location on Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&output=embed`}
            loading="lazy"
            className="h-[340px] w-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </LuxuryReveal>
      </div>
    </section>
  );
}
