import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { InsightSection } from "@/components/sections/insight-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { TractionSection } from "@/components/sections/traction-section";
import { WhyItWorksSection } from "@/components/sections/why-it-works-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <SiteHeader />
      <main className="overflow-x-hidden">
        <HeroSection />
        <ProblemSection />
        <InsightSection />
        <SolutionSection />
        <HowItWorksSection />
        <FeaturesSection />
        <WhyItWorksSection />
        <TractionSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
