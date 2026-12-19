
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutMission } from "@/components/about/AboutMission";
import { AboutFeatures } from "@/components/about/AboutFeatures";
import { AboutStats } from "@/components/about/AboutStats";
import { AboutHowItWorks } from "@/components/about/AboutHowItWorks";
import { AboutCTA } from "@/components/about/AboutCTA";

export const metadata = {
  title: "About Us | Bechedaw",
  description:
    "Learn about Bechedaw, a modern marketplace for buying and selling products.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutMission />
      <AboutStats />
      <AboutFeatures />
      <AboutHowItWorks />
      <AboutCTA />
    </main>
  );
}
