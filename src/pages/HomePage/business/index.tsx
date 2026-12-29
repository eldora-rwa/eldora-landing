import { Link } from "react-router";
import { BusinessHero } from "./BusinessHero";
import { PaymentSections } from "./PaymentSections";
import { businessWaitlist } from "./links";
import { BusinessFaq } from "./BusinessFaq";
import "./business.css";

const useCases = [
  {
    image: "freelancers",
    label: "Freelancers & solo founders",
    title: "Paid in USDC, living in euros",
    description: "Convert what you need, invest the rest automatically.",
    benefits: ["Off-ramp to your own bank", "DCA on every payment"],
  },
  {
    image: "startups",
    label: "Startups & SMEs",
    title: "Pay your team in their currency",
    description:
      "Fund once in stablecoins, pay salaries and suppliers by SEPA.",
    benefits: ["Approve every payout", "Statements for your accountant"],
  },
  {
    image: "web3-agencies",
    label: "Web3 agencies",
    title: "Global clients, global team",
    description: "Pay Europe by SEPA and Brazil by PIX from one treasury.",
    benefits: ["7 currencies", "Treasury yield on idle cash"],
  },
];

const benefits = [
  "Business account, 7 currencies",
  "Dual approval",
  "Saved recipients",
  "CSV statements",
  "Money in/out alerts",
  "5 transfers included, then $2",
  "Fees in USD before you confirm",
  "0.50% on fiat volume",
];

const protections = [
  {
    image: "self-custody",
    title: "Self-custody",
    headline: "Eldora never holds your funds.",
    text: "Treasury stays in your company’s wallet. You sign every transaction.",
  },
  {
    image: "mica",
    title: "MiCA",
    headline: "Licensed account partner",
    text: "Accounts operated by MoonPay Europe B.V., MiCA-licensed in the Netherlands and passported across the EU.",
  },
  {
    image: "kyb",
    title: "KYB",
    headline: "Verified in up to 5 business days",
    text: "One company verification opens your account, payments and treasury tools.",
  },
];

function UseCases() {
  return (
    <section className="use-cases" id="use-cases">
      <div className="wrap">
        <h2 className="center">Built for businesses paid in crypto.</h2>
        <div className="business-grid">
          {useCases.map((item) => (
            <article key={item.label}>
              <img
                className="case-photo"
                src={`/v4/business/photos/${item.image}.jpg`}
                loading="lazy"
                alt=""
              />
              <div className="case-copy">
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessPlan() {
  return (
    <section className="business-plan" id="pricing">
      <div className="wrap">
        <h2 className="center">One plan. Clear fees.</h2>
        <div className="plan-details">
          <div>
            <h3>Business</h3>
            <p>
              <strong>$20</strong> /month
            </p>
            <a className="btn btn-blue" href={businessWaitlist}>
              Join Business Waitlist
            </a>
          </div>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
        <p className="center">
          Just for yourself? <Link to="/">See Eldora Personal →</Link>
        </p>
      </div>
    </section>
  );
}

function Treasury() {
  return (
    <section className="treasury">
      <div className="wrap">
        <h2 className="center">Your treasury. Your keys.</h2>
        <div className="business-grid">
          {protections.map((item) => (
            <article key={item.title}>
              <div>
                <img
                  src={`/v4/business/renders/${item.image}.png`}
                  alt=""
                  loading="lazy"
                />
              </div>
              <h3>{item.title}</h3>
              <p>
                <strong>{item.headline}</strong>
                <br />
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessLanding() {
  return (
    <>
      <BusinessHero />
      <PaymentSections />
      <UseCases />
      <BusinessPlan />
      <Treasury />
      <BusinessFaq />
    </>
  );
}
