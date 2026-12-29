import { useNavigate } from "react-router";
import { AsciiRipple } from "../components/AsciiRipple";
import { FaqList } from "../sections/HomeFaqSection";
import { businessWaitlist } from "./links";

const questions = [
  {
    title: "Can my company pay salaries from stablecoins?",
    content:
      "Yes. Fund your treasury with stablecoins and pay your team in any of the 7 supported currencies. You can schedule payroll and require a second approval before sending payments.",
  },
  {
    title: "How long does it take to open?",
    content:
      "Company verification (KYB) takes up to 5 business days. One verification covers your account, payments and treasury tools.",
  },
  {
    title: "My company already has a bank. Why add Eldora?",
    content:
      "You can keep your bank and use Eldora to receive stablecoins, convert funds and pay suppliers in local currencies. You can also transfer funds back to your own bank.",
  },
  {
    title: "What if Eldora shuts down?",
    content:
      "Your company controls its own wallet and signs each transaction. Eldora does not hold your wallet funds. Bank account services are provided separately by our account partner.",
  },
  {
    title: "What does it cost?",
    content:
      "The Business plan costs $20 per month and includes 5 transfers. Each additional transfer costs $2. Fiat volume carries a 0.50% fee. You see the fees in USD before confirming.",
  },
  {
    title: "Which countries can open a business account?",
    content:
      "Companies registered in 85+ countries can apply. Accounts are provided through our licensed partner, so a few jurisdictions aren’t supported, including sanctioned countries.",
  },
];

export function BusinessFaq() {
  const navigate = useNavigate();
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div className="faq-grid">
          <h2>Answers before you sign up.</h2>
          <FaqList items={questions} />
        </div>
        <div className="cta-box">
          <AsciiRipple dots />
          <h2>Be one of the first companies on Eldora.</h2>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const email = new FormData(event.currentTarget).get("email");
              navigate(businessWaitlist, { state: { email } });
            }}
          >
            <input
              name="email"
              type="email"
              autoComplete="email"
              aria-label="Work email"
              placeholder="Work email"
              required
            />
            <button className="btn btn-soft" type="submit">
              Join Business Waitlist
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
