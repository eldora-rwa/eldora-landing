import { useLayoutEffect, useRef } from "react";
import { initializeLandingPage } from "../hooks/landingAnimations";
import GsapLandingMarkup from "./GsapLandingMarkup";
import "./gsap-landing.css";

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
