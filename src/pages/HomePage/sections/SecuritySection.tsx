import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const protections = [
  {
    name: "Your key",
    label: "Self-custody always",
    image: "sec-key.jpg",
    description:
      "Eldora never holds your funds. If Eldora shut down, your crypto would still be in your wallet.",
  },
  {
    name: "MiCA",
    label: "Licensed account partner",
    image: "sec-mica.jpg",
    description:
      "Accounts operated by MoonPay Europe B.V., MiCA-licensed and passported across the EU.",
  },
  {
    name: "1:1",
    label: "Asset-backed stocks",
    image: "sec-11.jpg",
    description:
      "Every share held via Dinari, an SEC-registered transfer agent.",
  },
];
export function SecuritySection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % 3), 4000);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <section
      className={`security center${paused ? " paused" : ""}`}
      id="security"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap">
        <h2>We guide. You sign</h2>
        <div className="sec-grid">
          <div className="shields">
            <div className="stack" aria-hidden="true">
              {protections.map((item, i) => (
                <div
                  key={item.name}
                  className={`glass${active === i ? " on" : ""}`}
                  style={{
                    top: `calc(var(--sg) * ${i})`,
                    zIndex: active === i ? 3 : 2 - i,
                  }}
                />
              ))}
            </div>
            <div className="labels">
              {protections.map((item, i) => (
                <button
                  key={item.name}
                  className={`lab${active === i ? " on" : ""}`}
                  style={{ top: `calc(var(--sg) * ${i} + var(--sh) * .2)` }}
                  onClick={() => setActive(i)}
                >
                  <i />
                  <span>
                    <b>{item.name}</b>
                    <span>{item.label}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div
              className="deck"
              onTouchStart={(e) => {
                touch.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touch.current !== null) {
                  const dx = e.changedTouches[0].clientX - touch.current;
                  if (Math.abs(dx) > 40)
                    setActive((i) => (i + (dx < 0 ? 1 : 2)) % 3);
                }
                touch.current = null;
              }}
            >
              {protections.map((item, i) => (
                <div
                  className="scard"
                  key={item.name}
                  style={{
                    zIndex: active === i ? 3 : i < active ? 1 : 2,
                    transform:
                      active === i
                        ? "translateY(0) scale(1)"
                        : "translateY(-12px) scale(.96)",
                    opacity: active === i ? 1 : 0.65,
                  }}
                >
                  <img src={`/v4/${item.image}`} alt="" loading="lazy" />
                  <b>{item.name}</b>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
            <div className="sec-progress">
              {protections.map((item, i) => (
                <i
                  key={`${item.name}-${active}`}
                  className={i === active ? "active" : ""}
                />
              ))}
            </div>
            <div className="cnav">
              <button
                className="cb"
                aria-label="Previous security layer"
                onClick={() => setActive((active + 2) % 3)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="cb"
                aria-label="Next security layer"
                onClick={() => setActive((active + 1) % 3)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
