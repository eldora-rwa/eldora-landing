import { useLayoutEffect, useRef } from "react";
import { initializeLandingPage } from "./animations";
import GsapLandingMarkup from "./Markup";
import "../../styles/gsap-landing.css";

export default function GsapLandingPage() {
  const landingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = landingRef.current;
    if (!root) return;
    return initializeLandingPage(root);
  }, []);

  return (
    <div className="gsap-landing" ref={landingRef}>
      <GsapLandingMarkup />
    </div>
  );
}

