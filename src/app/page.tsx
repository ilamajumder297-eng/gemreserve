import { Header } from "@/src/components/Header";
import { Hero } from "@/src/components/sections/Hero";
import { ProposedProcess } from "@/src/components/sections/ProposedProcess";
import { Features } from "@/src/components/sections/Features";
import { AvailableGemLots } from "@/src/components/sections/AvailableGemLots";
import { VerificationCustody } from "@/src/components/sections/VerificationCustody";
import { Performance } from "@/src/components/sections/Performance";
import { HowRedemptionWorks } from "@/src/components/sections/HowRedemptionWorks";
import { DocumentationCenter } from "@/src/components/sections/DocumentationCenter";
import { RisksAndStatus } from "@/src/components/sections/RisksAndStatus";
import { CTA } from "@/src/components/sections/CTA";
import { Footer } from "@/src/components/sections/Footer";
import { StackingSection } from "@/src/components/StackingSection";

const sections = [
  { component: Hero, bg: "bg-background" },
  { component: ProposedProcess, bg: "bg-gradient-to-b from-background to-[#111111]" },
  { component: Features, bg: "bg-gradient-to-b from-[#0f0f0f] to-background" },
  { component: AvailableGemLots, bg: "bg-background" },
  { component: VerificationCustody, bg: "bg-gradient-to-b from-background to-[#111111]" },
  { component: Performance, bg: "bg-gradient-to-b from-[#0f0f0f] to-[#080808]" },
  { component: HowRedemptionWorks, bg: "bg-gradient-to-b from-[#080808] to-[#040404]" },
  { component: DocumentationCenter, bg: "bg-background" },
  { component: RisksAndStatus, bg: "bg-gradient-to-b from-background to-[#111111]" },
  { component: CTA, bg: "bg-gradient-to-b from-[#111111] to-[#040404]" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      <div className="relative">
        {sections.map((section, index) => {
          const Component = section.component;
          return (
            <StackingSection
              key={index}
              index={index}
              totalSections={sections.length}
              backgroundColor={section.bg}
            >
              <Component />
            </StackingSection>
          );
        })}
      </div>
      <Footer />
    </main>
  );
}
