import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, Loader2, Phone } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BRAND, MEMBERSHIPS } from "@/lib/site";
import {
  validatePhone,
  validateEmail,
  validateName,
  validateDate,
} from "@/lib/validation";
import { LuxuryReveal } from "@/components/site/LuxuryPrimitives";

const fieldClass =
  "h-12 w-full rounded-2xl border border-[#7d929e]/40 bg-[#dbd4cc]/55 px-4 text-sm leading-normal text-coffee placeholder:text-steel-accessible focus:border-yale focus:ring-2 focus:ring-yale/20 focus:outline-none transition-colors";

const labelClass = "mb-2 block text-sm font-medium text-coffee";

const GOALS = [
  "Weight Loss",
  "Muscle Gain",
  "Strength & Conditioning",
  "Bodybuilding",
  "Body Recomposition",
  "General Fitness",
  "Beginner Fitness",
  "Other",
];

function getLocalToday(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function PreBooking({
  selectedPlan = "",
  selectedGoal = "",
  onPlanChange,
}: {
  selectedPlan?: string;
  selectedGoal?: string;
  onPlanChange?: (plan: string) => void;
}) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState(selectedGoal);
  const [customGoal, setCustomGoal] = useState("");
  const [plan, setPlan] = useState(selectedPlan);

  const today = getLocalToday();
  const [date, setDate] = useState(today);

  const [touched, setTouched] = useState<{
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    date?: boolean;
    goal?: boolean;
    plan?: boolean;
  }>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (selectedPlan) setPlan(selectedPlan);
  }, [selectedPlan]);

  useEffect(() => {
    if (selectedGoal) setGoal(selectedGoal);
  }, [selectedGoal]);

  const markTouched = (
    field: "name" | "phone" | "email" | "date" | "goal" | "plan",
  ) => setTouched((prev) => ({ ...prev, [field]: true }));

  const nameError = touched.name || submitAttempted ? validateName(name) : "";
  const phoneError =
    touched.phone || submitAttempted ? validatePhone(phone) : "";
  const emailError =
    touched.email || submitAttempted ? validateEmail(email) : "";
  const dateError = touched.date || submitAttempted ? validateDate(date) : "";
  const goalError =
    (touched.goal || submitAttempted) && !goal
      ? "Please select your fitness goal."
      : "";
  const planError =
    (touched.plan || submitAttempted) && !plan
      ? "Please select a membership package."
      : "";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    setSubmitAttempted(true);

    const nErr = validateName(name);
    const pErr = validatePhone(phone);
    const eErr = validateEmail(email);
    const dErr = validateDate(date);

    if (nErr || pErr || eErr || dErr || !goal || !plan) return;

    setStatus("loading");
    setErrorMsg("");

    const submittedGoal =
      goal === "Other" && customGoal.trim()
        ? `Other: ${customGoal.trim()}`
        : goal;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d75d96f8-8947-4389-9290-70be77464ce3",
          subject: "New Pre-booking - Lakzee Fitness",
          from_name: name,
          Name: name,
          Phone: phone,
          Email: email,
          Goal: submittedGoal,
          Package: plan,
          "Start Date": date,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(
          result.message ||
            `Booking could not go through. Retry in a moment or call ${BRAND.phones[0]}.`,
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        `Network request failed. Check your connection and retry, or call ${BRAND.phones[0]}.`,
      );
    }
  };

  return (
    <section
      id="prebooking"
      className="border-t border-[#7d929e]/30 bg-dust py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-8 px-5 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <LuxuryReveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-yale p-8 text-dust md:p-10">
            <div>
              <p className="micro-label mb-3 text-goldenrod">{BRAND.tagline}</p>
              <h2 className="max-w-[14ch] text-4xl font-normal tracking-tight text-dust md:text-5xl">
                Reserve your studio slot
              </h2>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-dust/80">
                Share your goal, preferred package, and start date. Our studio
                team confirms your slot and walks you through the current
                membership offer before you pay anything.
              </p>

              <ul className="mt-9 grid gap-4 border-t border-[#7d929e]/30 pt-7">
                <li className="flex items-center gap-3 text-sm text-dust">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-goldenrod text-yale">
                    <Check
                      className="size-3 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>Callback confirmation within studio hours</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-dust">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-goldenrod text-yale">
                    <Check
                      className="size-3 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>No advance payment required online</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-dust">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-goldenrod text-yale">
                    <Check
                      className="size-3 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>Program advice tailored to your starting point</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 border-t border-[#7d929e]/30 pt-6">
              <p className="text-xs font-medium text-steel">
                Prefer speaking directly with a coach?
              </p>
              <a
                href={`tel:${BRAND.phones[0]}`}
                className="tabular-metrics mt-2 inline-flex items-center gap-2.5 text-lg font-semibold text-goldenrod transition-colors hover:text-dust"
              >
                <Phone className="size-4 stroke-[2]" aria-hidden="true" />
                <span>Call {BRAND.phones[0]}</span>
              </a>
            </div>
          </div>
        </LuxuryReveal>

        <LuxuryReveal delay={0.08} className="lg:col-span-7">
          <div className="h-full rounded-[28px] border border-[#7d929e]/25 bg-surface p-7 sm:p-10">
            {status === "success" ? (
              <div
                className="flex min-h-[460px] flex-col items-start justify-center"
                aria-live="polite"
              >
                <span className="grid size-14 place-items-center rounded-full bg-yale text-goldenrod">
                  <CheckCircle2
                    className="size-7 stroke-[1.75]"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-6 text-4xl font-normal tracking-tight text-coffee">
                  Slot reserved
                </h3>
                <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-coffee/80">
                  Thank you,{" "}
                  <strong className="text-coffee">
                    {name.trim().split(" ")[0]}
                  </strong>
                  . Our Lakzee Fitness desk has your{" "}
                  <strong className="text-coffee">{plan}</strong> request for{" "}
                  <span className="tabular-metrics">{date}</span> and will reach
                  out on <span className="tabular-metrics">{phone}</span>{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setName("");
                    setPhone("");
                    setEmail("");
                    setGoal("");
                    setCustomGoal("");
                    setPlan("");
                    onPlanChange?.("");
                    setSubmitAttempted(false);
                    setTouched({});
                  }}
                  className="mt-8 min-h-11 rounded-full border border-yale px-6 text-xs font-semibold uppercase tracking-[0.14em] text-yale transition-colors hover:border-goldenrod hover:bg-goldenrod hover:text-yale"
                >
                  Reserve another slot
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-6">
                <div>
                  <h3 className="text-3xl font-normal tracking-tight text-coffee sm:text-4xl">
                    Booking details
                  </h3>
                  <p className="mt-2 text-sm text-coffee/75">
                    Complete your details to lock in a visit and current
                    membership offer.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pb-name" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="pb-name"
                      name="name"
                      type="text"
                      inputMode="text"
                      autoComplete="name"
                      className={`${fieldClass} ${nameError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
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

                  <div>
                    <label htmlFor="pb-phone" className={labelClass}>
                      Mobile number
                    </label>
                    <div className="relative">
                      <input
                        id="pb-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        className={`${fieldClass} tabular-metrics pl-12 ${phoneError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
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
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pb-email" className={labelClass}>
                      Email address
                    </label>
                    <input
                      id="pb-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className={`${fieldClass} ${emailError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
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

                  <div>
                    <label htmlFor="pb-goal" className={labelClass}>
                      Fitness goal
                    </label>
                    <Select
                      value={goal}
                      onValueChange={(value) => {
                        setGoal(value);
                        markTouched("goal");
                      }}
                      onOpenChange={(isOpen) => {
                        if (!isOpen && !goal) markTouched("goal");
                      }}
                    >
                      <SelectTrigger
                        id="pb-goal"
                        aria-invalid={!!goalError}
                        className={`${fieldClass} py-0 focus:ring-2 focus:ring-yale/20 data-[placeholder]:text-steel-accessible ${goalError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                      >
                        <SelectValue placeholder="Select your goal" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-[#7d929e]/30 bg-surface text-coffee">
                        {GOALS.map((g) => (
                          <SelectItem
                            key={g}
                            value={g}
                            className="cursor-pointer rounded-xl py-2.5 focus:bg-yale focus:text-dust"
                          >
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {goalError ? (
                      <p
                        className="mt-1.5 text-xs font-medium text-red-700"
                        aria-live="polite"
                      >
                        {goalError}
                      </p>
                    ) : null}
                  </div>
                </div>

                {goal === "Other" ? (
                  <div>
                    <label htmlFor="pb-custom-goal" className={labelClass}>
                      Tell us your goal
                    </label>
                    <input
                      id="pb-custom-goal"
                      name="customGoal"
                      type="text"
                      className={fieldClass}
                      placeholder="Describe what you want to train for"
                      value={customGoal}
                      onChange={(e) => setCustomGoal(e.target.value)}
                    />
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className={labelClass}>Preferred membership</span>
                    <div className="grid grid-cols-3 gap-2">
                      {MEMBERSHIPS.map((p) => {
                        const selected = plan === p.tier;
                        return (
                          <button
                            key={p.tier}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setPlan(p.tier);
                              onPlanChange?.(p.tier);
                              markTouched("plan");
                            }}
                            className={`flex h-12 items-center justify-center rounded-full border px-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                              selected
                                ? "border-yale bg-yale text-dust"
                                : "border-[#7d929e]/40 bg-[#dbd4cc]/55 text-coffee hover:border-yale"
                            }`}
                          >
                            <span>{p.tier}</span>
                          </button>
                        );
                      })}
                    </div>
                    {planError ? (
                      <p
                        className="mt-1.5 text-xs font-medium text-red-700"
                        aria-live="polite"
                      >
                        {planError}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="pb-date" className={labelClass}>
                      Preferred start date
                    </label>
                    <input
                      id="pb-date"
                      name="date"
                      type="date"
                      min={today}
                      className={`${fieldClass} tabular-metrics ${dateError ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      onBlur={() => markTouched("date")}
                      aria-invalid={!!dateError}
                    />
                    {dateError ? (
                      <p
                        className="mt-1.5 text-xs font-medium text-red-700"
                        aria-live="polite"
                      >
                        {dateError}
                      </p>
                    ) : null}
                  </div>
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
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-goldenrod text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors duration-200 hover:bg-brand-deep disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />{" "}
                        Reserving slot...
                      </span>
                    ) : (
                      <>
                        <span>Reserve a slot</span>
                        <ArrowRight
                          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-xs text-coffee/75">
                    We confirm your chosen start date and current studio offer
                    by phone after submission.
                  </p>
                </div>
              </form>
            )}
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
