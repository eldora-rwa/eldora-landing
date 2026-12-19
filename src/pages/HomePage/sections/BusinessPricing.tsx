import { useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Landmark,
  CalendarDays,
  Files,
  ShieldCheck,
  Search,
  UserRound,
} from "lucide-react";

const businesses = [
  {
    icon: UserRound,
    title: "Virtual accounts",
    text: "Account details in your company’s name. Get paid via SEPA, ACH, Fedwire, PIX, SPEI and more.",
  },
  {
    icon: Files,
    title: "Payroll & bulk payouts",
    text: "Pay many people different amounts in one go. Upload a CSV or pick saved recipients.",
  },
  {
    icon: CalendarDays,
    title: "Scheduled transfers",
    text: "Set payroll and supplier payments once. They go out on time, every time.",
  },
  {
    icon: ShieldCheck,
    title: "Dual approval",
    text: "One person prepares, another approves. Every transfer has a clear status.",
  },
  {
    icon: Search,
    title: "Statements & tracking",
    text: "Track each transfer, get money in/out alerts by email, export CSV statements.",
  },
  {
    icon: Landmark,
    title: "Treasury investing",
    text: "Put idle cash to work in tokenized T-Bills, U.S. stocks and ETFs.",
  },
];
export function BusinessSection() {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; scroll: number } | null>(null);
  return (
    <section className="biz center" id="business">
      <div className="wrap">
        <h2>Eldora Business</h2>
        <p className="sub">
          Start with what your business needs.<br className="md:hidden" /> Add the rest as you grow.
        </p>
      </div>
      <div
        className="rail"
        ref={rail}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") return;
          drag.current = {
            x: e.clientX,
            scroll: rail.current?.scrollLeft ?? 0,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add("drag");
        }}
        onPointerMove={(e) => {
          if (drag.current && rail.current)
            rail.current.scrollLeft =
              drag.current.scroll + drag.current.x - e.clientX;
        }}
        onPointerUp={(e) => {
          drag.current = null;
          e.currentTarget.classList.remove("drag");
        }}
        onPointerCancel={(e) => {
          drag.current = null;
          e.currentTarget.classList.remove("drag");
        }}
      >
        {businesses.map(({ icon: Icon, title, text }) => (
          <article className="bcard" tabIndex={0} key={title}>
            <Icon size={30} strokeWidth={1.5} />
            <div className="tx">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap">
        <a className="btn btn-blue cta" href="/waitlist?tab=business">
          Join Business Waitlist
        </a>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Account",
    description: "Your account, linked to your wallet",
    monthly: 4.99,
    cta: "Open your account",
    href: "https://app.eldora.do/",
    features: [
      "Virtual account details in your name",
      "1 transfer included, then $2",
      "0.50% on fiat volume",
      "DCA, Estate and Orbit at 1%",
      "Tokenized stocks, swap and yield",
    ],
  },
  {
    name: "Analyst",
    description: "Lower fees and AI market analysis",
    monthly: 9.99,
    cta: "Get Analyst",
    href: "https://app.eldora.do/",
    features: [
      "Everything in Account",
      "3 transfers included, then $2",
      "DCA, Estate and Orbit at 0.75%",
      "AI analysis, data and market signals",
      "Priority support and early access",
    ],
  },
  {
    name: "Business",
    description: "Multi-currency account for crypto companies",
    monthly: 20,
    cta: "Book a demo",
    href: "mailto:contact@eldora.do?subject=Eldora%20Business%20demo",
    features: [
      "Multi-currency business account",
      "On-ramp and off-ramp in 7 currencies",
      "Pay salaries and suppliers",
      "Treasury yield, in your own wallet",
      "DCA for idle treasury",
      "5 transfers included, then $2",
    ],
  },
];
export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir: number) =>
    rail.current?.scrollBy({
      left:
        dir * (rail.current.firstElementChild?.clientWidth ?? 300) + dir * 16,
      behavior: "smooth",
    });
  return (
    <section className="pricing center" id="pricing">
      <div className="wrap">
        <h2>Simple plans. Every fee in dollars.</h2>
        <div className="toggle" role="group" aria-label="Billing period">
          <button
            className={!annual ? "on" : ""}
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </button>
          <button
            className={annual ? "on" : ""}
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
          >
            Annual <span className="save">Save 17%</span>
          </button>
        </div>
        <div className="plans" ref={rail}>
          {plans.map((plan, i) => (
            <div className={`plan${i === 1 ? " dark" : ""}`} key={plan.name}>
              <div className="top">
                <h4>{plan.name}</h4>
                {i === 1 && <span className="popular">Popular</span>}
              </div>
              <p className="d">{plan.description}</p>
              <div className="price">
                <b>
                  $
                  {(annual ? plan.monthly * 10 : plan.monthly).toFixed(
                    plan.monthly === 20 ? 0 : 2,
                  )}
                </b>
                <small>/{annual ? "year" : "month"}</small>
              </div>
              <a
                className={`btn ${i === 1 ? "btn-blue" : "btn-soft"}`}
                href={plan.href}
              >
                {plan.cta}
              </a>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={14} strokeWidth={2.5} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="cnav">
          <button
            className="cb"
            aria-label="Previous plan"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button className="cb" aria-label="Next plan" onClick={() => move(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
        <p className="billnote">
          {annual
            ? "12 months for the price of 10."
            : "Billed monthly. Cancel anytime."}
        </p>
      </div>
    </section>
  );
}
