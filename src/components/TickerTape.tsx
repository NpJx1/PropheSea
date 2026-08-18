import type { Trade } from "../data/markets";
import { IconShell } from "./Icons";

function TradeItem({ t }: { t: Trade }) {
  const yes = t.side === "YES";
  return (
    <span className="flex items-center gap-2 whitespace-nowrap py-2.5 text-xs">
      <IconShell className="h-3.5 w-3.5 text-gold-400/70" />
      <span className="num font-semibold text-gold-300">{t.user}</span>
      <span
        className={`num rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${
          yes ? "bg-aqua-400/15 text-aqua-400" : "bg-coral-400/15 text-coral-400"
        }`}
      >
        {t.side}
      </span>
      <span className="num text-foam/90">
        {t.qty} @ {t.price}¢
      </span>
      <span className="max-w-[220px] truncate text-mist">“{t.q}”</span>
    </span>
  );
}

export default function TickerTape({ trades }: { trades: Trade[] }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-7 pr-7" aria-hidden={hidden}>
      {trades.map((t) => (
        <TradeItem key={`${hidden ? "b" : "a"}-${t.id}`} t={t} />
      ))}
    </div>
  );
  return (
    <div className="marquee relative overflow-hidden border-b border-line bg-abyss-900/70">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-abyss-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-abyss-950 to-transparent" />
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
