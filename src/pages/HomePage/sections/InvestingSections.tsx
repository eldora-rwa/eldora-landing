import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { SLEEVES } from "@/data/landingData";
import { showEstateComingSoon } from "@/lib/estate";
import { DonutChart } from "../components/DonutChart";

export function AllocationIntroSection() {
  const [logo, setLogo] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLogo((i) => (i + 1) % 16), 320);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrambleTextPlugin);
    const el = document.getElementById("buildup");
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>(".scr");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        words.forEach((word, i) =>
          gsap.fromTo(
            word,
            {
              scrambleText: {
                text: word.dataset.text ?? "",
                chars: "upperCase",
                speed: 0.6,
              },
            },
            {
              scrambleText: { text: word.dataset.text ?? "" },
              duration: 1.2,
              delay: i * 0.18,
            },
          ),
        );
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="buildup" id="buildup">
      <h2>
        <span className="scr" data-text="Diversification">
          Diversification
        </span>{" "}
        <span className="logo-slot" aria-hidden="true">
          <img src={`/v4/tk${logo}.png`} alt="" />
        </span>{" "}
        <span className="scr" data-text="starts">
          starts
        </span>
        <br />
        <span className="scr" data-text="with allocation.">
          with allocation.
        </span>
      </h2>
    </section>
  );
}

const fees = [
  "1% per plan action",
  "0.75% with Analyst",
  "You sign every trade",
];
function FeeChip({ text }: { text: string }) {
  return (
    <span className="chip">
      <span className="ck">
        <Check size={12} strokeWidth={3} />
      </span>
      {text}
    </span>
  );
}
export function EstateSection() {
  return (
    <section className="estate" id="estate">
      <div className="wrap">
        <div className="card">
          <h2>The Estate</h2>
          <p>
            An investment plan built on asset allocation: U.S. stocks, tokenized
            Treasury bills, onchain lending and crypto, in proportions you
            choose. Assets stay in your wallet.
          </p>
          <div className="stage">
            <div className="chips l">
              <FeeChip text={fees[0]} />
            </div>
            <DonutChart slices={SLEEVES} />
            <div className="chips r">
              <FeeChip text={fees[1]} />
              <FeeChip text={fees[2]} />
            </div>
          </div>
          <button type="button" className="btn btn-blue" onClick={showEstateComingSoon}>
            Build your Estate
          </button>
        </div>
        <div className="chipline loop" aria-label="Estate fees">
          <div className="lt">
            {[...fees, ...fees, ...fees].map((fee, i) => (
              <FeeChip key={i} text={fee} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AutoInvestSection() {
  return (
    <section className="orbit center" id="orbit">
      <div className="wrap">
        <h2>Orbit. Auto Invest</h2>
        <p className="sub">
          Auto-invest a little, every week.<br className="md:hidden" /> Pick a mix and a day,
          <br />
          and Eldora buys it straight to your wallet.
        </p>
        <div className="frame">
          <img
            className="shot"
            src="/v4/orbit.webp"
            alt="Orbit dashboard: $100 weekly into 5 coins"
            loading="lazy"
          />
        </div>
        <a className="btn btn-blue" href="https://app.eldora.do/auto-invest">
          Start an Orbit
        </a>
      </div>
    </section>
  );
}

const flow = [
  ["i-bank.png", "Bank transfer", "SEPA, ACH, PIX, SPEI"],
  ["i-account.png", "Virtual Account", "Details in your name"],
  ["i-usdc.png", "USDC", "In your own wallet"],
  ["i-estate.png", "The Estate or Orbit", "Invest in a tap"],
  ["i-cards.png", "Withdraw", "To any bank, anytime"],
];
const highlights = [
  "7 currencies",
  "Fees in USD, upfront",
  "Invest in a tap",
  "Withdraw anytime",
];
export function VirtualAccountSection() {
  return (
    <section className="account center" id="account">
      <div className="wrap">
        <h2>Eldora Virtual Account</h2>
        <p className="sub">
          Get paid by bank transfer, invest in a tap, withdraw anytime.<br/>
Coming soon in January 2027
        </p>
        <div className="flow">
          {flow.map(([image, title, subtitle], i) => (
            <div className={`fcard${i === 1 ? " hl" : ""}`} key={image}>
              <img src={`/v4/${image}`} alt="" loading="lazy" />
              <b>{title}</b>
              <span>{subtitle}</span>
              {i < flow.length - 1 && <i className="conn" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <div className="pills loop" aria-label="Account highlights">
          <div className="lt">
            {[...highlights, ...highlights, ...highlights].map((text, i) => (
              <span className="pill" key={i}>
                <span className="ck">
                  <Check size={12} strokeWidth={3} />
                </span>
                {text}
              </span>
            ))}
          </div>
        </div>
        <a className="btn btn-blue cta" href="/waitlist">
          Join Waitlist
        </a>
      </div>
    </section>
  );
}
