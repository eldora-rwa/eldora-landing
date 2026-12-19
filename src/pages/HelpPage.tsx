import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { FAQs } from "@/constants";
import ICONS from "@/data/landing/icons.json";
import eldoraLogo from "@/assets/images/eldora-logo.svg";
import { siteAsset } from "@/assets/siteAssets";
import { showEstateComingSoon } from "@/lib/estate";
import "../styles/HelpPage.css";

type Category = "start" | "invest" | "security" | "withdraw";
const categories: { id: Category; title: string; description: string; icon: keyof typeof ICONS }[] = [
  { id: "start", title: "Getting Started", description: "Connect a wallet and make your first buy from $1", icon: "rocket" },
  { id: "invest", title: "Investing and assets", description: "Stocks, T-Bills, DeFi yield, and how 1:1 backing works", icon: "coins" },
  { id: "security", title: "Security and contact", description: "How your funds stay yours, and how to reach us", icon: "shield" },
  { id: "withdraw", title: "Withdrawals", description: "How selling, liquidity, and processing times work", icon: "arrowDown" },
];
const icon = (name: keyof typeof ICONS) => <svg className="ic" viewBox="0 0 256 256" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
const faqCategories: Category[] = ["start", "invest", "invest", "invest", "start", "invest", "start", "security", "withdraw", "invest"];
const categoryNames = Object.fromEntries(categories.map(({ id, title }) => [id, title])) as Record<Category, string>;
const resources = [
  { title: "Discord", description: "Join Eldora's community", image: siteAsset("help-discord.webp"), href: "https://discord.gg/YhbyU5g64Y" },
  { title: "Telegram", description: "Announcements and support", image: siteAsset("help-telegram.webp"), href: "https://t.me/Eldoracommunity" },
  { title: "X", description: "Market updates and new listings", image: siteAsset("help-x.webp"), href: "https://x.com/eldoraglobal" },
];
const socials = [
  ["X", siteAsset("social-s1.svg"), "https://x.com/eldoraglobal"],
  ["Discord", siteAsset("social-s2.svg"), "https://discord.gg/YhbyU5g64Y"],
  ["Telegram", siteAsset("social-s3.svg"), "https://t.me/Eldoracommunity"],
  ["LinkedIn", siteAsset("social-s4.svg"), "https://www.linkedin.com/company/eldora-rwa/"],
  ["Substack", siteAsset("social-s5.svg"), "https://substack.com/@eldoraglobal"],
  ["YouTube", siteAsset("social-s6.svg"), "https://www.youtube.com/@eldoraglobal"],
];

function HelpPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [openQuestion, setOpenQuestion] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const term = query.trim().toLowerCase();
  const filtered = useMemo(() => FAQs.map(({ title, content }, index) => ({ cat: faqCategories[index], question: title.replace(/^\d+\.\s*/, ""), answer: content, index }))
    .filter(({ cat, question, answer }) => (!category || cat === category) && (!term || `${question} ${answer}`.toLowerCase().includes(term))), [category, term]);
  const title = category ? categoryNames[category] : term ? `Results for “${query.trim()}”` : "Popular questions";

  useEffect(() => {
    document.title = "Help Centre | Eldora";
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault(); document.querySelector<HTMLInputElement>("#help-search")?.focus();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    if (window.location.hash === "#faq") setTimeout(() => document.querySelector("#faq")?.scrollIntoView(), 50);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return <div className="help-page">
    <header className="nav"><div className={`nav-shell${isScrolled ? " scrolled" : ""}`} id="navShell">
      <Link to="/" aria-label="Eldora home"><img className="nav-logo" src={eldoraLogo} alt="Eldora" /></Link>
      <nav className="nav-links" aria-label="Primary"><Link to="/#why">Why Eldora</Link><Link to="/#markets">Markets</Link><button type="button" onClick={showEstateComingSoon}>The Estate</button><Link to="/#pricing">Pricing</Link><a href="#faq">FAQ</a></nav>
      <a className="btn" href="https://app.eldora.do/">Launch App</a>
    </div></header>
    <main className="wrap">
      <section className="hero"><h1 className="hx">How can we help?</h1>
        <label className="search hx">{icon("search")}<input id="help-search" type="search" placeholder="Search for help..." aria-label="Search help articles" autoComplete="off" value={query} onChange={(e) => { setQuery(e.target.value); setOpenQuestion(-1); }} /><kbd>/</kbd></label>
      </section>
      <section className="cats" aria-label="Topics">{categories.map((cat) => <button className="cat" key={cat.id} data-cat={cat.id} aria-pressed={category === cat.id} onClick={() => { setCategory((current) => current === cat.id ? null : cat.id); setOpenQuestion(-1); document.querySelector("#faq")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
        <span className="bx">{icon(cat.icon)}</span><span className="tx"><b>{cat.title}</b><span>{cat.description}</span></span>
      </button>)}</section>
      <section className="faq" id="faq"><h2 className="t"><span>{title}</span>{(category || term) && <button onClick={() => { setCategory(null); setQuery(""); setOpenQuestion(0); }}>Show all</button>}</h2>
        <div className="qs">{filtered.map(({ question, answer, index }) => <article className={`q ${openQuestion === index ? "open" : ""}`} key={question}>
          <button aria-expanded={openQuestion === index} aria-controls={`answer-${index}`} onClick={() => setOpenQuestion((current) => current === index ? -1 : index)}><span>{question}</span>{icon("caretDown")}</button>
          <div className="a" id={`answer-${index}`} role="region"><p>{answer}</p></div>
        </article>)}</div>
        {!filtered.length && <div className="empty" style={{ display: "block" }}>No answers match that yet. Try another word, or ask the team below.</div>}
      </section>
      <section className="still" id="contact"><b>Still need help?</b><p>Our team is ready to help. Start a conversation.</p><a href="mailto:contact@eldora.do">Contact support</a></section>
      <section className="res"><h2 className="t">More resources</h2><div className="rs">{resources.map((resource) => <a className="r" key={resource.title} href={resource.href} target="_blank" rel="noreferrer"><b>{resource.title}</b><span>{resource.description}</span><img src={resource.image} alt="" /></a>)}</div></section>
    </main>
    <footer><div className="wrap"><div className="ft"><p className="tagline">Onchain personalized portfolio management. Tailored asset allocation, diversified global assets, and streamlined execution in one place.</p>
      <div className="fcols"><div><h5>Quick Links</h5><Link to="/#why">About Us</Link><Link to="/#estate">How It Works</Link><Link to="/help">Documentation</Link><Link to="/help" aria-current="page">Help Centre</Link></div>
        <div><h5>Legal</h5><Link to="/eldora#terms">Terms of Service</Link><Link to="/eldora#policy">Privacy Policy</Link><Link to="/eldora#legal">Risk Disclosure<br />Statement</Link></div>
        <div><h5>Community</h5><div className="soc">{socials.map(([name, image, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer"><img src={image} alt="" /></a>)}</div></div>
      </div></div><div className="fmeta"><span>WeWorld Development AG</span><span>DUNS: 480614187</span><span>Address: Bahnhofstrasse 11, Wollerau</span><span>Contact Us: contact@eldora.do</span></div></div>
      <div className="wordmark"><img src={siteAsset("footer-wordmark.svg")} alt="" /></div>
    </footer>
  </div>;
}

export default HelpPage;

