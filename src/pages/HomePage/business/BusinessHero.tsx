import { HeroFrame } from "../sections/HeroAndStory";
import { businessWaitlist, demoLink } from "./links";

const partners = [
  ["gt-family-office.png", "GT Family Office"],
  ["aave.svg", "Aave"],
  ["tradingview.png", "TradingView"],
  ["dinari.png", "Dinari"],
  ["maple.png", "Maple"],
  ["moonpay.svg", "MoonPay"],
  ["morpho.png", "Morpho"],
  ["relay.png", "Relay"],
  ["bitget.png", "Bitget"],
  ["zerion.png", "Zerion"],
  ["persona.png", "Persona"],
  ["midnight-foundation.svg", "Midnight Foundation"],
  ["caravage.png", "Caravage"],
];

function PartnerStrip() {
  return [0, 1].map((copy) => (
    <div className="partner-strip" key={copy} aria-hidden={copy === 1}>
      {partners.map(([file, name]) => (
        <img key={file} src={`/v4/business/logos/${file}`} alt={name} />
      ))}
    </div>
  ));
}

export function BusinessHero() {
  return (
    <HeroFrame business partners={<PartnerStrip />}>
      <h1>
        Get paid in crypto.
        <br />
        Pay in any currency.
      </h1>
      <p className="lead" data-hero>
        A multi-currency account for crypto companies. <br />
        Receive stablecoins, pay your team and suppliers in 7 currencies, and
        grow idle treasury in your own wallet.
      </p>
      <div className="ctas" data-hero>
        <a className="btn btn-blue" href={businessWaitlist}>
          Join Business Waitlist
        </a>
        <a className="btn btn-soft" href={demoLink}>
          Book a demo
        </a>
      </div>
    </HeroFrame>
  );
}
