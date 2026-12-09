import { team as teamMembers } from "@/constants";

export const SLEEVES = [
  {
    cat: "T-Bill / Stable",
    tk: "TBILL_USDC",
    nm: "Tokenized T-Bill, USDC",
    w: 2,
    c: "#DCE6FF",
    lg: "tbill",
  },
  {
    cat: "DeFi credit",
    tk: "SYRUP_USDC",
    nm: "Maple syrupUSDC",
    w: 3,
    c: "#A5B4FC",
    lg: "usdc",
  },
  {
    cat: "US large cap",
    tk: "SPY",
    nm: "State Street SPDR S&P 500 ETF",
    w: 15,
    c: "#6C93FF",
    lg: "spdr",
  },
  {
    cat: "US tech / growth",
    tk: "QQQ",
    nm: "Invesco QQQ Trust",
    w: 20,
    c: "#4373FF",
    lg: "qqq",
  },
  {
    cat: "US small cap",
    tk: "IWM",
    nm: "iShares Russell 2000 ETF",
    w: 5,
    c: "#1F55E6",
    lg: "ishares",
  },
  {
    cat: "US defensive",
    tk: "VYM",
    nm: "Vanguard High Dividend Yield ETF",
    w: 5,
    c: "#1A3A9E",
    lg: "vanguard",
  },
  {
    cat: "Thematic",
    tk: "SMH",
    nm: "VanEck Semiconductor ETF",
    w: 25,
    c: "#0B1B3F",
    lg: "smh",
  },
  {
    cat: "Single name",
    tk: "NVDA",
    nm: "NVIDIA Corporation",
    w: 15,
    c: "#1E40AF",
    lg: "nvda",
  },
  {
    cat: "Crypto",
    tk: "IBIT",
    nm: "iShares Bitcoin Trust ETF",
    w: 10,
    c: "#BCCEFF",
    lg: "ibit",
  },
];
export const TICKS = [
  ["BTC", "$64,334", "+1.13%", "btc2"],
  ["ETH", "$1,904.2", "-1.13%", "eth"],
  ["SPY", "$775.34", "+1.13%", "spdr2"],
  ["NVDA", "$225.34", "-1.13%", "nvda2"],
  ["MSFT", "$485.34", "+1.13%", "msft"],
  ["Gold", "$4,334", "-1.13%", "gold"],
  ["WTI", "$82.75", "+1.13%", "wti"],
];
export const CHIPS = [
  [
    ["BTC", "btc"],
    ["ETH", "eth"],
    ["SOL", "sol"],
    ["XRP", "xrp"],
    ["BNB", "bnb"],
  ],
  [
    ["NVDA", "nvda"],
    ["AAPL", "aapl"],
    ["QQQ", "qqq"],
    ["SPY", "spdr"],
    ["MSFT", "msft"],
    ["AMZN", "amzn"],
  ],
  [
    ["ANT", "ant"],
    ["AVGO", "avgo"],
    ["AMD", "amd"],
    ["GOOGL", "googl"],
    ["TSLA", "tsla"],
  ],
];
export const PARTNERS = [
  ["aave", "aave.svg", ""],
  ["TradingView", "p-tradingview.webp", ""],
  ["Dinari", "p-dinari.webp", ""],
  ["Maple", "p-maple.webp", "s"],
  ["MoonPay", "moonpay.svg", ""],
  ["Morpho", "p-morpho.webp", "s"],
  ["Relay", "p-relay.webp", ""],
  ["Midnight Foundation", "midnight.svg", ""],
  ["Bitget", "p-bitget.webp", ""],
  ["Persona", "p-persona.webp", "s"],
  ["Zerion", "p-zerion.webp", "s"],
];
export const TEAM = teamMembers.map(({ name, position, image, url }) => [
  name,
  position.replace(/\s*\n\s*/g, " "),
  image,
  url ?? "",
]);


