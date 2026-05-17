import { LandingNavbar } from "@/components/landing/navbar";
import { LandingHero } from "@/components/landing/hero";
import {
  ProblemSection,
  SolutionSection,
  BentoSection,
  HowItWorksSection,
  RealExampleSection,
  PricingTeaser,
  FinalCTA,
  LandingFooter,
} from "@/components/landing/sections";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#06111F] text-white">
      <LandingNavbar />
      <main>
        <LandingHero />
        <ProblemSection />
        <SolutionSection />
        <BentoSection />
        <HowItWorksSection />
        <RealExampleSection />
        <PricingTeaser />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
