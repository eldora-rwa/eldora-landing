import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";

export interface DonutSlice {
  cat: string;
  tk: string;
  nm: string;
  w: number;
  c: string;
  lg: string;
}

/** Reusable, accessible allocation chart. The parent owns its data. */
export function DonutChart({
  slices,
  asset = (name: string) => `/v4/lg-${name}.webp`,
}: {
  slices: readonly DonutSlice[];
  asset?: (name: string) => string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    const card = cardRef.current;
    const stage = card?.parentElement;
    if (!card || !stage) return;
    const resize = () =>
      card.style.setProperty(
        "--ds",
        String(Math.min(1, stage.clientWidth / 432)),
      );
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();
    return () => observer.disconnect();
  }, []);
  const maskId = useId().replaceAll(":", "");
  const arcs = useMemo(() => {
    const c = 166,
      outer = 166,
      inner = 101;
    let angle = -Math.PI / 2;
    return slices.map((slice) => {
      const start = angle;
      angle +=
        (slice.w / slices.reduce((sum, item) => sum + item.w, 0)) * Math.PI * 2;
      const end = angle - 0.00001;
      const p = (a: number, r: number) =>
        `${c + Math.cos(a) * r} ${c + Math.sin(a) * r}`;
      return {
        d: `M${p(start, outer)} A${outer} ${outer} 0 ${end - start > Math.PI ? 1 : 0} 1 ${p(end, outer)} L${p(end, inner)} A${inner} ${inner} 0 ${end - start > Math.PI ? 1 : 0} 0 ${p(start, inner)} Z`,
        mid: (start + end) / 2,
      };
    });
  }, [slices]);
  const selected = active === null ? null : slices[active];
  return (
    <div
      className={`donut-card${visible ? " visible" : ""}`}
      ref={cardRef}
      onMouseLeave={() => setActive(null)}
    >
      <div className="pie">
        <svg
          viewBox="0 0 332 332"
          role="img"
          aria-label="Sample Estate allocation across nine sleeves"
        >
          <defs>
            <mask id={maskId}>
              <circle
                className="sweep"
                cx="166"
                cy="166"
                r="133.5"
                fill="none"
                stroke="white"
                strokeWidth="77"
                strokeDasharray="839"
                strokeDashoffset="0"
                transform="rotate(-90 166 166)"
              />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            {slices.map((slice, i) => (
              <path
                key={slice.tk}
                className={`slice${active !== null && active !== i ? " dim" : ""}`}
                d={arcs[i].d}
                fill={slice.c}
                stroke="white"
                strokeWidth="6"
                tabIndex={0}
                role="button"
                aria-label={`${slice.cat}: ${slice.nm}, ${slice.w}%`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              />
            ))}
          </g>
        </svg>
        {slices.map((slice, i) => (
          <i
            key={slice.tk}
            className="lg"
            style={{
              left: `${50 + Math.cos(arcs[i].mid) * 49}%`,
              top: `${50 + Math.sin(arcs[i].mid) * 49}%`,
              backgroundImage: `url(${asset(slice.lg)})`,
            }}
          />
        ))}
        <div className="pie-center">
          <b>From $1</b>
          <span>Start your estate</span>
        </div>
      </div>
      <div className="card-caption">
        Diversified across global stocks, ETFs and crypto
      </div>
      {selected && (
        <div
          className="popup"
          style={{
            opacity: 1,
            visibility: "visible",
            left: active !== null && Math.cos(arcs[active].mid) < 0 ? 8 : 210,
            top: active !== null && Math.sin(arcs[active].mid) > 0 ? 230 : 20,
          }}
          aria-live="polite"
        >
          <div className="pc">
            <i style={{ background: selected.c }} />
            {selected.cat}
          </div>
          <div className="pt">
            <b>{selected.tk}</b>
            <span>{selected.nm}</span>
          </div>
          <div className="pw">
            Weight{" "}
            <div className="st">
              <b>{selected.w}%</b>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
