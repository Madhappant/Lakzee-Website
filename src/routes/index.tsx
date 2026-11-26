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
import { BRAND, STRUCTURED_DATA } from "@/lib/site";

const TITLE = "Lakzee Fitness Studio | Gym & Personal Training, Mettur Dam";
const DESCRIPTION =
  "Lakzee Fitness Studio in Kunjandiyur, Mettur Dam: coached strength training, weight loss, physique prep, online coaching, and gym memberships.";
const CANONICAL_URL = `${BRAND.domain}/`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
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
