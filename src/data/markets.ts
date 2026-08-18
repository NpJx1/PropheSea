import { clamp, mulberry32 } from "../lib/format";

export type Side = "YES" | "NO";

export type CatId =
  | "politics"
  | "crypto"
  | "economics"
  | "sports"
  | "science"
  | "tech"
  | "culture"
  | "climate";

export interface Market {
  id: string;
  q: string;
  cat: CatId;
  prob: number; // % chance of YES
  change: number; // last tick delta
  vol: number; // shells traded
  liq: number;
  traders: number;
  ends: number; // timestamp
  hist: number[];
}

export interface Position {
  marketId: string;
  side: Side;
  shares: number;
  spent: number;
}

export interface Trade {
  id: number;
  user: string;
  side: Side;
  qty: number;
  price: number;
  q: string;
}

export interface Leader {
  handle: string;
  tier: string;
  initials: string;
  pnl: number;
  acc: number;
  streak: number;
  grad: [string, string];
}

export const CATEGORIES: { id: CatId | "all"; label: string }[] = [
  { id: "all", label: "All tides" },
  { id: "politics", label: "Politics" },
  { id: "crypto", label: "Crypto" },
  { id: "economics", label: "Economics" },
  { id: "sports", label: "Sports" },
  { id: "science", label: "Science" },
  { id: "tech", label: "Tech" },
  { id: "culture", label: "Culture" },
  { id: "climate", label: "Climate" },
];

export const FEATURED_ID = "btc-150k";

const now = Date.now();
const D = 86_400_000;

function seedWalk(seed: number, end: number, n = 26, jitter = 2.7): number[] {
  const rnd = mulberry32(seed);
  const pts: number[] = [];
  let v = clamp(end + (rnd() * 2 - 1) * jitter * 4, 3, 97);
  for (let i = 0; i < n; i++) {
    const pull = (end - v) * 0.2;
    v = clamp(v + pull + (rnd() * 2 - 1) * jitter, 2, 98);
    pts.push(Math.round(v * 10) / 10);
  }
  pts[n - 1] = end;
  return pts;
}

interface Row {
  id: string;
  q: string;
  cat: CatId;
  prob: number;
  vol: number;
  liq: number;
  traders: number;
  days: number;
}

const rows: Row[] = [
  { id: "btc-150k", q: "Bitcoin closes 2026 above $150,000", cat: "crypto", prob: 59, vol: 12_640_000, liq: 1_820_000, traders: 18_432, days: 236 },
  { id: "fed-june", q: "The Fed cuts rates at the June FOMC meeting", cat: "economics", prob: 62, vol: 4_810_000, liq: 940_000, traders: 9_210, days: 39 },
  { id: "gpt6", q: "OpenAI ships GPT-6 before October", cat: "tech", prob: 47, vol: 3_120_000, liq: 610_000, traders: 7_415, days: 178 },
  { id: "wc-brazil", q: "Brazil reaches the 2026 World Cup final", cat: "sports", prob: 34, vol: 3_410_000, liq: 720_000, traders: 11_208, days: 117 },
  { id: "gov-q3", q: "A US government shutdown stretches into Q3", cat: "politics", prob: 23, vol: 2_930_000, liq: 505_000, traders: 6_120, days: 68 },
  { id: "starship", q: "Starship flies a crewed orbital mission in 2026", cat: "science", prob: 27, vol: 2_140_000, liq: 480_000, traders: 5_310, days: 262 },
  { id: "apple-ar", q: "Apple ships consumer AR glasses this year", cat: "tech", prob: 12, vol: 1_830_000, liq: 390_000, traders: 4_870, days: 201 },
  { id: "heat-26", q: "2026 ends warmer than 2025, globally", cat: "climate", prob: 58, vol: 1_240_000, liq: 310_000, traders: 3_950, days: 291 },
  { id: "india-gdp", q: "India's 2026 GDP growth tops 7%", cat: "economics", prob: 66, vol: 940_000, liq: 260_000, traders: 2_870, days: 255 },
  { id: "swift-tour", q: "Taylor Swift announces a 2027 tour before April", cat: "culture", prob: 55, vol: 890_000, liq: 240_000, traders: 3_320, days: 54 },
  { id: "hurricanes", q: "The 2026 Atlantic season spawns 5+ major hurricanes", cat: "climate", prob: 44, vol: 720_000, liq: 205_000, traders: 2_210, days: 197 },
  { id: "eu-ai", q: "EU AI Act fines pass €1B in 2026", cat: "tech", prob: 18, vol: 640_000, liq: 180_000, traders: 1_980, days: 270 },
  { id: "flippening", q: "Ethereum flips Bitcoin by market cap in 2026", cat: "crypto", prob: 8, vol: 5_620_000, liq: 1_130_000, traders: 12_940, days: 236 },
  { id: "pl-sale", q: "A Premier League club sells for over £2B", cat: "sports", prob: 21, vol: 510_000, liq: 150_000, traders: 1_740, days: 149 },
  { id: "nobel-ai", q: "The 2026 Nobel Peace Prize goes to an AI researcher", cat: "culture", prob: 6, vol: 380_000, liq: 120_000, traders: 1_420, days: 213 },
];

export const MARKETS: Market[] = rows.map((r, i) => {
  const hist = seedWalk(i * 97 + 13, r.prob);
  return {
    ...r,
    change: Math.round((r.prob - hist[hist.length - 2]) * 10) / 10,
    ends: now + r.days * D,
    hist,
  };
});

export const LEADERS: Leader[] = [
  { handle: "@cassandra", tier: "Oracle IV", initials: "CA", pnl: 1_284_500, acc: 71.2, streak: 14, grad: ["#35e0c2", "#0a5c66"] },
  { handle: "@odysseus", tier: "Oracle III", initials: "OD", pnl: 947_200, acc: 68.9, streak: 9, grad: ["#f4c968", "#7e5510"] },
  { handle: "@tidecaller", tier: "Navigator II", initials: "TI", pnl: 731_880, acc: 64.4, streak: 6, grad: ["#ff7a6b", "#7e271f"] },
  { handle: "@kraken_whisper", tier: "Navigator II", initials: "KW", pnl: 655_010, acc: 61.8, streak: 4, grad: ["#6cc4ff", "#1d4e7e"] },
  { handle: "@nautilus", tier: "Diver I", initials: "NA", pnl: 402_350, acc: 58.3, streak: 3, grad: ["#c39bff", "#4a2a7e"] },
];

export const USERNAMES = [
  "salty_sage", "whale_42", "coralgirl", "deepdive_dan", "poseidon_p",
  "moon_mollusk", "tidepool_tom", "abyssal_anna", "kelp_king", "sonar_sam",
  "driftwood_dee", "lagoon_leo",
];

let tradeSeq = 0;

export function makeTrade(rnd: () => number, pool: Market[]): Trade {
  const m = pool[Math.floor(rnd() * pool.length)];
  const side: Side = rnd() > 0.45 ? "YES" : "NO";
  const base = side === "YES" ? m.prob : 100 - m.prob;
  return {
    id: ++tradeSeq,
    user: USERNAMES[Math.floor(rnd() * USERNAMES.length)],
    side,
    qty: (1 + Math.floor(rnd() * 46)) * 10,
    price: Math.round(clamp(base + (rnd() * 6 - 3), 1, 99)),
    q: m.q,
  };
}

const seedRnd = mulberry32(7);
export const INITIAL_TRADES: Trade[] = Array.from({ length: 14 }, () =>
  makeTrade(seedRnd, MARKETS),
);
