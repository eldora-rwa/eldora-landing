import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";

const steps = [
  {
    image: "phone-keys.webp",
    alt: "Choose your wallet screen",
    title: "Your keys, always",
    text: "Assets stay in your own wallet. We guide, you sign.",
  },
  {
    image: "phone-account.webp",
    alt: "Account screen",
    title: "One account, every move",
    text: "Receive, invest, grow and pay with one login and one identity check.",
  },
  {
    image: "phone-plan.webp",
    alt: "The Estate allocation screen",
    title: "A plan, not a bet",
    text: "Allocation with The Estate, auto-invest with Orbit. Built for the long run.",
  },
  {
    image: "phone-fee.webp",
    alt: "Market buy screen showing every fee",
    title: "Every fee upfront",
    text: "Costs shown in dollars before every action. No hidden fees.",
  },
];

export function HomeHeader() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const onScroll = () => setLight(window.scrollY >= window.innerHeight - 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav${light ? " light" : ""}`} aria-label="Main">
      <div className="in">
        <a href="#top" className="wordmark" aria-label="Eldora home" />
        <div className="links">
          <a href="#estate">The Estate</a>
          <a href="#orbit">Auto Invest</a>
          <a href="#account">Account</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="btn btn-blue" href="https://app.eldora.do/">
          Launch App
        </a>
      </div>
    </nav>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    gsap.registerPlugin(SplitText);
    let split: SplitText | undefined;
    const ctx = gsap.context(() => {
      split = new SplitText(".hero h1", { type: "chars,words" });
      const timeline = gsap.timeline();
      timeline
        .from(split.chars, {
          opacity: 0,
          y: 28,
          filter: "blur(10px)",
          duration: 0.9,
          stagger: 0.025,
          ease: "power3.out",
        })
        .from(
          ".hero [data-hero]",
          { opacity: 0, y: 20, duration: 0.7, stagger: 0.14 },
          "-=.3",
        );
    }, ref);
    return () => {
      ctx.revert();
      split?.revert();
    };
  }, []);
  return (
    <header className="hero" id="top" ref={ref}>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/v4/hero-poster.jpg"
      >
        <source src="/v4/hero.mp4" type="video/mp4" />
      </video>
      <div className="content">
        <h1>Onchain Personalized Portfolio management.</h1>
        <p className="tag" data-hero>
          Diversification starts with allocation.
        </p>
        <p className="lead" data-hero>
          Get paid, invest automatically, pay anyone, and grow your wealth, from
          one account linked to your own wallet.
        </p>
        <div className="ctas" data-hero>
          <a className="btn btn-blue" href="https://app.eldora.do/">
            Launch App
          </a>
          <a className="btn btn-white" href="/waitlist">
            Join Waitlist
          </a>
        </div>
      </div>
      <div className="marquee" data-hero aria-label="Partners">
        <div className="track">
          <img src="/v4/partners-tight.png" alt="Eldora partners" />
          <img src="/v4/partners-tight.png" alt="" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}

export function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "+=300%",
      pin: true,
      snap: { snapTo: 1 / 3, duration: 0.25 },
      onUpdate: (self) =>
        setCurrent(Math.min(3, Math.round(self.progress * 3))),
    });
    return () => trigger.kill();
  }, []);
  const go = (index: number) => {
    const next = Math.max(0, Math.min(3, index));
    setCurrent(next);
    const triggers = ScrollTrigger.getAll().find(
      (t) => t.trigger === ref.current,
    );
    if (triggers)
      window.scrollTo({
        top: triggers.start + ((triggers.end - triggers.start) * next) / 3,
        behavior: "smooth",
      });
  };
  return (
    <section
      className="story"
      id="story"
      aria-label="How Eldora works"
      ref={ref}
    >
      <div className="grid">
        <div className="left">
          <h2>
            Your wealth,
            <br />
            managed.
            <br />
            Never held
          </h2>
        </div>
        <div className="phone">
          {steps.map((step, i) => (
            <img
              key={step.image}
              className={i === current ? "on" : ""}
              src={`/v4/${step.image}`}
              alt={step.alt}
            />
          ))}
        </div>
        <div className="step">
          <button
            className="arrow"
            aria-label="Previous step"
            disabled={current === 0}
            onClick={() => go(current - 1)}
          >
            <ChevronUp size={16} />
          </button>
          <div className="txt">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`t${i === current ? " on" : ""}`}
              >
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
          <button
            className="arrow"
            aria-label="Next step"
            disabled={current === 3}
            onClick={() => go(current + 1)}
          >
            <ChevronDown size={16} />
          </button>
          <div className="dots">
            {steps.map((step, i) => (
              <i key={step.title} className={i === current ? "on" : ""} />
            ))}
          </div>
        </div>
        <div className="cnav">
          <button
            className="cb"
            aria-label="Previous step"
            disabled={current === 0}
            onClick={() => go(current - 1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="cb"
            aria-label="Next step"
            disabled={current === 3}
            onClick={() => go(current + 1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
