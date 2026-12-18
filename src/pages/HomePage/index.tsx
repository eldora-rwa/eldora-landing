import { HomeHeader, HeroSection, StorySection } from "./sections/HeroAndStory";
import {
  AllocationIntroSection,
  EstateSection,
  AutoInvestSection,
  VirtualAccountSection,
} from "./sections/InvestingSections";
import { BusinessSection, PricingSection } from "./sections/BusinessPricing";
import { SecuritySection } from "./sections/SecuritySection";
import { TeamSection } from "./sections/TeamSection";
import { FaqSection } from "./sections/HomeFaqSection";
import { HomeFooter } from "./sections/HomeFooter";
import "./home.css";

export default function HomePage() {
  return (
    <div className="v4-home">
      <HomeHeader />
      <main>
        <HeroSection />
        <StorySection />
        <AllocationIntroSection />
        <EstateSection />
        <AutoInvestSection />
        <VirtualAccountSection />
        <BusinessSection />
        <PricingSection />
        <SecuritySection />
        <TeamSection />
        <FaqSection />
      </main>
      <HomeFooter />
    </div>
  );
}
