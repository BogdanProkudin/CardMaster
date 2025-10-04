/* eslint-disable import/no-relative-parent-imports */
import { FeatureSection } from "@/widget/feature-section";
import { HeroSection } from "@/widget/hero-section";

export default function Home() {
  return (
    <main className="container">
      <HeroSection />
      <FeatureSection />
    </main>
  );
}
