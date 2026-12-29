import { useLayoutEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import { HomeHeader } from "./sections/HomeHeader";
import { HeroSection, StorySection } from "./sections/HeroAndStory";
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
import { BusinessLanding } from "./business";

export default function HomePage() {
  const [params] = useSearchParams();
  const business = params.get("tab") === "business";
  const previous = useRef(business);
  useLayoutEffect(() => {
    if (previous.current !== business) window.scrollTo(0, 0);
    previous.current = business;
  }, [business]);

  return (
    <div className={business ? "v4-home business" : "v4-home"}>
      <HomeHeader
        business={business}
        key={business ? "business" : "personal"}
      />
      <main>{business ? <BusinessLanding /> : <PersonalLanding />}</main>
      <HomeFooter business={business} />
    </div>
  );
}

function PersonalLanding() {
  return (
    <>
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
    </>
  );
}
