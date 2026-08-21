import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { AmbientGlow } from "@/components/site/AmbientGlow";
import { MEMBERSHIPS } from "@/lib/site";
import { validatePhone, validateEmail, validateName, validateDate } from "@/lib/validation";

const fieldClass =
  "min-h-[3.25rem] w-full rounded-md border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none transition-shadow";

const labelClass = "eyebrow mb-2 block text-muted-foreground";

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

export function PreBooking() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");
  
  // Date State - prevent past dates
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);

  // Touched State
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const markTouched = (field: string) => setTouched((prev) => ({ ...prev, [field]: true }));

  // Validation
  const nameError = (touched.name || submitAttempted) ? validateName(name) : "";
  const phoneError = (touched.phone || submitAttempted) ? validatePhone(phone) : "";
  const emailError = (touched.email || submitAttempted) ? validateEmail(email) : "";
  const dateError = (touched.date || submitAttempted) ? validateDate(date) : "";
  const goalError = (touched.goal || submitAttempted) && !goal ? "Please select your fitness goal." : "";
  const planError = (touched.plan || submitAttempted) && !plan ? "Please select a membership package." : "";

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
          Goal: goal,
          Package: plan,
          "Start Date": date,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(result.message || "We couldn't complete your booking right now. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("We couldn't complete your booking right now. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="prebooking"
      className="texture-grain relative z-0 overflow-hidden border-t border-border bg-background py-24 lg:py-32"
    >
      <AmbientGlow delay={0.8} className="right-[-20%] bottom-[-20%]" />
      <div
        className="stripe-outline absolute -left-16 top-0 hidden h-full w-64 -skew-x-12 opacity-40 lg:block"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-16">
        <Reveal>
          <div>
            <p className="eyebrow mb-5">Pre-book your membership</p>
            <h2 className="text-6xl leading-[0.85] sm:text-7xl lg:text-[8rem]">
              Start.
              <br />
              Sweat.
              <br />
              <span className="text-brand">Succeed.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              Reserve your slot before you walk in. Share your goal and preferred package — our team confirms
              your start date and the best available offer.
            </p>
            
            <div className="mt-10 grid gap-4 border-l-2 border-brand pl-6">
              <p className="flex items-center gap-3 text-sm text-foreground">
                <CheckCircle2 className="size-5 text-brand" /> Quick response
              </p>
              <p className="flex items-center gap-3 text-sm text-foreground">
                <CheckCircle2 className="size-5 text-brand" /> No obligation
              </p>
              <p className="flex items-center gap-3 text-sm text-foreground">
                <CheckCircle2 className="size-5 text-brand" /> Personalized guidance
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-border bg-surface/50 p-6 shadow-xl backdrop-blur-sm sm:p-9">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid min-h-[460px] place-items-center text-center"
                aria-live="polite"
              >
                <div>
                  <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Sparkles className="size-10" />
                  </div>
                  <h3 className="mt-6 text-4xl text-foreground">✓ You're Pre-Booked!</h3>
                  <p className="mx-auto mt-4 max-w-[300px] text-base leading-relaxed text-muted-foreground">
                    Thanks, <strong>{name.split(" ")[0]}</strong>.
                  </p>
                  <p className="mx-auto mt-2 max-w-[300px] text-sm leading-relaxed text-muted-foreground">
                    Our Lakzee Fitness team will contact you shortly to help you choose the best plan and confirm your start date.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setName("");
                      setPhone("");
                      setEmail("");
                      setGoal("");
                      setPlan("");
                      setSubmitAttempted(false);
                      setTouched({});
                    }}
                    className="mt-8 rounded border border-border px-8 py-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-brand hover:text-brand"
                  >
                    Book another slot
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-6">
                <div>
                  <h3 className="text-2xl text-foreground sm:text-3xl">Start Your Fitness Journey</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tell us a little about your goals and we'll help you choose the right Lakzee Fitness plan.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="pb-name" className={labelClass}>
                      Full Name
                    </label>
                    <input
                      id="pb-name"
                      name="name"
                      type="text"
                      inputMode="text"
                      autoComplete="name"
                      className={`${fieldClass} ${nameError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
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
                  
                  <div className="sm:col-span-1">
                    <label htmlFor="pb-phone" className={labelClass}>
                      Mobile Number
                    </label>
                    <div className="relative">
                      <input
                        id="pb-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        className={`${fieldClass} pl-[3.25rem] ${phoneError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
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
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="pb-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="pb-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className={`${fieldClass} ${emailError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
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

                  <div className="sm:col-span-1">
                    <label htmlFor="pb-goal" className={labelClass}>
                      Fitness Goal
                    </label>
                    <select
                      id="pb-goal"
                      name="goal"
                      className={`${fieldClass} ${goalError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      onBlur={() => markTouched("goal")}
                      aria-invalid={!!goalError}
                    >
                      <option value="" disabled>Select your goal</option>
                      {GOALS.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    {goalError && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                        {goalError}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label className={labelClass}>
                      Preferred Membership
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {MEMBERSHIPS.map((p) => {
                        const selected = plan === p.tier;
                        return (
                          <button
                            key={p.tier}
                            type="button"
                            onClick={() => {
                              setPlan(p.tier);
                              markTouched("plan");
                            }}
                            className={`flex min-h-[3.25rem] items-center justify-between rounded-md border px-4 text-sm transition-all ${
                              selected
                                ? "border-brand bg-brand/5 text-brand ring-1 ring-brand"
                                : "border-border bg-background text-foreground hover:border-muted-foreground"
                            }`}
                          >
                            <span>{p.tier}</span>
                            {selected && <CheckCircle2 className="size-4" />}
                          </button>
                        );
                      })}
                    </div>
                    {planError && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                        {planError}
                      </motion.p>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="pb-date" className={labelClass}>
                      Preferred Start Date
                    </label>
                    <input
                      id="pb-date"
                      name="date"
                      type="date"
                      min={today}
                      className={`${fieldClass} ${dateError ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      onBlur={() => markTouched("date")}
                      aria-invalid={!!dateError}
                    />
                    {dateError && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-red-500" aria-live="polite">
                        {dateError}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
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
                        <Loader2 className="size-4 animate-spin" /> Processing...
                      </span>
                    ) : (
                      "Get the best offers"
                    )}
                  </button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    Submit your details → Our team contacts you → Choose your plan → Start training
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}