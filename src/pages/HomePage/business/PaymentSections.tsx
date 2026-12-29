import { useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function CardSlider({
  name,
  children,
}: {
  name: string;
  children: ReactNode | ((active: number) => ReactNode);
}) {
  const [viewport, slider] = useEmblaCarousel({
    align: "start",
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!slider) return;
    const sync = () => setActive(slider.selectedScrollSnap());
    slider.on("select", sync).on("reInit", sync);
    return () => {
      slider.off("select", sync).off("reInit", sync);
    };
  }, [slider]);

  return (
    <div className="card-slider">
      <div className="slider-window" ref={viewport}>
        <div className="slider-row">
          {typeof children === "function" ? children(active) : children}
        </div>
      </div>
      <div className="cnav">
        <button
          className="cb"
          aria-label={`Previous ${name}`}
          onClick={() =>
            slider?.canScrollPrev()
              ? slider.scrollPrev()
              : slider?.scrollTo(slider.scrollSnapList().length - 1)
          }
        >
          <ChevronLeft />
        </button>
        <button
          className="cb"
          aria-label={`Next ${name}`}
          onClick={() =>
            slider?.canScrollNext() ? slider.scrollNext() : slider?.scrollTo(0)
          }
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function Currency({ code }: { code: string }) {
  return (
    <>
      <img
        src={`/v4/business/currency/${code.toLowerCase()}.png`}
        alt=""
        width="24"
        height="24"
      />
      {code}
    </>
  );
}

function IncomingPayments() {
  return (
    <ul className="receipts">
      {[
        ["USDC", "Client A", "+12,000"],
        ["EUR", "SEPA", "+€8,400"],
        ["USD", "ACH", "+$5,000"],
      ].map(([code, from, amount]) => (
        <li key={code}>
          <Currency code={code} />
          <small>{from}</small>
          <strong>{amount}</strong>
        </li>
      ))}
    </ul>
  );
}

function GrowthChart() {
  return (
    <div className="growth-chart" aria-hidden="true">
      {[2, 4, 3, 6, 5, 8, 7, 10, 9, 12].map((height) => (
        <div key={height}>
          {Array.from({ length: height }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      ))}
    </div>
  );
}

const payments = [
  {
    title: "Get paid your way",
    text: "Clients pay in stablecoins or by bank transfer.",
    graphic: <IncomingPayments />,
  },
  {
    title: "One treasury",
    text: "Every currency lands in one balance you control.",
    graphic: (
      <div className="wallet">
        <img
          src="/v4/business/currency/wallet-icon.png"
          width="63"
          height="63"
          alt=""
        />
        <strong>26,070 USDC</strong>In your company wallet
      </div>
    ),
  },
  {
    title: "Pay anyone",
    text: "Salaries and suppliers in 7 currencies.",
    graphic: (
      <ul className="currencies">
        {["USD", "EUR", "GBP", "BRL", "MXN", "ARS", "COP"].map((code) => (
          <li key={code}>
            <Currency code={code} />
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Grow the rest",
    text: "Treasury yield and DCA on idle cash.",
    graphic: <GrowthChart />,
  },
];

const features = [
  [
    "building",
    "Business account",
    "Account details in your company’s name. Get paid via SEPA, ACH, Fedwire, PIX, SPEI and more.",
  ],
  [
    "switch-horizontal",
    "On-ramp & off-ramp",
    "Move between bank and stablecoins in 7 currencies.",
  ],
  [
    "line-chart-up",
    "Treasury yield & DCA",
    "Earn on idle cash in tokenized T-Bills and onchain lending, or build positions every week. In your own wallet.",
  ],
  [
    "bank",
    "Payouts & approvals",
    "Pay salaries and suppliers in bulk or on a schedule. Dual approval before money moves.",
  ],
  [
    "file",
    "Statements & exports",
    "Track every transfer in and out. Export to CSV for your accountant.",
  ],
];

export function PaymentSections() {
  return (
    <>
      <section className="balance-section wrap center">
        <h2>One balance. Every payment.</h2>
        <CardSlider name="payment step">
          {payments.map(({ title, text, graphic }) => (
            <article className="payment-card" key={title}>
              <div className="payment-graphic">{graphic}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </CardSlider>
      </section>
      <section className="feature-section wrap" id="features">
        <h2 className="center">
          Everything your finance team needs.
          <br /> Nothing it doesn’t.
        </h2>
        <CardSlider name="feature">
          {(active) =>
            features.map(([icon, title, text], i) => (
              <article
                className={i === active ? "bcard selected" : "bcard"}
                key={title}
                tabIndex={0}
              >
                <img
                  src={`/v4/business/icons/${icon}.svg`}
                  alt=""
                  draggable={false}
                />
                <div className="tx">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))
          }
        </CardSlider>
      </section>
    </>
  );
}
