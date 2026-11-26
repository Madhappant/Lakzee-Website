import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { StudioStory } from "@/components/site/StudioStory";
import { ProgramsServices } from "@/components/site/ProgramsServices";
import { Transformations } from "@/components/site/Transformations";
import { TrainerSection } from "@/components/site/TrainerSection";
import { Gallery } from "@/components/site/Gallery";
import { Membership } from "@/components/site/Membership";
import { PreBooking } from "@/components/site/PreBooking";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { STRUCTURED_DATA } from "@/lib/site";

const TITLE =
  "Lakzee Fitness | Strength & Personal Training Studio, Mettur Dam";
const DESCRIPTION =
  "Lakzee Fitness Studio in Mettur Dam: coached strength training, structured fat loss, client transformations, and flexible studio memberships.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedGoal, setSelectedGoal] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <StudioStory />
        <ProgramsServices onSelectGoal={setSelectedGoal} />
        <Transformations />
        <TrainerSection />
        <Gallery />
        <Membership
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
        <PreBooking
          selectedPlan={selectedPlan}
          selectedGoal={selectedGoal}
          onPlanChange={setSelectedPlan}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
