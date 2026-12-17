import eldoraLogo from "@/assets/images/eldora-logo.svg";
import { siteAsset } from "@/assets/siteAssets";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

const userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent;
const isIOSBrowser =
  /iPad|iPhone|iPod/.test(userAgent) ||
  (typeof navigator !== "undefined" &&
    navigator.platform === "MacIntel" &&
    navigator.maxTouchPoints > 1);
const isSafari =
  /Safari/.test(userAgent) &&
  !/Chrome|Chromium|CriOS|Edg|FxiOS|OPR/.test(userAgent);
const needsWebKitAlphaMask = isIOSBrowser || isSafari;

// WebKit drops VP8/VP9 WebM alpha, so reuse the transparent poster as a mask.
function alphaMaskStyle(poster: string): CSSProperties | undefined {
  if (!needsWebKitAlphaMask) return undefined;

  const maskImage = `url("${poster}")`;
  return {
    maskImage,
    maskMode: "alpha",
    maskPosition: "center",
    maskRepeat: "no-repeat",
    maskSize: "100% 100%",
    WebkitMaskImage: maskImage,
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "100% 100%",
  };
}

export default function GsapLandingMarkup() {
  const globePoster = siteAsset("eldora-globe-poster.png");
  const clockPoster = siteAsset("eldora-clock-poster.png");

  return (
    <>
      <header className="nav" id="nav">
        <div className="nav-shell" id="navShell">
          <a href="#top" aria-label="Eldora home">
            <img className="nav-logo" src={eldoraLogo} alt="Eldora" />
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#why">{"Why Eldora"}</a>
            <a href="#markets">{"Markets"}</a>
            <a href="#estate">{"The Estate"}</a>
            <a href="#pricing">{"Pricing"}</a>
            <a href="/help#faq">{"FAQ"}</a>
          </nav>
          <a className="btn" href="https://app.eldora.do/">
            {"Launch App"}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="hero">
          <div className="hero-globe" aria-hidden="true">
            <video
              id="globeVid"
              autoPlay={true}
              muted={true}
              loop={true}
              playsInline={true}
              preload="auto"
              poster={globePoster}
              style={alphaMaskStyle(globePoster)}
            >
              <source
                src={siteAsset("eldora-globe-engraved-alpha.webm")}
                type="video/webm"
              />
            </video>
          </div>
          <div className="wrap hero-copy">
            <span className="tag hx">
              <i />
              {"Onchain personalized portfolio management"}
            </span>
            <h1>
              <span className="hx">{"Diversification"}</span>
              <span className="hx">
                {"starts with "}
                <br className="m-br" />
                {"allocation."}
              </span>
            </h1>
            <div className="hero-actions hx">
              <a className="btn lg" href="https://app.eldora.do/">
                {"Launch App"}
              </a>
              <Button asChild variant="outline" className="btn lg hero-waitlist">
                <Link to="/waitlist">Join Waitlist</Link>
              </Button>
            </div>
          </div>
          <div className="estate-wrap" id="estateWrap">
            <div id="estateMove">
              <div className="estate-card" id="estateCard">
                <div className="card-clip">
                  <div className="dark-layer" id="darkLayer">
                    <img
                      className="mac"
                      src={siteAsset("macbook.webp")}
                      alt="Eldora Build plan dashboard on a laptop"
                    />
                  </div>
                </div>
                <div className="pie-layer" id="pieLayer">
                  <div className="pie" id="pie">
                    <svg
                      viewBox="0 0 332 332"
                      id="pieSvg"
                      role="img"
                      aria-label="Sample allocation across nine asset sleeves"
                    />
                    <div className="pie-center">
                      <b>{"From $1"}</b>
                      <span>{"Start your estate"}</span>
                    </div>
                  </div>
                  <div className="card-caption">
                    {"Diversified across global stocks, ETFs and crypto"}
                  </div>
                </div>
                <div className="popup" id="popup" aria-live="polite">
                  <div className="pc">
                    <i id="ppDot" />
                    <span id="ppCat">{"Thematic"}</span>
                  </div>
                  <div className="pt">
                    <b id="ppTk">{"SMH"}</b>
                    <span id="ppNm">{"VanEck Semiconductor ETF"}</span>
                    <svg
                      className="ic"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                    </svg>
                  </div>
                  <div className="pw">
                    {"Weight"}
                    <div className="st">
                      <span className="sq">
                        <svg
                          className="ic"
                          viewBox="0 0 256 256"
                          aria-hidden="true"
                        >
                          <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" />
                        </svg>
                      </span>
                      <b id="ppW">{"25%"}</b>
                      <span className="sq">
                        <svg
                          className="ic"
                          viewBox="0 0 256 256"
                          aria-hidden="true"
                        >
                          <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ticker" aria-label="Market prices">
            <div className="track" id="tickTrack" />
          </div>
        </section>
        <section className="why panel" id="why">
          <div className="wrap why-grid">
            <div className="why-l rx">
              <p className="label">{"Why Eldora"}</p>
              <p className="serif">
                {
                  "Global markets are open. But building a diversified portfolio takes more than access. Eldora brings it together."
                }
              </p>
            </div>
            <div className="slot" id="estateSlot" aria-hidden="true" />
            <div className="why-r rx">
              <p className="lead">
                {
                  "Personalized allocation with The Estate. Global stocks, ETFs, T-Bills and crypto, with streamlined onchain execution in one place."
                }
              </p>
            </div>
          </div>
          <div className="partners" aria-label="Ecosystem partners">
            <div className="track" id="partTrack" />
          </div>
        </section>
        <section className="sec panel" id="markets">
          <div className="wrap">
            <div className="sec-head">
              <div className="rx">
                <p className="label">{"Access global markets"}</p>
                <h2 className="h2">
                  {"One account."}
                  <br />
                  {"Every market."}
                </h2>
              </div>
              <p className="lead rx">
                {
                  "Tokenized U.S. stocks and ETFs, crypto spot and perpetuals, and a portfolio that tracks itself."
                }
              </p>
            </div>
            <div className="cards mcar">
              <article className="fcard rc">
                <div className="vis" aria-hidden="true">
                  <div className="chiprows" id="chipRows" />
                </div>
                <div className="ftext">
                  <span className="n">{"01"}</span>
                  <h3>{"Discover opportunities"}</h3>
                  <p>
                    {
                      "Access tokenized U.S. stocks and ETFs, including the full S&P 500. Plus crypto spot and perpetuals, all in one place."
                    }
                  </p>
                </div>
              </article>
              <article className="fcard rc">
                <div className="vis" aria-hidden="true">
                  <div className="dash" id="dash">
                    <div className="top">
                      <div>
                        <div className="pv">
                          {"Portfolio value "}
                          <svg
                            className="ic"
                            viewBox="0 0 256 256"
                            aria-hidden="true"
                          >
                            <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                          </svg>
                        </div>
                        <div className="val" id="pval">
                          {"$0.00"}
                        </div>
                        <div className="pnl">
                          <span id="ppnl">{"+$31,204.18 (+14.9%)"}</span>
                          <span>
                            {"PNL Report "}
                            <svg
                              className="ic"
                              viewBox="0 0 256 256"
                              aria-hidden="true"
                            >
                              <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <div className="add">
                        <svg
                          className="ic"
                          viewBox="0 0 256 256"
                          aria-hidden="true"
                        >
                          <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
                        </svg>
                      </div>
                    </div>
                    <svg
                      className="ch"
                      viewBox="0 0 307 61"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="gArea" x1="0" x2="0" y1="0" y2="1">
                          <stop
                            offset="0"
                            stopColor="#0ECB81"
                            stopOpacity=".22"
                          />
                          <stop
                            offset="1"
                            stopColor="#0ECB81"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <path id="chArea" fill="url(#gArea)" d="" />
                      <path
                        id="chLine"
                        fill="none"
                        stroke="#0ECB81"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                        d=""
                      />
                      <circle
                        id="chRing"
                        r="9"
                        fill="none"
                        stroke="#0ECB81"
                        strokeWidth="2"
                        opacity=".2"
                      />
                      <circle
                        id="chDot"
                        r="5"
                        fill="#0B0E11"
                        stroke="#0ECB81"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="tabs" id="tabs">
                      <span>{"1D"}</span>
                      <span>{"1W"}</span>
                      <span className="on">{"1M"}</span>
                      <span>{"3M"}</span>
                      <span>{"1Y"}</span>
                      <span>{"All"}</span>
                    </div>
                    <div className="abar" id="abar">
                      <i style={{ width: "112px", background: "#0034A2" }} />
                      <i style={{ width: "93px", background: "#0053FF" }} />
                      <i style={{ width: "53px", background: "#6C9BFF" }} />
                      <i style={{ width: "23px", background: "#B7CEFF" }} />
                      <i style={{ width: "15px", background: "#00F0FF" }} />
                    </div>
                    <div className="leg">
                      <span>
                        <i style={{ background: "#0034A2" }} />
                        {"Estates 39%"}
                      </span>
                      <span>
                        <i style={{ background: "#0053FF" }} />
                        {"Stocks 31%"}
                      </span>
                      <span>
                        <i style={{ background: "#6C9BFF" }} />
                        {"Crypto 17%"}
                      </span>
                      <span>
                        <i style={{ background: "#B7CEFF" }} />
                        {"Stablecoin 5%"}
                      </span>
                      <span>
                        <i style={{ background: "#00F0FF" }} />
                        {"Bitget 7%"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ftext">
                  <span className="n">{"02"}</span>
                  <h3>{"Track performance"}</h3>
                  <p>
                    {
                      "Monitor your portfolio in real time. Clear insights. No spreadsheets. No guesswork."
                    }
                  </p>
                </div>
              </article>
              <article className="fcard rc" id="estate">
                <div className="vis" aria-hidden="true">
                  <div className="mini" id="mini">
                    <div className="mp">
                      <svg viewBox="0 0 137 137" id="miniSvg" />
                      <div className="c">
                        <b>{"From $1"}</b>
                        <span>{"Start your estate"}</span>
                      </div>
                    </div>
                    <div className="rows" id="miniRows" />
                  </div>
                </div>
                <div className="ftext">
                  <span className="n">{"03"}</span>
                  <h3>{"The Estate"}</h3>
                  <p>
                    {
                      "Onchain personalized portfolio management with tailored asset allocation for better diversification and seamless execution."
                    }
                  </p>
                </div>
              </article>
            </div>
            <div className="cnav">
              <button className="cb" aria-label="Previous">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                </svg>
              </button>
              <button className="cb" aria-label="Next">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section className="always panel" id="always">
          <div className="wrap">
            <div className="big">
              <div className="txt rx">
                <p className="label">{"Your money, your rules"}</p>
                <h2 className="h2">
                  {"Your money doesn’t sleep."}
                  <br />
                  {"Neither does Eldora."}
                </h2>
                <p className="lead">
                  {
                    "Trade at midnight. Exit on a Sunday. Earn yield while you sleep. No business hours. No broker required."
                  }
                </p>
              </div>
              <div className="clockbox rx" aria-hidden="true">
                <video
                  autoPlay={true}
                  muted={true}
                  loop={true}
                  playsInline={true}
                  preload="auto"
                  poster={clockPoster}
                  style={alphaMaskStyle(clockPoster)}
                >
                  <source
                    src={siteAsset("eldora-clock-engraved-alpha.webm")}
                    type="video/webm"
                  />
                </video>
              </div>
            </div>
            <div className="cards k mcar">
              <article className="fcard rc">
                <div className="vis l" aria-hidden="true">
                  <div className="map">
                    <svg id="mapSvg" viewBox="0 0 900 410" />
                  </div>
                </div>
                <div className="ftext">
                  <h3>{"No geography"}</h3>
                  <p>
                    {
                      "Buy $NVDA from Vietnam, Indonesia, or anywhere across 85+ countries with the same access and the same price."
                    }
                  </p>
                </div>
              </article>
              <article className="fcard rc">
                <div className="vis l" aria-hidden="true">
                  <div className="settle" id="settle">
                    <svg viewBox="0 0 224 224">
                      <circle
                        cx="112"
                        cy="112"
                        r="103"
                        fill="none"
                        stroke="#EAECEF"
                        strokeWidth="18"
                      />
                      <circle
                        id="setArc"
                        cx="112"
                        cy="112"
                        r="103"
                        fill="none"
                        stroke="#1A5CE6"
                        strokeWidth="18"
                        strokeLinecap="round"
                        strokeDasharray="647.2"
                        strokeDashoffset="647.2"
                      />
                    </svg>
                    <div className="lbl">
                      <b id="setT">{"0.0s"}</b>
                      <span id="setS">{"Settling..."}</span>
                    </div>
                  </div>
                </div>
                <div className="ftext">
                  <h3>{"3-second settlement"}</h3>
                  <p>
                    {"Trades settle onchain in seconds, not business days."}
                  </p>
                </div>
              </article>
              <article className="fcard rc">
                <div className="vis l" aria-hidden="true">
                  <div className="dollar">{"$1"}</div>
                  <div className="stack" id="stack" />
                </div>
                <div className="ftext">
                  <h3>{"$1 minimum"}</h3>
                  <p>
                    {
                      "Start from $1. Add more anytime. No lock-up. No minimum hold period."
                    }
                  </p>
                  <div
                    className="chains"
                    id="chains"
                    aria-label="Supported networks"
                  >
                    <img src={siteAsset("logo-n-eth.webp")} alt="Ethereum" />
                    <img src={siteAsset("logo-n-base.webp")} alt="Base" />
                    <img src={siteAsset("logo-n-polygon.webp")} alt="Polygon" />
                    <img src={siteAsset("logo-n-arb.webp")} alt="Arbitrum" />
                    <img src={siteAsset("logo-n-bnb.webp")} alt="BNB Chain" />
                  </div>
                </div>
              </article>
            </div>
            <div className="cnav">
              <button className="cb" aria-label="Previous">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                </svg>
              </button>
              <button className="cb" aria-label="Next">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section className="sec panel" id="pricing">
          <div className="wrap">
            <div className="sec-head">
              <div className="rx">
                <p className="label">{"Portfolio intelligence"}</p>
                <h2 className="h2">
                  <span className="d-only">{"From data to decisions."}</span>
                  <span className="m-only">{"Observer. Analyst. Edge."}</span>
                </h2>
              </div>
              <p className="lead rx">
                <span className="d-only">
                  {
                    "Live Bloomberg, CNBC, Fear & Greed, real-time prices and AI market insights, all in one dashboard."
                  }
                </span>
                <span className="m-only serif">
                  {
                    "Start free. Upgrade when you're ready to move from watching markets to beating them."
                  }
                </span>
              </p>
            </div>
            <div className="plans mcar">
              <div className="plan rc">
                <div>
                  <div className="t">
                    <h3>{"Observer"}</h3>
                  </div>
                  <div className="sub">{"Free market headquarters"}</div>
                </div>
                <div>
                  <div className="price">
                    <b>{"Free"}</b>
                  </div>
                  <div className="note">{"No credit card. No expiry."}</div>
                </div>
                <a className="cta g" href="https://app.eldora.do/">
                  {"Start Free"}
                </a>
                <div>
                  <p className="ev">{"Everything you need to stay informed"}</p>
                  <ul style={{ marginTop: "22px" }}>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                      </svg>
                      {"Live Market TV"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                      </svg>
                      {"Crypto Market Pulse"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                      </svg>
                      {"Real-Time Market Dashboard"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                      </svg>
                      {"Economic & IPO Calendar"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
                      </svg>
                      {"Financial & Crypto News Feed"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="plan pop rc" id="planPop">
                <div>
                  <div className="t">
                    <h3>{"Analyst"}</h3>
                    <span className="badge b">
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0L85.91,128.74l-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80ZM128,40a12,12,0,1,1-12,12A12,12,0,0,1,128,40ZM24,80A12,12,0,1,1,36,92,12,12,0,0,1,24,80ZM220,92a12,12,0,1,1,12-12A12,12,0,0,1,220,92Z" />
                      </svg>
                      {"Popular"}
                    </span>
                  </div>
                  <div className="sub">{"Full data for active traders"}</div>
                </div>
                <div className="pr">
                  <div>
                    <div className="price">
                      <b data-n="19">{"$19"}</b>
                      <span>{"/ month"}</span>
                    </div>
                    <div className="note">{"Buy 1 get 1 · New users only"}</div>
                  </div>
                  <span className="bd">
                    <svg
                      className="ic"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
                    </svg>
                    {"Benefit Detail"}
                  </span>
                </div>
                <a className="cta b" href="https://app.eldora.do/">
                  {"Unlock Full Analysis"}
                </a>
                <div>
                  <p className="ev">
                    {"Everything you need to make better trades"}
                  </p>
                  <ul style={{ marginTop: "22px" }}>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
                      </svg>
                      {"AI Earnings Summaries"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z" />
                      </svg>
                      {"Advanced Stock Analysis"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z" />
                      </svg>
                      {"Macro Intelligence Dashboard"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" />
                      </svg>
                      {"Unlimited Alerts & Watchlists"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
                      </svg>
                      {"Weekly AI Market Brief"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="plan rc">
                <div>
                  <div className="t">
                    <h3>{"Edge"}</h3>
                    <span className="badge g">
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" />
                      </svg>
                      {"Coming August · Early Offer!"}
                    </span>
                  </div>
                  <div className="sub">{"Maximum alpha"}</div>
                </div>
                <div className="pr">
                  <div>
                    <div className="price">
                      <b data-n="29">{"$29"}</b>
                      <span>{"/ month"}</span>
                    </div>
                    <div className="note">{"Buy 1 get 1 · New users only"}</div>
                  </div>
                  <span className="bd">
                    <svg
                      className="ic"
                      viewBox="0 0 256 256"
                      aria-hidden="true"
                    >
                      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
                    </svg>
                    {"Benefit Detail"}
                  </span>
                </div>
                <a className="cta d" href="https://app.eldora.do/">
                  {"Get Early Access"}
                </a>
                <div>
                  <p className="ev">{"Everything you need to gain an edge"}</p>
                  <ul style={{ marginTop: "22px" }}>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
                      </svg>
                      {"AI Earnings Summaries"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M128,24a8,8,0,0,0-8,8V88a8,8,0,0,0,8,8,32,32,0,1,1-27.72,16,8,8,0,0,0-2.93-10.93l-48.5-28A8,8,0,0,0,37.92,76,104,104,0,1,0,128,24ZM48.09,91.1,83,111.26A48.09,48.09,0,0,0,80,128c0,1.53.08,3,.22,4.52L41.28,143A88.16,88.16,0,0,1,48.09,91.1Zm-2.67,67.31,39-10.44A48.1,48.1,0,0,0,120,175.32v40.31A88.2,88.2,0,0,1,45.42,158.41ZM136,215.63V175.32a48,48,0,0,0,0-94.65V40.36a88,88,0,0,1,0,175.27Z" />
                      </svg>
                      {"Portfolio Risk Simulator"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z" />
                      </svg>
                      {"Correlation Matrix"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" />
                      </svg>
                      {"Trading View + AI Deep Research"}
                    </li>
                    <li>
                      <svg
                        className="ic"
                        viewBox="0 0 256 256"
                        aria-hidden="true"
                      >
                        <path d="M58.34,101.66l-32-32a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,69.66,37.66L43.31,64,69.66,90.34a8,8,0,0,1-11.32,11.32Zm40,0a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0,0-11.32l-32-32A8,8,0,0,0,98.34,37.66L124.69,64,98.34,90.34A8,8,0,0,0,98.34,101.66ZM200,40H176a8,8,0,0,0,0,16h24V200H56V136a8,8,0,0,0-16,0v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Z" />
                      </svg>
                      {"API & Priority Support"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="cnav">
              <button className="cb" aria-label="Previous">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                </svg>
              </button>
              <button className="cb" aria-label="Next">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section className="team panel" id="team">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: "48px" }}>
              <div className="rx">
                <p className="label">{"Our team"}</p>
                <h2 className="h2">
                  {"The people"}
                  <br />
                  {"behind Eldora."}
                </h2>
              </div>
            </div>
          </div>
          <div className="team-row">
            <div className="track" id="teamTrack" />
          </div>
          <div className="wrap">
            <div className="mcar" id="teamCar" />
            <div className="cnav">
              <button className="cb" aria-label="Previous">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                </svg>
              </button>
              <button className="cb" aria-label="Next">
                <svg className="ic" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <span id="faq" />
      </main>

      <footer>
        <div className="wrap">
          <div className="ft">
            <p className="tagline rx">
              {
                "Onchain personalized portfolio management. Tailored asset allocation, diversified global assets, and streamlined execution in one place."
              }
            </p>
            <div className="fcols">
              <div>
                <h5>{"Quick Links"}</h5>
                <a href="#why">{"About Us"}</a>
                <a href="#estate">{"How It Works"}</a>
                <a href="/help">{"Documentation"}</a>
                <a href="/help">{"Help Centre"}</a>
              </div>
              <div>
                <h5>{"Legal"}</h5>
                <a href="/eldora#terms">{"Terms of Service"}</a>
                <a href="/eldora#policy">{"Privacy Policy"}</a>
                <a href="/eldora#legal">
                  {"Risk Disclosure"}
                  <br />
                  {"Statement"}
                </a>
              </div>
              <div>
                <h5>{"Community"}</h5>
                <div className="soc">
                  <a href="https://x.com/eldoraglobal" aria-label="X">
                    <img src={siteAsset("social-s1.svg")} alt="" />
                  </a>
                  <a href="https://discord.gg/YhbyU5g64Y" aria-label="Discord">
                    <img src={siteAsset("social-s2.svg")} alt="" />
                  </a>
                  <a href="https://t.me/Eldoracommunity" aria-label="Telegram">
                    <img src={siteAsset("social-s3.svg")} alt="" />
                  </a>{" "}
                  <a
                    href="https://www.linkedin.com/company/eldora-rwa/"
                    aria-label="LinkedIn"
                  >
                    <img src={siteAsset("social-s4.svg")} alt="" />
                  </a>
                  <a
                    href="https://substack.com/@eldoraglobal"
                    aria-label="Substack"
                  >
                    <img src={siteAsset("social-s5.svg")} alt="" />
                  </a>
                  <a
                    href="https://www.youtube.com/@eldoraglobal"
                    aria-label="YouTube"
                  >
                    <img src={siteAsset("social-s6.svg")} alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="fmeta">
            <span>{"WeWorld Development AG"}</span>
            <span>{"DUNS: 480614187"}</span>
            <span>{"Address: Bahnhofstrasse 11, Wollerau"}</span>
            <span>{"Contact Us: contact@eldora.do"}</span>
          </div>
        </div>
        <div className="wordmark">
          <img id="wordmark" src={siteAsset("footer-wordmark.svg")} alt="" />
        </div>
      </footer>
    </>
  );
}

