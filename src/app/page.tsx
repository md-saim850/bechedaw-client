import type { Metadata } from "next";

import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedListings } from "@/components/home/featured-listings";
import { FinalCtaSection } from "@/components/home/final-cta";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseSection } from "@/components/home/why-choose";

export const metadata: Metadata = {
  title: "Bechedaw.com — Give Pre-Loved Products a New Life",
  description:
    "Discover great deals on quality pre-owned products or turn your unused items into something valuable. Buy and sell easily with Bechedaw.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedListings />
      <HowItWorks />
      <CategoryGrid />
      <WhyChooseSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
