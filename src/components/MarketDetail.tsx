import { useEffect, useState } from "react";
import { CATEGORIES, USERNAMES, type Market, type Side } from "../data/markets";
import { AreaChart } from "./Sparkline";
import { CatIcon, IconClock, IconInfo, IconPlus, IconX } from "./Icons";
import { cents, compact, shells, timeLeft } from "../lib/format";

interface Props {
  m: Market;
  initialSide: Side;
  balance: number;
  onClose: () => void;
  onBuy: (side: Side, stake: number) => boolean;
  onFaucet: () => void;
}

const RANGES = [
  { id: "24H", n: 7 },
  { id: "7D", n: 14 },
  { id: "30D", n: 26 },
];

function holders(id: string): { name: string; pct: number }[] {
  const c = id.split("").reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return [0, 1, 2].map((i) => ({
    name: USERNAMES[(c + i * 3) % USERNAMES.length],
    pct: 16 - i * 4 + ((c >> i) % 5),
  }));
}

export default function MarketDetail({ m, initialSide, balance, onClose, onBuy, onFaucet }: Props) {
  const [side, setSide] = useState<Side>(initialSide);
  const [stake, setStake] = useState(100);
  const [range, setRange] = useState(2);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const price = (side === "YES" ? m.prob : 100 - m.prob) / 100;
  const shares = Math.floor(stake / price);
  const payout = shares;
  const profit = payout - stake;
  const pct = stake > 0 ? (profit / stake) * 100 : 0;
  const short = stake > balance;
  const t = timeLeft(m.ends);
  const cat = CATEGORIES.find((c) => c.id === m.cat)!;
  const data = m.hist.slice(-RANGES[range].n);
  const yes = side === "YES";
  const accent = yes ? "#35e0c2" : "#ff7a6b";

  const submit = () => {
    if (short || shares <= 0) return;
    const ok = onBuy(side, stake);
    if (ok) {
      setFlash(true);
      window.setTimeout(() => setFlash(false), 900);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div className="fade-in absolute inset-0 bg-abyss-950/85 backdrop-blur-sm" onClick={onClose} />
      <div className="modal-up relative max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-abyss-900 p-6 shadow-[0_-20px_80px_rgba(0,0,0,0.6)] sm:rounded-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-abyss-800 text-mist transition-all duration-200 hover:rotate-90 hover:border-coral-400/50 hover:text-coral-400"
          aria-label="Close"
        >
          <IconX className="h-4.5 w-4.5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-10">
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-abyss-800/70 px-3 py-1 text-xs font-semibold text-mist">
            <CatIcon cat={m.cat} className="h-3.5 w-3.5 text-aqua-400" />
            {cat.label}
          </span>
          <span className={`num flex items-center gap-1.5 rounded-full border border-line bg-abyss-800/70 px-3 py-1 text-xs ${t.urgent ? "font-bold text-coral-400" : "text-mist"}`}>
            <IconClock className="h-3.5 w-3.5" />
            {t.label}
          </span>
        </div>

        <h3 className="mt-4 pr-8 font-display text-2xl font-extrabold leading-tight sm:text-[1.9rem]">
          {m.q}
          <span className="text-aqua-400">?</span>
        </h3>

        <div className="mt-5 rounded-xl border border-line bg-abyss-950/60 p-4">
          <div className="flex items-center justify-between">
            <p className="num font-display text-3xl font-extrabold" style={{ color: accent }}>
              {m.prob.toFixed(1)}% <span className="text-sm font-bold text-mist">YES</span>
            </p>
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
          <AreaChart key={`${range}-${m.id}-${side}`} data={data} uid={`detail-${m.id}`} w={640} h={190} big stroke={accent} className="mt-3 h-40 w-full" />
        </div>

        {/* ticket */}
        <div className={`mt-5 rounded-xl border p-5 transition-colors duration-500 ${flash ? "border-aqua-400/70 bg-aqua-400/8" : "border-line bg-abyss-950/60"}`}>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-abyss-900 p-1">
            {(["YES", "NO"] as Side[]).map((s) => {
              const on = side === s;
              const p = (s === "YES" ? m.prob : 100 - m.prob) / 100;
              return (
                <button
                  key={s}
                  onClick={() => setSide(s)}
                  className={`num flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                    on
                      ? s === "YES"
                        ? "bg-aqua-400 text-abyss-950 shadow-[0_6px_20px_-4px_rgba(53,224,194,0.5)]"
                        : "bg-coral-400 text-abyss-950 shadow-[0_6px_20px_-4px_rgba(255,122,107,0.5)]"
                      : "text-mist hover:text-foam"
                  }`}
                >
                  {s} <span className={on ? "opacity-70" : ""}>{Math.round(p * 100)}¢</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="font-semibold text-mist">Stake</span>
            <span className="num text-lg font-bold text-foam">
              {shells(stake)} <span className="text-xs text-mist">shells</span>
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={Math.max(50, Math.min(1000, balance))}
            step={5}
            value={Math.min(stake, Math.max(50, Math.min(1000, balance)))}
            onChange={(e) => setStake(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer"
            style={{ accentColor: accent }}
          />
          <div className="mt-2 flex gap-2">
            {[25, 100, 250, Math.max(50, Math.min(1000, balance))].map((v, i, arr) => (
              <button
                key={i}
                onClick={() => setStake(arr[i])}
                className={`num rounded-md border border-line px-2.5 py-1 text-[11px] font-bold text-mist transition-all duration-200 hover:border-aqua-400/50 hover:text-aqua-400 ${stake === v ? "border-aqua-400/50 text-aqua-400" : ""}`}
              >
                {i === arr.length - 1 ? "MAX" : v}
              </button>
            ))}
          </div>

          <dl className="num mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-mist">Shares {side.toLowerCase()} @ {cents(price * 100)}</dt>
              <dd className="font-bold text-foam">{shells(shares)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mist">Payout if {side.toLowerCase()}</dt>
              <dd className="font-bold text-foam">{shells(payout)} shells</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mist">Net profit</dt>
              <dd className={`font-bold ${profit >= 0 ? "text-aqua-400" : "text-coral-400"}`}>
                {profit >= 0 ? "+" : ""}
                {shells(profit)} ({pct >= 0 ? "+" : ""}
                {pct.toFixed(0)}%)
              </dd>
            </div>
          </dl>

          {short && (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-coral-400/40 bg-coral-400/10 px-3.5 py-2.5 text-xs font-semibold text-coral-300">
              Not enough shells for this stake.
              <button
                onClick={onFaucet}
                className="num flex shrink-0 items-center gap-1 rounded-full bg-gold-400 px-3 py-1.5 font-bold text-abyss-950 transition-transform duration-200 hover:scale-105"
              >
                <IconPlus className="h-3.5 w-3.5" /> 1,000
              </button>
            </div>
          )}

          <button
            onClick={submit}
            disabled={short || shares <= 0}
            className={`mt-4 w-full rounded-xl py-3.5 font-display text-base font-extrabold text-abyss-950 transition-all duration-200 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 ${
              yes
                ? "bg-aqua-400 enabled:hover:shadow-[0_12px_32px_-6px_rgba(53,224,194,0.5)]"
                : "bg-coral-400 enabled:hover:shadow-[0_12px_32px_-6px_rgba(255,122,107,0.5)]"
            }`}
          >
            Buy {shells(shares)} {side} shares · {shells(stake)} shells
          </button>
        </div>

        <div className="num mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Volume", `${compact(m.vol)} sh`],
            ["Liquidity", `${compact(m.liq)} sh`],
            ["Traders", shells(m.traders)],
            ["Closes", t.label],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-abyss-950/50 px-3.5 py-3">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-mist">{k}</p>
              <p className="mt-1 text-sm font-bold text-foam">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">Top holders</p>
          <ul className="mt-3 space-y-2.5">
            {holders(m.id).map((h) => (
              <li key={h.name} className="flex items-center gap-3">
                <span className="num w-32 truncate text-xs font-semibold text-foam/90">{h.name}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-abyss-700">
                  <span className="block h-full rounded-full bg-gradient-to-r from-aqua-500/70 to-aqua-300/70 transition-[width] duration-700" style={{ width: `${h.pct * 2.4}%` }} />
                </span>
                <span className="num w-10 text-right text-xs text-mist">{h.pct}%</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 flex items-start gap-2.5 rounded-lg border border-line bg-abyss-950/50 px-4 py-3 text-xs leading-relaxed text-mist">
          <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
          Resolves via the Prophesea oracle when the clock hits zero. Shells are play-money — no deposits, no
          withdrawals, no real stakes, nothing to lose but your bragging rights.
        </p>
      </div>
    </div>
  );
}
