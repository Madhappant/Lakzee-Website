import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Welcome } from "@/components/site/Welcome";
import { Founder } from "@/components/site/Founder";
import { VisionMission } from "@/components/site/VisionMission";
import { WhoWeAre } from "@/components/site/WhoWeAre";
import { Programs } from "@/components/site/Programs";
import { Services } from "@/components/site/Services";
import { Transformations } from "@/components/site/Transformations";
import { TrainerSection } from "@/components/site/TrainerSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Membership } from "@/components/site/Membership";
import { Gallery } from "@/components/site/Gallery";
import { PreBooking } from "@/components/site/PreBooking";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { STRUCTURED_DATA } from "@/lib/site";

const TITLE = "Lakzee Fitness | Premium Gym & Personal Training, Mettur Dam";
const DESCRIPTION =
  "Lakzee Fitness Studio in Mettur Dam: expert personal training, strength, cardio and weight-loss programs, real member transformations and flexible memberships.";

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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Founder />
        <VisionMission />
        <WhoWeAre />
        <Programs />
        <Services />
        <Transformations />
        <TrainerSection />
        <WhyChooseUs />
        <Membership />
        <Gallery />
        <Contact />
        <PreBooking />
      </main>
      <Footer />
    </div>
  );
}
