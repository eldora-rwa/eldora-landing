import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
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
        <strong aria-label="26,070 USDC">
          <span aria-hidden="true">26,070</span> USDC
        </strong>
        In your company wallet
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
  const balance = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = balance.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const reveals = new Map<Element, gsap.core.Timeline>();
      // Only stagger cards entering together. A swipe should start immediately.
      const observer = new IntersectionObserver(
        (entries) => {
          let delay = 0;
          for (const entry of entries) {
            const timeline = reveals.get(entry.target);
            if (!timeline) continue;
            if (entry.intersectionRatio < 0.2) {
              timeline.pause();
              continue;
            }
            if (timeline.time() > 0) {
              timeline.resume();
              continue;
            }
            timeline.delay(delay).restart(true);
            if (entry.target.matches(".payment-card")) delay += 0.18;
          }
        },
        { threshold: 0.2 },
      );

      section.querySelectorAll("h2, .payment-card").forEach((item) => {
        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.out" },
        });
        timeline.from(item, { opacity: 0, y: 32, duration: 0.7 });
        const rows = item.querySelectorAll("li");
        const wallet = item.querySelector(".wallet img");
        const amount = item.querySelector(".wallet span");
        const bars = item.querySelectorAll(".growth-chart > div");
        if (rows.length) {
          timeline.from(
            rows,
            { opacity: 0, y: 14, scale: 0.94, duration: 0.45, stagger: 0.09 },
            0.22,
          );
          const receipts = item.querySelector(".receipts");
          const pulse = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
          pulse.to(rows, {
            y: receipts ? -4 : -6,
            scale: receipts ? 1.02 : 1.05,
            duration: 0.34,
            ease: "sine.inOut",
            stagger: { each: receipts ? 0.85 : 0.32, repeat: 1, yoyo: true },
          });
          timeline.add(pulse, 1.4);
        }
        if (wallet && amount) {
          const total = amount.textContent;
          const counter = { value: 0 };
          const format = new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 0,
          });
          timeline.from(
            wallet,
            { scale: 0.65, opacity: 0, ease: "back.out(1.6)", duration: 0.5 },
            0.18,
          );
          timeline.to(
            counter,
            {
              value: Number(total.replaceAll(",", "")),
              duration: 1,
              onUpdate: () => {
                amount.textContent = format.format(counter.value);
              },
              onInterrupt: () => {
                amount.textContent = total;
              },
            },
            0,
          );
          timeline.to(
            wallet,
            {
              y: -7,
              duration: 1.35,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
            1,
          );
        }
        if (bars.length) {
          timeline.from(
            bars,
            {
              scaleY: 0,
              transformOrigin: "bottom",
              duration: 0.72,
              stagger: 0.055,
            },
            0.25,
          );
          // Start at each column's tip, then let the lower tiles follow.
          const wave = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });
          bars.forEach((bar, column) => {
            wave.to(
              bar.children,
              {
                y: (row) => -Math.max(3, 15 - row * 1.6),
                duration: 0.32,
                ease: "sine.inOut",
                stagger: { each: 0.035, repeat: 1, yoyo: true },
              },
              column * 0.14,
            );
          });
          timeline.add(wave, 1.5);
        }
        reveals.set(item, timeline);
        observer.observe(item);
      });
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);

  return (
    <>
      <section className="balance-section wrap center" ref={balance}>
        <h2>One balance. Every payment.</h2>
        <CardSlider name="payment step">
          {payments.map(({ title, text, graphic }, index) => (
            <article className="payment-card" key={title}>
              <div className="payment-graphic">{graphic}</div>
              <h3>{title}</h3>
              <p>{text}</p>
              {index < payments.length - 1 && (
                <i className="conn" aria-hidden="true" />
              )}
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
