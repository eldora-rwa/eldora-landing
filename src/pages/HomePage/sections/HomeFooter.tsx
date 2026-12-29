import { Link } from "react-router";
import { businessWaitlist, demoLink } from "../business/links";
import { siteAsset } from "@/assets/siteAssets";

const socialLinks = [
  ["X", "social-s1.svg", "https://x.com/eldoraglobal"],
  ["Discord", "social-s2.svg", "https://discord.gg/YhbyU5g64Y"],
  ["Telegram", "social-s3.svg", "https://t.me/Eldoracommunity"],
  ["LinkedIn", "social-s4.svg", "https://www.linkedin.com/company/eldora-rwa/"],
  ["Substack", "social-s5.svg", "https://substack.com/@eldoraglobal"],
  ["YouTube", "social-s6.svg", "https://www.youtube.com/@eldoraglobal"],
] as const;
export function HomeFooter({ business }: { business: boolean }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <div className="wordmark" role="img" aria-label="Eldora" />
            <p className="about">
              {business
                ? "Receive, invest, grow and pay, without ever handing over your funds."
                : "Onchain personalized portfolio management. Tailored asset allocation, diversified global assets, and streamlined execution in one place."}
            </p>
            <div className="stores">
              <a
                className="store"
                href="https://play.google.com/store/apps/details?id=do.eldora.app&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={
                    business
                      ? "/v4/business/badges/google-play.svg"
                      : "/v4/badge-gplay.png"
                  }
                  alt="Google Play"
                  loading="lazy"
                />
              </a>
              {business && (
                <span className="store">
                  <img
                    src="/v4/business/badges/app-store.svg"
                    alt="App Store"
                    loading="lazy"
                  />
                </span>
              )}
            </div>
          </div>
          <div>
            <h5>Quick Links</h5>
            <ul>
              {business ? (
                <>
                  <li>
                    <Link to="/">Eldora Personal</Link>
                  </li>
                  <li>
                    <a href="#top">Eldora Business</a>
                  </li>
                  <li>
                    <a href={demoLink}>Talk to sales</a>
                  </li>
                  <li>
                    <a href={businessWaitlist}>Join the Waitlist</a>
                  </li>
                  <li>
                    <a href="/help">Help Center</a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a href="#team">About Us</a>
                  </li>
                  <li>
                    <a href="#account">Eldora Account</a>
                  </li>
                  <li>
                    <Link to="/?tab=business">Eldora Business</Link>
                  </li>
                  <li>
                    <a href="/waitlist">Join Waitlist</a>
                  </li>
                  <li>
                    <a href="/help">Help Centre</a>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h5>Legal</h5>
            <ul>
              <li>
                <a href="/eldora#terms">Terms of Service</a>
              </li>
              <li>
                <a href="/eldora#policy">Privacy Policy</a>
              </li>
              <li>
                <a href="/eldora#legal">Risk Disclosure</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Community</h5>
            <div className="social">
              {socialLinks.map(([label, image, href]) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={siteAsset(image)} alt="" />
                </a>
              ))}
            </div>
          </div>
        </div>
        {business && (
          <p className="disclaimer">
            Eldora is a technology platform, not a bank, and does not take
            deposits.
          </p>
        )}
        <div className="legal">
          <span>WeWorld Development AG</span>
          <span>DUNS: 480614187</span>
          <span>Address: Bahnhofstrasse 11, Wollerau</span>
          <span>
            Contact Us: <a href="mailto:contact@eldora.do">contact@eldora.do</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
