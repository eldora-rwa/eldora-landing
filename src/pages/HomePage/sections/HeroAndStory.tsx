import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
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

export function HeroFrame({
  children,
  partners,
  business = false,
}: {
  children: ReactNode;
  partners: ReactNode;
  business?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    // Set both DOM properties and attributes before requesting Safari playback.
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;

    const play = () => {
      if (document.hidden || !video.paused) return;
      const bounds = video.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

      // Autoplay may be denied by browser settings; retry on user interaction.
      void video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pageshow", play);
    document.addEventListener("touchend", play, { passive: true });
    document.addEventListener("click", play);
    document.addEventListener("keydown", play);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
    });
    observer.observe(video);
    play();

    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pageshow", play);
      document.removeEventListener("touchend", play);
      document.removeEventListener("click", play);
      document.removeEventListener("keydown", play);
    };
  }, []);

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
        ref={videoRef}
        muted
        loop
        playsInline
        preload="auto"
        poster={
          business ? "/v4/business/hero/hero-poster.jpg" : "/v4/hero-poster.jpg"
        }
      >
        {business && (
          <source src="/v4/business/hero/hero-bg.webm" type="video/webm" />
        )}
        <source
          src={business ? "/v4/business/hero/hero-bg.mp4" : "/v4/hero.mp4"}
          type="video/mp4"
        />
      </video>
      <div className="content">{children}</div>
      <div className="marquee" data-hero aria-label="Partners">
        <div className="track">{partners}</div>
      </div>
    </header>
  );
}

export function HeroSection() {
  return (
    <HeroFrame
      partners={
        <>
          <img src="/v4/partners-tight.png" alt="Eldora partners" />
          <img src="/v4/partners-tight.png" alt="" aria-hidden="true" />
        </>
      }
    >
      <h1>Onchain Personalized Portfolio Management.</h1>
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
    </HeroFrame>
  );
}

export function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  // Remove GSAP's pin wrapper before React unmounts the section on tab change.
  useLayoutEffect(() => {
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
