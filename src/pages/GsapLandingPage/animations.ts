// GSAP manipulates this page after React has mounted its JSX tree.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteAsset } from "../../assets/siteAssets";
import { CHIPS, PARTNERS, SLEEVES, TEAM, TICKS } from "../../data/landingData";
import ICONS from "../../data/landing/icons.json";
import MAP from "../../data/landing/mapdata.json";

export function initializeLandingPage(root: HTMLElement) {
  let cleanup: (() => void) | undefined;
  const context = gsap.context(() => {
    cleanup = setupLandingPage(root);
  }, root);

  return () => {
    cleanup?.();
    context.revert();
  };
}

function setupLandingPage(root: HTMLElement) {
  const listenerController = new AbortController();
  const intervals = new Set();
  const listen = (target, type, handler, options = {}) =>
    target.addEventListener(type, handler, {
      ...options,
      signal: listenerController.signal,
    });
  const every = (handler, delay) => {
    const id = setInterval(handler, delay);
    intervals.add(id);
    return id;
  };
  let refreshInitHandler = null;
  const $ = (s, r = root) => r.querySelector(s),
    $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const icon = (k) =>
    `<svg class="ic" viewBox="0 0 256 256" aria-hidden="true">${ICONS[k]}</svg>`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasG = typeof gsap !== "undefined";
  if (hasG && typeof ScrollTrigger !== "undefined")
    gsap.registerPlugin(ScrollTrigger);

  /* ---------- data ---------- */
  /* ---------- build DOM ---------- */
  const tkHTML = TICKS.map(([s, p, c, l]) => {
    const up = c[0] === "+";
    return `<div class="tk"><img src="${siteAsset(`logo-${l}.webp`)}" alt="">${s}<span>${p}</span><span class="chg ${up ? "up" : "dn"}">${c}${icon(up ? "trendUp" : "trendDown")}</span></div>`;
  }).join("");
  $("#tickTrack").innerHTML = tkHTML + tkHTML + tkHTML;
  const pHTML = PARTNERS.map(
    ([n, f, c]) => `<img class="${c}" src="${siteAsset(f)}" alt="${n}">`,
  ).join("");
  $("#partTrack").innerHTML = pHTML + pHTML;
  $("#chipRows").innerHTML = CHIPS.map((r) => {
    const h = r
      .map(
        ([t, l]) =>
          `<span class="chip"><img src="${siteAsset(`logo-${l}.webp`)}" alt="">${t}</span>`,
      )
      .join("");
    return `<div class="chiprow">${h}${h}${h}</div>`;
  }).join("");
  const tmHTML = TEAM.map(
    ([n, r, photo, url]) =>
      `<div class="mem"><div class="av"><img src="${photo}" alt="${n}" loading="lazy"><a class="li" href="${url || "#"}" ${url ? 'target="_blank" rel="noopener noreferrer"' : 'aria-hidden="true" tabindex="-1"'} aria-label="${n} on LinkedIn">${icon("linkedin")}</a></div><div><h4>${n}</h4><p>${r}</p></div></div>`,
  ).join("");
  $("#teamTrack").innerHTML = tmHTML + tmHTML.replace(/alt="[^"]+"/g, 'alt=""');
  $("#teamCar").innerHTML = tmHTML.replace(/loading="lazy"/g, "");

  /* donut geometry */
  function arc(cx, cy, R, r, a0, a1) {
    const p = (a, k) => [cx + k * Math.cos(a), cy + k * Math.sin(a)];
    const L = a1 - a0 > Math.PI ? 1 : 0,
      [x0, y0] = p(a0, R),
      [x1, y1] = p(a1, R),
      [x2, y2] = p(a1, r),
      [x3, y3] = p(a0, r);
    return `M${x0} ${y0}A${R} ${R} 0 ${L} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${L} 0 ${x3} ${y3}Z`;
  }
  function buildPie(svg, size, sw, logoSize, host, cls) {
    const c = size / 2,
      R = c,
      r = c * 0.61;
    let a = -Math.PI / 2;
    const mids = [];
    let paths = "";
    SLEEVES.forEach((s, i) => {
      const a1 = a + (s.w / 100) * 2 * Math.PI;
      mids.push((a + a1) / 2);
      paths += `<path class="slice" data-i="${i}" d="${arc(c, c, R, r, a, a1)}" fill="${s.c}" stroke="#fff" stroke-width="${sw}"/>`;
      a = a1;
    });
    svg.innerHTML = `<defs><mask id="m${size}"><circle cx="${c}" cy="${c}" r="${(R + r) / 2}" fill="none" stroke="#fff" stroke-width="${R - r + sw * 2}" stroke-dasharray="${Math.PI * (R + r)}" stroke-dashoffset="${Math.PI * (R + r)}" transform="rotate(-90 ${c} ${c})" class="sweep"/></mask></defs><g mask="url(#m${size})">${paths}</g>`;
    mids.forEach((m, i) => {
      const d = document.createElement("i");
      d.className = cls;
      d.style.left = ((c + R * 0.985 * Math.cos(m)) / size) * 100 + "%";
      d.style.top = ((c + R * 0.985 * Math.sin(m)) / size) * 100 + "%";
      d.style.backgroundImage = `url("${siteAsset(`logo-${SLEEVES[i].lg}.webp`)}")`;
      d.dataset.i = i;
      host.appendChild(d);
    });
    return mids;
  }
  const mids = buildPie($("#pieSvg"), 332, 6, 40, $("#pie"), "lg");
  buildPie($("#miniSvg"), 137, 2.5, 17, $(".mini .mp"), "lgs");
  $("#miniRows").innerHTML = SLEEVES.map(
    (s) =>
      `<div class="row"><i style="background:${s.c}"></i><span class="nm">${s.cat}</span><span class="tr"><u data-w="${s.w}" style="background:${s.c}"></u></span><b data-w="${s.w}">0%</b></div>`,
  ).join("");

  /* map */
  {
    const P = 10,
      r = 3.7;
    let s = "";
    MAP.dots.forEach(
      ([i, j]) =>
        (s += `<circle cx="${i * P + 5}" cy="${j * P + 5}" r="${r}" fill="#B8D1FF"/>`),
    );
    Object.values(MAP.cities).forEach(
      ([i, j]) =>
        (s += `<circle class="hub" cx="${i * P + 5}" cy="${j * P + 5}" r="${r}" fill="#0046FE"/>`),
    );
    $("#mapSvg").innerHTML = s;
  }

  /* $1 stack */
  const COLS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  $("#stack").innerHTML = COLS.map(
    (n, k) =>
      `<div class="col${k % 2 ? " b" : ""}" data-k="${k}"><span class="tip">+$1 · week ${k + 1}</span>${"<i></i>".repeat(n)}</div>`,
  ).join("");

  /* card scale: the 432px card scales to fit narrow screens (390px on a 430px phone, as in the mobile design) */
  const S = () => Math.min(1, (innerWidth - 40) / 432);
  const setScale = () => root.style.setProperty("--s", S());
  setScale();
  listen(window, "resize", setScale);
  const isM = () => innerWidth <= 700;

  /* mobile carousels with prev/next */
  $$(".cnav").forEach((nav) => {
    const car = nav.previousElementSibling;
    const step = () => {
      const c = car.children[0];
      return (
        c.getBoundingClientRect().width +
        parseFloat(getComputedStyle(car).columnGap || 0)
      );
    };
    const [p, n] = $$(".cb", nav);
    const upd = () => {
      p.disabled = car.scrollLeft < 8;
      n.disabled = car.scrollLeft > car.scrollWidth - car.clientWidth - 8;
    };
    listen(p, "click", () =>
      car.scrollBy({ left: -step(), behavior: "smooth" }),
    );
    listen(n, "click", () =>
      car.scrollBy({ left: step(), behavior: "smooth" }),
    );
    listen(car, "scroll", upd, { passive: true });
    listen(window, "resize", upd);
    upd();
  });

  /* run once when an element is really visible (works inside the horizontal carousels too) */
  function whenSeen(el, fn, th = 0.45) {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            io.disconnect();
            fn();
          }
        }),
      { threshold: th },
    );
    io.observe(el);
  }

  /* popup content */
  const pp = {
    dot: $("#ppDot"),
    cat: $("#ppCat"),
    tk: $("#ppTk"),
    nm: $("#ppNm"),
    w: $("#ppW"),
  };
  function fillPopup(i) {
    const s = SLEEVES[i];
    pp.dot.style.background = s.c;
    pp.cat.textContent = s.cat;
    pp.tk.textContent = s.tk;
    pp.nm.textContent = s.nm;
    pp.w.textContent = s.w + "%";
  }
  fillPopup(6);

  if (!hasG) {
    document.documentElement.classList.add("no-gsap");
  } else {
    /* Use native page scrolling. ScrollTrigger listens to the browser's scroll events. */

    /* ---------- 1. nav morph ---------- */
    const shell = $("#navShell");
    const navVals = () => {
      const W = innerWidth,
        pad = W < 1000 ? 20 : Math.min(120, W * 0.0833);
      return {
        a: {
          "--nw": W + "px",
          "--np": pad + "px",
          "--nt": "0px",
          "--nr": "0px",
          "--nb": 0,
        },
        b: {
          "--nw": Math.min(1200, W - 32) + "px",
          "--np": (W < 1000 ? 12 : 32) + "px",
          "--nt": (W < 700 ? 12 : 16) + "px",
          "--nr": "999px",
          "--nb": 1,
        },
      };
    };
    gsap.set(shell, navVals().a);
    let navTween = null;
    const makeNav = () => {
      const v = navVals();
      if (navTween) navTween.kill();
      gsap.set(shell, v.a);
      navTween = gsap.to(shell, {
        ...v.b,
        duration: 0.7,
        ease: "expo.inOut",
        paused: true,
      });
    };
    makeNav();
    ScrollTrigger.create({
      trigger: "#why",
      start: "top 90%",
      onEnter: () => navTween.play(),
      onLeaveBack: () => navTween.reverse(),
    });
    listen(window, "resize", () => {
      const p = navTween.progress();
      makeNav();
      navTween.progress(p);
    });

    /* ---------- hero intro ---------- */
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .from(".hx", { y: 28, opacity: 0, duration: 1.1, stagger: 0.09 })
      .from(
        "#estateWrap",
        {
          y: 80,
          opacity: 0,
          scale: 0.96,
          duration: 1.3,
          onComplete: () => ScrollTrigger.refresh(),
        },
        0.25,
      )
      .from(".ticker", { opacity: 0, y: 20, duration: 1 }, 0.6)
      .to(
        "#pieSvg .sweep",
        { strokeDashoffset: 0, duration: 1.6, ease: "power3.inOut" },
        0.55,
      )
      .from(
        "#pie .lg",
        {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "back.out(2.2)",
          transformOrigin: "50% 50%",
        },
        1.1,
      )
      .fromTo(
        "#popup",
        { autoAlpha: 0, x: -24 },
        { autoAlpha: isM() ? 0 : 1, x: 0, duration: 0.8 },
        1.5,
      )
      .from(
        ".nav-shell > *",
        { opacity: 0, y: -12, duration: 0.8, stagger: 0.06 },
        0.1,
      );
    gsap.set($$("#pieSvg .slice"), { svgOrigin: "166 166" });
    gsap.to("#popup", {
      y: -8,
      duration: 2.6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    /* ---------- 4. pie hover ---------- */
    const slices = $$("#pieSvg .slice"),
      lgs = $$("#pie .lg"),
      popup = $("#popup");
    let morphP = 0,
      resting = true;
    const defaultPop = { left: -178, top: 305 };
    function hoverSlice(i) {
      if (morphP > 0.02) return;
      resting = false;
      if (isM()) gsap.to(popup, { autoAlpha: 1, duration: 0.3 });
      slices.forEach((s, k) => {
        gsap.to(s, {
          scale: k === i ? 1.06 : 1,
          duration: 0.45,
          ease: "expo.out",
        });
        s.classList.toggle("dim", k !== i);
      });
      lgs.forEach((l, k) =>
        gsap.to(l, {
          scale: k === i ? 1.25 : 0.9,
          duration: 0.45,
          ease: "back.out(2)",
        }),
      );
      fillPopup(i);
      const m = mids[i],
        cx = 48 + 166,
        cy = 40 + 166,
        out = 205;
      const x = cx + Math.cos(m) * out,
        y = cy + Math.sin(m) * out;
      let left = Math.cos(m) < 0 ? x - 246 : x,
        top = Math.min(Math.max(y - 74, -40), 380);
      if (isM()) {
        left = 93;
        top = Math.sin(m) < 0 ? 300 : 30;
      }
      gsap.to(popup, {
        left,
        top,
        duration: 0.55,
        ease: "expo.out",
        overwrite: "auto",
      });
      gsap.fromTo(
        "#ppW",
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" },
      );
    }
    function leavePie() {
      if (resting) return;
      resting = true;
      slices.forEach((s) => {
        gsap.to(s, { scale: 1, duration: 0.5, ease: "expo.out" });
        s.classList.remove("dim");
      });
      lgs.forEach((l) => gsap.to(l, { scale: 1, duration: 0.4 }));
      fillPopup(6);
      gsap.to(popup, {
        ...defaultPop,
        autoAlpha: isM() || morphP > 0.02 ? 0 : 1,
        duration: 0.6,
        ease: "expo.out",
      });
    }
    slices.forEach((s, i) => {
      listen(s, "mouseenter", () => hoverSlice(i));
      listen(s, "focus", () => hoverSlice(i));
      listen(s, "click", (e) => {
        e.stopPropagation();
        hoverSlice(i);
      });
    });
    listen($("#pieSvg"), "mouseleave", leavePie);
    listen(root, "click", (e) => {
      if (!e.target.closest(".slice")) leavePie();
    });

    /* ---------- loops (ticker, partners, chips, team) ---------- */
    function loop(track, secs, dir = -1, copies = 2) {
      const tw = gsap.fromTo(
        track,
        { xPercent: dir < 0 ? 0 : -100 / copies },
        {
          xPercent: dir < 0 ? -100 / copies : 0,
          duration: secs,
          ease: "none",
          repeat: -1,
        },
      );
      listen(track.parentElement, "mouseenter", () =>
        gsap.to(tw, { timeScale: 0.15, duration: 0.6 }),
      );
      listen(track.parentElement, "mouseleave", () =>
        gsap.to(tw, { timeScale: 1, duration: 0.6 }),
      );
      if (reduce) tw.pause(0);
      return tw;
    }

    loop($("#tickTrack"), 40, -1, 3);

    /* Refresh the sample ticker from Eldora's public market feed. */
    const localCoinLogos = {
      btc: "btc2",
      eth: "eth",
      sol: "sol",
      xrp: "xrp",
      bnb: "bnb",
      usdc: "usdc",
    };
    const usd = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 6,
    });
    async function refreshCryptoTicker() {
      try {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://api.eldora.dev";
        const response = await fetch(`${apiBaseUrl}/api/crypto/prices?count=50`, {
          headers: { Accept: "application/json" },
          cache: "no-cache",
        });
        if (!response.ok) return;
        const payload = await response.json();
        const coins = (
          Array.isArray(payload?.data)
            ? payload.data
            : Array.isArray(payload)
              ? payload
              : []
        )
          .filter(
            (c) =>
              c &&
              typeof c.symbol === "string" &&
              typeof c.current_price === "number",
          )
          .slice(0, 10);
        if (!coins.length) return;
        const cards = coins.map((coin) => {
          const row = document.createElement("div");
          row.className = "tk";
          const logo = document.createElement("img");
          logo.alt = "";
          logo.loading = "lazy";
          logo.src = localCoinLogos[coin.symbol.toLowerCase()]
            ? siteAsset(`logo-${localCoinLogos[coin.symbol.toLowerCase()]}.webp`)
            : typeof coin.image === "string"
              ? coin.image
              : siteAsset("logo-btc.webp");
          const price = document.createElement("span");
          price.textContent = usd.format(coin.current_price);
          const changeValue = Number(coin.price_change_percentage_24h);
          const change = document.createElement("span");
          change.className = `chg ${changeValue < 0 ? "dn" : "up"}`;
          change.append(
            document.createTextNode(
              `${changeValue > 0 ? "+" : ""}${Number.isFinite(changeValue) ? changeValue.toFixed(2) : "0.00"}%`,
            ),
          );
          change.insertAdjacentHTML(
            "beforeend",
            icon(changeValue < 0 ? "trendDown" : "trendUp"),
          );
          row.append(
            logo,
            document.createTextNode(coin.symbol.toUpperCase()),
            price,
            change,
          );
          return row;
        });
        const track = $("#tickTrack");
        track.replaceChildren(
          ...cards,
          ...cards.map((card) => card.cloneNode(true)),
          ...cards.map((card) => card.cloneNode(true)),
        );
      } catch {
        /* Keep the design's static sample prices when live data is unavailable. */
      }
    }
    refreshCryptoTicker();
    every(refreshCryptoTicker, 60_000);
    loop($("#partTrack"), 38);
    $$(".chiprow").forEach((r, i) => loop(r, 22 + i * 4, i % 2 ? 1 : -1, 3));

    /* ---------- 3. hero card morph into section 2 (desktop and mobile) ---------- */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1001px)", () => {
      const tw = loop($("#teamTrack"), 45);
      return () => tw.kill();
    });
    {
      const wrap = $("#estateWrap"),
        slot = $("#estateSlot"),
        card = $("#estateCard"),
        mover = $("#estateMove");
      const docTop = (el) =>
        el.getBoundingClientRect().top + scrollY - (el === wrap ? 0 : 0);
      const D = () => docTop(slot) - docTop(wrap);
      const endS = () =>
        Math.max(260, docTop(slot) - (innerHeight - 473 * S()) / 2);
      let popHidden = false;
      refreshInitHandler = () => {
        setScale();
        gsap.set(mover, { y: 0 });
      };
      ScrollTrigger.addEventListener("refreshInit", refreshInitHandler);
      const tl = gsap.timeline({
        scrollTrigger: {
          start: 0,
          end: () => endS(),
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            morphP = s.progress;
            if (s.progress > 0.02 && !popHidden) {
              popHidden = true;
              leavePie();
              gsap.to(popup, {
                autoAlpha: 0,
                x: -30,
                duration: 0.3,
                overwrite: "auto",
              });
            }
            if (s.progress <= 0.02 && popHidden) {
              popHidden = false;
              gsap.to(popup, {
                autoAlpha: isM() ? 0 : 1,
                x: 0,
                duration: 0.4,
                overwrite: "auto",
              });
            }
          },
        },
      });
      tl.to(mover, { y: () => D(), ease: "none", duration: 1 }, 0)
        .to(".card-caption", { opacity: 0, duration: 0.15 }, 0.25)
        .to(
          "#pieLayer",
          {
            scale: 0.78,
            rotate: -18,
            opacity: 0,
            duration: 0.32,
            ease: "power2.in",
          },
          0.38,
        )
        .fromTo(
          "#darkLayer",
          { clipPath: "circle(0% at 50% 45%)" },
          {
            clipPath: "circle(80% at 50% 45%)",
            duration: 0.4,
            ease: "power2.out",
          },
          0.5,
        )
        .fromTo(
          "#darkLayer .mac",
          { scale: 1.3, y: 60, rotate: -4 },
          { scale: 1, y: 0, rotate: 0, duration: 0.5, ease: "power2.out" },
          0.5,
        )
        .to(
          card,
          { boxShadow: "0 40px 90px -30px rgba(0,40,162,.55)", duration: 0.4 },
          0.55,
        );
    }

    /* ---------- section text reveals (simple) ---------- */
    $$(".rx").forEach((el) =>
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      }),
    );
    gsap.set(".rc", { y: 60, opacity: 0 });
    ScrollTrigger.batch(".rc", {
      start: "top 90%",
      onEnter: (b) =>
        gsap.to(b, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          overwrite: true,
        }),
    });

    /* ---------- 6. card 2: dashboard ---------- */
    const dash = $("#dash");
    function series(seed, n = 40) {
      let v = 0.55;
      const out = [];
      const rnd = (k) => {
        const x = Math.sin(seed * 99.1 + k * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };
      for (let k = 0; k < n; k++) {
        v += (rnd(k) - 0.42) * 0.12;
        v = Math.min(0.95, Math.max(0.08, v));
        out.push(v);
      }
      out[n - 1] = Math.max(out[n - 1], 0.78);
      return out;
    }
    function pathFrom(vals) {
      const W = 307,
        H = 61,
        n = vals.length;
      const pts = vals.map((v, k) => [(k / (n - 1)) * W, H - v * H]);
      let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
      for (let k = 1; k < n; k++) {
        const [x0, y0] = pts[k - 1],
          [x1, y1] = pts[k],
          mx = (x0 + x1) / 2;
        d += ` C${mx.toFixed(2)} ${y0.toFixed(2)} ${mx.toFixed(2)} ${y1.toFixed(2)} ${x1.toFixed(2)} ${y1.toFixed(2)}`;
      }
      return { d, area: d + ` L${W} ${H} L0 ${H} Z`, end: pts[n - 1] };
    }
    const SER = [1, 2, 3, 4, 5, 6].map((s) => pathFrom(series(s)));
    const chLine = $("#chLine"),
      chArea = $("#chArea"),
      dot = $("#chDot"),
      ring = $("#chRing");
    const setChart = (p) => {
      chLine.setAttribute("d", p.d);
      chArea.setAttribute("d", p.area);
      dot.setAttribute("cx", p.end[0]);
      dot.setAttribute("cy", p.end[1]);
      ring.setAttribute("cx", p.end[0]);
      ring.setAttribute("cy", p.end[1]);
    };
    setChart(SER[2]);
    const LEN = 420;
    gsap.set(chLine, { strokeDasharray: LEN, strokeDashoffset: LEN });
    gsap.set([chArea, dot, ring], { opacity: 0 });
    const VALS = [
      241210.07, 244980.5, 248680.42, 252110.9, 263400.15, 288940.66,
    ];
    const PNL = [
      "+$3,120.44 (+1.3%)",
      "+$9,874.02 (+4.2%)",
      "+$31,204.18 (+14.9%)",
      "+$40,612.70 (+19.2%)",
      "+$66,980.31 (+34.1%)",
      "+$118,406.12 (+69.4%)",
    ];
    const money = (v) =>
      "$" +
      v.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    const pv = $("#pval"),
      pnl = $("#ppnl"),
      cnt = { v: 0 };
    whenSeen(dash, () => {
      {
        const t = gsap.timeline();
        t.to(chLine, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
        })
          .to(chArea, { opacity: 1, duration: 0.8 }, 0.9)
          .to([dot, ring], { opacity: 1, duration: 0.3 }, 1.6)
          .to(
            cnt,
            {
              v: VALS[2],
              duration: 1.8,
              ease: "expo.out",
              onUpdate: () => (pv.textContent = money(cnt.v)),
            },
            0,
          )
          .to(
            "#abar i",
            { scaleX: 1, duration: 0.8, ease: "expo.out", stagger: 0.12 },
            0.6,
          )
          .add(() => {
            gsap.set(chLine, { strokeDasharray: "none" });
            cycleTabs();
          });
        gsap.to(ring, {
          attr: { r: 14 },
          opacity: 0,
          duration: 1.6,
          repeat: -1,
          ease: "sine.out",
        });
      }
    });
    const tabs = $$("#tabs span");
    let tab = 2;
    function goTab(k) {
      tab = k;
      tabs.forEach((t, i) => t.classList.toggle("on", i === k));
      const p = SER[k];
      gsap.to(chLine, { attr: { d: p.d }, duration: 0.9, ease: "expo.inOut" });
      gsap.to(chArea, {
        attr: { d: p.area },
        duration: 0.9,
        ease: "expo.inOut",
      });
      gsap.to([dot, ring], {
        attr: { cx: p.end[0], cy: p.end[1] },
        duration: 0.9,
        ease: "expo.inOut",
      });
      gsap.to(cnt, {
        v: VALS[k],
        duration: 0.9,
        ease: "expo.out",
        onUpdate: () => (pv.textContent = money(cnt.v)),
      });
      pnl.textContent = PNL[k];
    }
    let tabTimer = null;
    function cycleTabs() {
      if (reduce) return;
      clearInterval(tabTimer);
      tabTimer = every(() => goTab((tab + 1) % 6), 2600);
    }
    tabs.forEach((t, i) =>
      listen(t, "mouseenter", () => {
        clearInterval(tabTimer);
        goTab(i);
      }),
    );
    listen(dash, "mouseleave", cycleTabs);

    /* ---------- card 3: mini estate ---------- */
    whenSeen($("#mini"), () => {
      {
        gsap.to("#miniSvg .sweep", {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power3.inOut",
        });
        gsap.from(".mini .lgs", {
          scale: 0,
          duration: 0.5,
          stagger: 0.05,
          delay: 0.7,
          ease: "back.out(2)",
        });
        $$("#miniRows u").forEach((u, k) =>
          gsap.to(u, {
            width: (u.dataset.w / 25) * 100 + "%",
            duration: 1,
            delay: 0.3 + k * 0.07,
            ease: "expo.out",
          }),
        );
        $$("#miniRows b").forEach((b, k) => {
          const o = { v: 0 };
          gsap.to(o, {
            v: +b.dataset.w,
            duration: 1,
            delay: 0.3 + k * 0.07,
            ease: "expo.out",
            onUpdate: () => (b.textContent = Math.round(o.v) + "%"),
          });
        });
      }
    });

    /* gentle rebalance pulse on the mini rows */
    if (!reduce)
      gsap.to("#miniRows .row", {
        backgroundColor: "rgba(0,70,254,.04)",
        duration: 0.5,
        stagger: { each: 0.35, repeat: -1, yoyo: true, repeatDelay: 2.6 },
        delay: 3,
      });

    /* ---------- 7a. map: blinking markets ---------- */
    const mapDots = $$("#mapSvg circle:not(.hub)"),
      hubs = $$("#mapSvg .hub");
    const mapSvg = $("#mapSvg");
    function blink() {
      for (let k = 0; k < 7; k++) {
        const d = mapDots[Math.floor(Math.random() * mapDots.length)];
        gsap.fromTo(
          d,
          { attr: { fill: "#B8D1FF", r: 3.7 } },
          {
            attr: { fill: "#0046FE", r: 4.6 },
            duration: 0.35,
            yoyo: true,
            repeat: 1,
            repeatDelay: 0.4 + Math.random(),
            ease: "sine.inOut",
          },
        );
      }
    }
    function pingHub() {
      const h = hubs[Math.floor(Math.random() * hubs.length)];
      const c = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle",
      );
      c.setAttribute("cx", h.getAttribute("cx"));
      c.setAttribute("cy", h.getAttribute("cy"));
      c.setAttribute("r", 4);
      c.setAttribute("class", "ping");
      c.setAttribute("stroke-width", 2);
      mapSvg.appendChild(c);
      gsap.to(c, {
        attr: { r: 30, "stroke-width": 0.2 },
        opacity: 0,
        duration: 1.8,
        ease: "expo.out",
        onComplete: () => c.remove(),
      });
      gsap.fromTo(
        h,
        { attr: { r: 3.7 } },
        { attr: { r: 6 }, duration: 0.3, yoyo: true, repeat: 1 },
      );
    }
    whenSeen($("#mapSvg"), () => {
      {
        gsap.from(mapDots, {
          opacity: 0,
          duration: 0.5,
          stagger: { each: 0.0012, from: "random" },
        });
        gsap.from(hubs, {
          attr: { r: 0 },
          duration: 0.6,
          stagger: 0.06,
          delay: 0.8,
          ease: "back.out(3)",
        });
        if (!reduce) {
          every(blink, 420);
          every(pingHub, 700);
        }
      }
    });

    /* ---------- 7b. settlement counter ---------- */
    const setArc = $("#setArc"),
      setT = $("#setT"),
      setS = $("#setS"),
      C = 647.2;
    function settleLoop() {
      const o = { t: 0 };
      setS.textContent = "Settling...";
      setT.textContent = "0.0s";
      setArc.style.strokeDashoffset = C;
      gsap
        .timeline({ onComplete: () => gsap.delayedCall(1.6, settleLoop) })
        .to(o, {
          t: 3,
          duration: 3,
          ease: "none",
          onUpdate: () => {
            setT.textContent = o.t.toFixed(1) + "s";
            setArc.style.strokeDashoffset = C * (1 - o.t / 3);
          },
        })
        .add(() => {
          setT.textContent = "3.0s";
          setArc.style.strokeDashoffset = 0;
          setS.textContent = "Settled";
        });
    }
    whenSeen($("#settle"), () =>
      reduce
        ? ((setT.textContent = "3.0s"),
          (setS.textContent = "Settled"),
          (setArc.style.strokeDashoffset = 0))
        : settleLoop(),
    );

    /* ---------- 7c. $1 stack, UI interaction ---------- */
    const cols = $$("#stack .col");
    whenSeen($("#stack"), () => {
      {
        cols.forEach((c, k) =>
          gsap.from(c.querySelectorAll("i"), {
            y: -140,
            opacity: 0,
            duration: 0.7,
            ease: "bounce.out",
            stagger: 0.05,
            delay: k * 0.08,
          }),
        );
        gsap.from("#chains img", {
          x: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(2)",
          delay: 0.6,
        });
        if (!reduce) gsap.delayedCall(2.6, deposit);
      }
    });
    let dk = 0;
    function deposit() {
      const c = cols[dk % cols.length];
      dk++;
      const blocks = c.querySelectorAll("i"),
        top = blocks[blocks.length - 1];
      gsap
        .timeline({ onComplete: () => gsap.delayedCall(0.5, deposit) })
        .fromTo(
          top,
          { y: -90, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "bounce.out" },
        )
        .fromTo(
          c,
          { y: 0 },
          { y: 3, duration: 0.12, yoyo: true, repeat: 1 },
          0.45,
        )
        .fromTo(
          blocks,
          { filter: "brightness(1)" },
          {
            filter: "brightness(1.25)",
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            stagger: 0.02,
          },
          0.5,
        );
    }
    cols.forEach((c) => {
      const tip = c.querySelector(".tip");
      listen(c, "mouseenter", () => {
        gsap.to(c, { y: -10, duration: 0.35, ease: "back.out(2)" });
        gsap.to(tip, { opacity: 1, y: -4, duration: 0.25 });
        if (!c.classList.contains("b"))
          gsap.to(c.querySelectorAll("i"), {
            backgroundColor: "#8DB0FF",
            duration: 0.25,
            stagger: 0.02,
          });
      });
      listen(c, "mouseleave", () => {
        gsap.to(c, { y: 0, duration: 0.4, ease: "expo.out" });
        gsap.to(tip, { opacity: 0, y: 0, duration: 0.2 });
        if (!c.classList.contains("b"))
          gsap.to(c.querySelectorAll("i"), {
            backgroundColor: "#D6E4FD",
            duration: 0.3,
          });
      });
    });

    /* ---------- pricing ---------- */
    const pop = $("#planPop");
    listen(pop, "pointermove", (e) => {
      const r = pop.getBoundingClientRect();
      pop.style.setProperty(
        "--mx",
        ((e.clientX - r.left) / r.width) * 100 + "%",
      );
      pop.style.setProperty(
        "--my",
        ((e.clientY - r.top) / r.height) * 100 + "%",
      );
    });
    listen(pop, "pointerleave", () => {
      gsap.to(pop, { "--mx": "50%", "--my": "0%", duration: 0.8 });
    });
    $$(".price b[data-n]").forEach((b) => {
      const o = { v: 0 },
        n = +b.dataset.n;
      ScrollTrigger.create({
        trigger: b,
        start: "top 90%",
        once: true,
        onEnter: () =>
          gsap.to(o, {
            v: n,
            duration: 1.2,
            ease: "expo.out",
            onUpdate: () => (b.textContent = "$" + Math.round(o.v)),
          }),
      });
    });
    gsap.from(".plan li", {
      x: -12,
      opacity: 0,
      duration: 0.5,
      stagger: 0.03,
      ease: "expo.out",
      scrollTrigger: { trigger: ".plans", start: "top 75%" },
    });

    /* ---------- footer wordmark ---------- */
    gsap.fromTo(
      "#wordmark",
      { yPercent: 100 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "footer",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.6,
        },
      },
    );

    listen(window, "load", () => ScrollTrigger.refresh());
  }
  return () => {
    listenerController.abort();
    intervals.forEach(clearInterval);
    if (refreshInitHandler)
      ScrollTrigger.removeEventListener("refreshInit", refreshInitHandler);
  };
}

