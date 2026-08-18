import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  CATEGORIES,
  FEATURED_ID,
  INITIAL_TRADES,
  MARKETS,
  makeTrade,
  type CatId,
  type Market,
  type Position,
  type Side,
  type Trade,
} from "./data/markets";
import { clamp, compact } from "./lib/format";
import Header from "./components/Header";
import TickerTape from "./components/TickerTape";
import Sidebar, { type LedgerRow } from "./components/Sidebar";
import FeaturedMarket from "./components/FeaturedMarket";
import MarketCard from "./components/MarketCard";
import MarketDetail from "./components/MarketDetail";
import Toasts, { type ToastItem } from "./components/Toasts";
import { Leaderboard, HowItWorks, Footer } from "./components/Sections";
import { Reveal } from "./components/Reveal";
import { IconChart, IconClock, IconFlame, IconSearch, IconWave } from "./components/Icons";

type SortId = "trending" | "volume" | "closing";

const SORTS: { id: SortId; label: string; icon: typeof IconFlame }[] = [
  { id: "trending", label: "Trending", icon: IconFlame },
  { id: "volume", label: "Volume", icon: IconChart },
  { id: "closing", label: "Closing soon", icon: IconClock },
];

function SeaBackground() {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: (i * 53 + 11) % 100,
        size: 5 + ((i * 37) % 22),
        dur: 16 + ((i * 47) % 24),
        delay: -((i * 31) % 24),
        sway: (i % 2 ? 1 : -1) * (18 + ((i * 13) % 44)),
        o: 0.2 + ((i * 17) % 10) / 24,
      })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 85% -10%, rgba(28,201,173,0.13), transparent 60%), radial-gradient(900px 640px at -12% 32%, rgba(26,66,96,0.5), transparent 65%), radial-gradient(820px 520px at 72% 112%, rgba(242,85,74,0.07), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 87px, #35e0c2 88px)" }}
      />
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={
            {
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
              "--sway": `${b.sway}px`,
              "--o": String(b.o),
            } as CSSProperties
          }
        />
      ))}
      <div className="noise absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  );
}

