import { useEffect, useState } from "react";
import { CATEGORIES, type Market, type Side } from "../data/markets";
import { AreaChart } from "./Sparkline";
import { CatIcon, IconClock, IconUsers } from "./Icons";
import { cents, compact, countdownParts, shells } from "../lib/format";
import { Reveal } from "./Reveal";

const RANGES = [
  { id: "24H", n: 7 },
  { id: "7D", n: 14 },
  { id: "30D", n: 26 },
];

const COUNT_LABELS = ["days", "hrs", "min", "sec"];

export default function FeaturedMarket({
  m,
  onTrade,
}: {
  m: Market;
  onTrade: (side: Side) => void;
}) {
  const [, setTick] = useState(0);
  const [range, setRange] = useState(2);

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const parts = countdownParts(m.ends);
  const cat = CATEGORIES.find((c) => c.id === m.cat)!;
  const data = m.hist.slice(-RANGES[range].n);
  const lo = Math.min(...m.hist);
  const hi = Math.max(...m.hist);

  return (
    <Reveal>
      <section id="top" className="panel relative overflow-hidden">
        {/* ambient glows + ghost probability */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-aqua-400/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-coral-400/8 blur-3xl" />
        <span
          key={Math.round(m.prob)}
          className="num pop pointer-events-none absolute -right-6 bottom-0 hidden select-none font-display text-[11rem] font-extrabold leading-none text-aqua-400/6 xl:block"
        >
          {Math.round(m.prob)}%
        </span>

        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                </span>
                Featured tide
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-line bg-abyss-800/70 px-3 py-1 text-xs font-semibold text-mist">
                <CatIcon cat={m.cat} className="h-3.5 w-3.5 text-aqua-400" />
                {cat.label}
              </span>
              <span className="num flex items-center gap-1.5 rounded-full border border-line bg-abyss-800/70 px-3 py-1 text-xs text-mist">
                <IconClock className="h-3.5 w-3.5" />
                ends in {parts[0]}d {parts[1]}h
              </span>
            </div>

            <h1 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.06] tracking-tight sm:text-[2.7rem]">
              {m.q}
              <span className="text-aqua-400">?</span>
            </h1>

            <div className="num mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist">
              <span>
                <span className="font-bold text-foam">{compact(m.vol)}</span> shells traded
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span className="flex items-center gap-1.5">
                <IconUsers className="h-4 w-4" />
                {shells(m.traders)} prophets
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span>
                <span className="font-bold text-foam">{compact(m.liq)}</span> liquidity
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-xl border border-line bg-abyss-950/60 px-4 py-3.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
                Resolves in
              </span>
              <span className="flex items-baseline gap-2.5">
                {parts.map((v, i) => (
                  <span key={COUNT_LABELS[i]} className="text-center">
                    <span className="num text-xl font-bold text-foam sm:text-2xl">{v}</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-mist/70">
                      {COUNT_LABELS[i]}
                    </span>
                  </span>
                ))}
              </span>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-7">
              <button
                onClick={() => onTrade("YES")}
                className="group flex items-center justify-between rounded-xl bg-aqua-400 px-5 py-4 font-display text-lg font-extrabold text-abyss-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-aqua-300 hover:shadow-[0_12px_36px_-6px_rgba(53,224,194,0.45)] active:translate-y-0"
              >
                Buy YES
                <span className="num rounded-lg bg-abyss-950/15 px-2.5 py-1 text-base transition-transform duration-200 group-hover:scale-110">
                  {cents(m.prob)}
                </span>
              </button>
              <button
                onClick={() => onTrade("NO")}
                className="group flex items-center justify-between rounded-xl border-2 border-coral-400/60 px-5 py-4 font-display text-lg font-extrabold text-coral-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-coral-400 hover:bg-coral-400 hover:text-abyss-950 hover:shadow-[0_12px_36px_-6px_rgba(255,122,107,0.35)] active:translate-y-0"
              >
                Buy NO
                <span className="num rounded-lg bg-coral-400/10 px-2.5 py-1 text-base transition-colors duration-200 group-hover:bg-abyss-950/15">
                  {cents(100 - m.prob)}
                </span>
              </button>
            </div>
            <p className="mt-3 text-center text-xs text-mist">
              Each share pays <span className="num font-bold text-foam">1 shell</span> if it lands,{" "}
              <span className="num font-bold text-foam">0</span> if it sinks.
            </p>
          </div>

          <div className="flex flex-col rounded-xl border border-line bg-abyss-950/55 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-aqua-400 opacity-60" />
                    <span className="h-2 w-2 rounded-full bg-aqua-400" />
                  </span>
                  YES odds · live
                </p>
                <p className="num mt-2 font-display text-5xl font-extrabold text-aqua-400">
                  {m.prob.toFixed(1)}
                  <span className="text-2xl">%</span>
                  <span
                    className={`ml-3 align-middle text-sm font-bold ${m.change >= 0 ? "text-aqua-400" : "text-coral-400"}`}
                  >
                    {m.change >= 0 ? "▲" : "▼"} {Math.abs(m.change).toFixed(1)}
                  </span>
                </p>
              </div>
              <div className="flex rounded-lg border border-line p-0.5">
                {RANGES.map((r, i) => (
                  <button
                    key={r.id}
                    onClick={() => setRange(i)}
                    className={`num rounded-md px-2.5 py-1 text-[11px] font-bold transition-all duration-200 ${
                      range === i ? "bg-aqua-400/15 text-aqua-400" : "text-mist hover:text-foam"
                    }`}
                  >
                    {r.id}
                  </button>
                ))}
              </div>
            </div>

            <AreaChart key={`${range}-${m.id}`} data={data} uid="featured" w={560} h={230} big className="mt-4 h-48 w-full flex-1 sm:h-56" />

            <div className="num mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-mist">
              <span>
                30d low <span className="font-bold text-coral-300">{lo.toFixed(0)}%</span>
              </span>
              <span className="hidden text-mist/50 sm:block">prophesea oracle feed</span>
              <span>
                30d high <span className="font-bold text-aqua-300">{hi.toFixed(0)}%</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
