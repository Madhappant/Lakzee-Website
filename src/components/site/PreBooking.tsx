import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { AmbientGlow } from "@/components/site/AmbientGlow";
import { MEMBERSHIPS } from "@/lib/site";
import { submitPrebookingFn } from "@/lib/actions";

const fieldClass =
  "min-h-13 w-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none";

export function PreBooking() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const reduce = useReducedMotion();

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
      goal: formData.get("goal") as string,
      plan: formData.get("plan") as string,
      date: formData.get("date") as string,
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
          subject: "New Pre-booking - Lakzee Fitness",
          from_name: data.name,
          Name: data.name,
          Phone: data.phone,
          Email: data.email || "Not provided",
          Goal: data.goal,
          Package: data.plan,
          "Start Date": data.date,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(result.message || "Failed to submit.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Unable to submit right now. Please call or WhatsApp Lakzee Fitness directly.");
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
            <p className="mt-8 inline-block bg-brand px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground">
              Get the best offers
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border border-border bg-surface p-7 lg:p-9">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid min-h-[420px] place-items-center text-center"
                aria-live="polite"
              >
                <div>
                  <CheckCircle2 className="mx-auto size-14 text-brand" aria-hidden="true" />
                  <h3 className="mt-6 text-4xl text-foreground">You&apos;re pre-booked</h3>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Thank you. The Lakzee Fitness team will call you shortly to confirm your slot and share
                    the best current offer.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 border border-border px-6 py-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-foreground hover:border-brand hover:text-brand"
                  >
                    Book another slot
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4">
                <h3 className="text-3xl text-foreground">Pre-booking form</h3>
                <div>
                  <label htmlFor="pb-name" className="eyebrow mb-2 block">
                    Name
                  </label>
                  <input id="pb-name" name="name" required className={fieldClass} placeholder="Your full name" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pb-phone" className="eyebrow mb-2 block">
                      Phone
                    </label>
                    <input id="pb-phone" name="phone" type="tel" required className={fieldClass} placeholder="Mobile number" />
                  </div>
                  <div>
                    <label htmlFor="pb-email" className="eyebrow mb-2 block">
                      Email
                    </label>
                    <input id="pb-email" name="email" type="email" className={fieldClass} placeholder="you@email.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="pb-goal" className="eyebrow mb-2 block">
                    Fitness goal
                  </label>
                  <select id="pb-goal" name="goal" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select your goal
                    </option>
                    <option>Weight loss</option>
                    <option>Muscle gain</option>
                    <option>Strength &amp; conditioning</option>
                    <option>Recovery &amp; rehabilitation</option>
                    <option>General fitness</option>
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pb-plan" className="eyebrow mb-2 block">
                      Preferred membership
                    </label>
                    <select id="pb-plan" name="plan" required defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Select a package
                      </option>
                      {MEMBERSHIPS.map((plan) => (
                        <option key={plan.tier}>{plan.tier}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pb-date" className="eyebrow mb-2 block">
                      Preferred start date
                    </label>
                    <input id="pb-date" name="date" type="date" required className={fieldClass} />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 grid min-h-14 place-items-center bg-brand text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-brand-deep disabled:opacity-70"
                >
                  {status === "loading" ? "Processing..." : "Get the best offers"}
                </button>
                {status === "error" && (
                  <p aria-live="polite" className="mt-2 text-sm font-medium text-red-500">
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}