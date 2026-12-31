import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { X } from "lucide-react";
import { businessWaitlist } from "../business/links";

const personalLinks = [
  ["estate", "The Estate"],
  ["orbit", "Orbit"],
  ["account", "Account"],
  ["pricing", "Pricing"],
  ["faq", "FAQ"],
];
const businessLinks = [
  ["features", "Features"],
  ["use-cases", "Use cases"],
  ["pricing", "Pricing"],
  ["faq", "FAQ"],
];

export function HomeHeader({ business }: { business: boolean }) {
  const [params] = useSearchParams();
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = business ? businessLinks : personalLinks;
  const cta = (
    <a
      className="btn btn-blue"
      href={business ? businessWaitlist : "https://app.eldora.do/"}
    >
      {business ? "Join Business Waitlist" : "Launch App"}
    </a>
  );

  useEffect(() => {
    const boundary = document.querySelector(
      business ? ".hero .marquee" : ".hero",
    );
    const update = () => {
      if (!boundary || !nav.current) return;
      const bounds = boundary.getBoundingClientRect();
      setLight(
        (business ? bounds.top : bounds.bottom) <= nav.current.offsetHeight,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [business]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      className={`nav${light || open ? " light" : ""}`}
      aria-label="Main"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="in">
        <a
          href="#top"
          className="wordmark"
          aria-label="Eldora home"
          onClick={() => setOpen(false)}
        />
        <div className="mode">
          {["Personal", "Business"].map((label) => {
            const active = (label === "Business") === business;
            const query = new URLSearchParams(params);
            if (label === "Business") query.set("tab", "business");
            else query.delete("tab");
            return (
              <Link
                key={label}
                to={{
                  pathname: "/",
                  search: query.toString(),
                  hash: active ? "#top" : "",
                }}
                className={active ? "on" : ""}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setOpen(false);
                  if (active) window.scrollTo(0, 0);
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          className="nav-toggle"
          ref={toggle}
          aria-controls="home-links"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <img src="/v4/business/icons/menu.svg" alt="" />}
        </button>
        <div className={`links${open ? " is-open" : ""}`} id="home-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          {cta}
        </div>
      </div>
    </nav>
  );
}
