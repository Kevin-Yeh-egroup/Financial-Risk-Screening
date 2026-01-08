import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { StepsSection } from "@/components/steps-section"
import { FeaturesSection } from "@/components/features-section"
import { ComparisonSection } from "@/components/comparison-section"
import { TrustSection } from "@/components/trust-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { CtaSection } from "@/components/cta-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-white to-[#fef7f7]">
      <HeroSection />
      <ProblemSection />
      <StepsSection />
      <FeaturesSection />
      <ComparisonSection />
      <TrustSection />
      <UseCasesSection />
      <CtaSection />
    </main>
  )
}