export default function App() {
  const [markets, setMarkets] = useState<Market[]>(MARKETS);
  const [trades, setTrades] = useState<Trade[]>(INITIAL_TRADES);
  const [balance, setBalance] = useState(2500);
  const [positions, setPositions] = useState<Position[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [cat, setCat] = useState<CatId | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("trending");
  const [detail, setDetail] = useState<{ id: string; side: Side } | null>(null);

  const marketsRef = useRef(markets);
  marketsRef.current = markets;

  /* live odds engine — a gentle random walk every few seconds */
  useEffect(() => {
    const t = window.setInterval(() => {
      setMarkets((ms) =>
        ms.map((m) => {
          if (Math.random() > 0.6) return m;
          const drift = (Math.random() * 2 - 1) * 1.7;
          const p = clamp(Math.round((m.prob + drift) * 10) / 10, 2, 98);
          return {
            ...m,
            prob: p,
            change: Math.round((p - m.prob) * 10) / 10,
            vol: m.vol + Math.floor(Math.random() * 14000),
            hist: [...m.hist.slice(-27), p],
          };
        }),
      );
      if (Math.random() < 0.55) {
        setTrades((ts) => [makeTrade(Math.random, marketsRef.current), ...ts].slice(0, 16));
      }
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  const pushToast = (msg: string, kind: "ok" | "warn", delta?: number) => {
    const id = Date.now() + Math.random();
    setToasts((ts) => [...ts.slice(-3), { id, msg, kind, delta }]);
    window.setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 4200);
  };

  const faucet = () => {
    setBalance((b) => b + 1000);
    pushToast("The faucet gushes — 1,000 shells added.", "ok", 1000);
  };

  const featured = markets.find((m) => m.id === FEATURED_ID) ?? markets[0];
  const detailMarket = detail ? markets.find((m) => m.id === detail.id) : undefined;

  const buy = (side: Side, stake: number): boolean => {
    const m = detail ? marketsRef.current.find((x) => x.id === detail.id) : undefined;
    if (!m || stake > balance || stake <= 0) return false;
    const price = (side === "YES" ? m.prob : 100 - m.prob) / 100;
    const shares = Math.floor(stake / price);
    setBalance((b) => b - stake);
    setPositions((ps) => {
      const ex = ps.find((p) => p.marketId === m.id && p.side === side);
      if (ex)
        return ps.map((p) => (p === ex ? { ...p, shares: p.shares + shares, spent: p.spent + stake } : p));
      return [...ps, { marketId: m.id, side, shares, spent: stake }];
    });
    pushToast(`Filled: ${shares} ${side} @ ${Math.round(price * 100)}¢ — ${m.q}`, "ok", -stake);
    return true;
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: markets.length };
    for (const m of markets) c[m.cat] = (c[m.cat] ?? 0) + 1;
    return c;
  }, [markets]);

  const ledger: LedgerRow[] = positions.map((pos) => {
    const market = markets.find((m) => m.id === pos.marketId);
    const price = market ? (pos.side === "YES" ? market.prob : 100 - market.prob) / 100 : 0;
    const value = pos.shares * price;
    return { pos, market, value, pnl: value - pos.spent };
  });

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = markets.filter(
      (m) => (cat === "all" || m.cat === cat) && (q === "" || m.q.toLowerCase().includes(q)),
    );
    if (sort === "volume") list = [...list].sort((a, b) => b.vol - a.vol);
    if (sort === "closing") list = [...list].sort((a, b) => a.ends - b.ends);
    return list;
  }, [markets, cat, query, sort]);

  const totalVol = useMemo(() => markets.reduce((s, m) => s + m.vol, 0), [markets]);
  const totalTraders = useMemo(() => markets.reduce((s, m) => s + m.traders, 0), [markets]);

  return (
    <div className="relative min-h-screen">
      <SeaBackground />
      <div className="relative z-10">
        <Header balance={balance} onFaucet={faucet} query={query} onQuery={setQuery} />
        <TickerTape trades={trades} />

        <div className="wrap grid gap-8 pt-8 lg:grid-cols-[240px_1fr]">
          <Sidebar active={cat} onCat={setCat} counts={counts} ledger={ledger} />

          <main className="min-w-0">
            {/* mobile search + category pills */}
            <div className="relative mb-3 sm:hidden">
              <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the future…"
                className="w-full rounded-full border border-line bg-abyss-800/70 py-2.5 pl-10 pr-4 text-sm text-foam placeholder-mist/70 outline-none transition-all duration-300 focus:border-aqua-400/60 focus:ring-2 focus:ring-aqua-400/20"
              />
            </div>
            <div className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                    cat === c.id
                      ? "border-aqua-400/60 bg-aqua-400/15 text-aqua-400"
                      : "border-line bg-abyss-800/70 text-mist hover:text-foam"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <FeaturedMarket m={featured} onTrade={(side) => setDetail({ id: featured.id, side })} />

            {/* pulse strip */}
            <Reveal className="mt-8">
              <div className="num flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-line py-4 text-sm text-mist">
                <span>
                  <span className="font-bold text-foam">{compact(totalVol)}</span> shells in play
                </span>
                <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-aqua-400 opacity-60" />
                    <span className="h-2 w-2 rounded-full bg-aqua-400" />
                  </span>
                  <span className="font-bold text-foam">{markets.length}</span> live markets
                </span>
                <span>
                  <span className="font-bold text-foam">{compact(totalTraders)}</span> prophets adrift
                </span>
                <span className="ml-auto hidden items-center gap-2 text-xs text-aqua-400/80 md:flex">
                  <IconWave className="h-4 w-4" /> odds drift live, every few seconds
                </span>
              </div>
            </Reveal>

            <section id="markets" className="mt-10 scroll-mt-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-aqua-400">
                      Pick your current
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                      Live markets<span className="text-aqua-400">.</span>
                    </h2>
                  </div>
                  <div className="flex rounded-xl border border-line bg-abyss-900/70 p-1">
                    {SORTS.map((s) => {
                      const Ico = s.icon;
                      const on = sort === s.id;
                      return (
                        <button
                          key={s.id}
                          onClick={() => setSort(s.id)}
                          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                            on ? "bg-aqua-400/15 text-aqua-400" : "text-mist hover:text-foam"
                          }`}
                        >
                          <Ico className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">{s.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              {visible.length === 0 ? (
                <div className="panel mt-6 flex flex-col items-center gap-4 px-6 py-16 text-center">
                  <IconWave className="h-10 w-10 text-mist/50" />
                  <p className="font-display text-xl font-bold">No futures match that search.</p>
                  <p className="max-w-sm text-sm text-mist">
                    The tide came back empty. Try another current or clear your filters.
                  </p>
                  <button
                    onClick={() => {
                      setQuery("");
                      setCat("all");
                    }}
                    className="rounded-full border border-aqua-400/50 bg-aqua-400/10 px-5 py-2 text-sm font-bold text-aqua-400 transition-all duration-200 hover:bg-aqua-400 hover:text-abyss-950"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((m, i) => (
                    <MarketCard
                      key={m.id}
                      m={m}
                      index={i}
                      onOpen={(side) => setDetail({ id: m.id, side: side ?? "YES" })}
                    />
                  ))}
                </div>
              )}
            </section>
          </main>
        </div>

        <Leaderboard onFaucet={faucet} />
        <HowItWorks />
        <Footer />
      </div>

      {detail && detailMarket && (
        <MarketDetail
          key={`${detail.id}-${detail.side}`}
          m={detailMarket}
          initialSide={detail.side}
          balance={balance}
          onClose={() => setDetail(null)}
          onBuy={buy}
          onFaucet={faucet}
        />
      )}
      <Toasts toasts={toasts} onDismiss={(id) => setToasts((ts) => ts.filter((t) => t.id !== id))} />
    </div>
  );
}
