import { CATEGORIES, type Market, type Side } from "../data/markets";
import { CatIcon, IconClock, IconDown, IconUp, IconUsers } from "./Icons";
import { cents, compact, timeLeft } from "../lib/format";
import { Reveal } from "./Reveal";

interface Props {
  m: Market;
  index: number;
  onOpen: (side?: Side) => void;
}

export default function MarketCard({ m, index, onOpen }: Props) {
  const cat = CATEGORIES.find((c) => c.id === m.cat)!;
  const t = timeLeft(m.ends);
  const up = m.change >= 0;

  return (
    <Reveal delay={(index % 3) * 60} className="h-full">
      <article
        onClick={() => onOpen()}
        className="panel group flex h-full cursor-pointer flex-col gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-aqua-400/45 hover:shadow-[0_18px_44px_-14px_rgba(53,224,194,0.22)]"
      >
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-abyss-800/70 px-2.5 py-1 text-[11px] font-semibold text-mist">
            <CatIcon cat={m.cat} className="h-3.5 w-3.5 text-aqua-400/80" />
            {cat.label}
          </span>
          <span
            className={`num ml-auto flex items-center gap-1 text-xs font-bold ${up ? "text-aqua-400" : "text-coral-400"}`}
            title="Odds movement, last tick"
          >
            {up ? <IconUp className="h-3.5 w-3.5" /> : <IconDown className="h-3.5 w-3.5" />}
            {Math.abs(m.change).toFixed(1)}
          </span>
        </div>

        <h3 className="font-display text-[1.06rem] font-bold leading-snug transition-colors duration-200 group-hover:text-aqua-300">
          {m.q}
          <span className="text-aqua-400/70">?</span>
        </h3>

        <div>
          <div className="flex items-baseline justify-between">
            <p className="num font-display text-3xl font-extrabold text-foam">
              {Math.round(m.prob)}
              <span className="text-lg text-mist">%</span>
            </p>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">yes odds</p>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-abyss-700">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-aqua-500 to-aqua-300 transition-[width] duration-700 ease-out"
              style={{ width: `${m.prob}%` }}
            >
              <span className="absolute inset-y-0 right-0 w-1.5 rounded-r-full bg-foam/80" />
            </div>
          </div>
        </div>

        <div className="num flex items-center gap-3 text-xs text-mist">
          <span>
            <span className="font-bold text-foam/90">{compact(m.vol)}</span> vol
          </span>
          <span className="h-3 w-px bg-line" />
          <span className="flex items-center gap-1">
            <IconUsers className="h-3.5 w-3.5" />
            {compact(m.traders)}
          </span>
          <span className="ml-auto flex items-center gap-1">
            <IconClock className="h-3.5 w-3.5" />
            <span className={t.urgent ? "font-bold text-coral-400" : ""}>{t.label}</span>
          </span>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen("YES");
            }}
            className="num rounded-lg border border-aqua-400/40 bg-aqua-400/6 py-2.5 text-sm font-bold text-aqua-400 transition-all duration-200 hover:border-aqua-400 hover:bg-aqua-400 hover:text-abyss-950 active:scale-[0.98]"
          >
            YES {cents(m.prob)}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen("NO");
            }}
            className="num rounded-lg border border-coral-400/40 bg-coral-400/6 py-2.5 text-sm font-bold text-coral-400 transition-all duration-200 hover:border-coral-400 hover:bg-coral-400 hover:text-abyss-950 active:scale-[0.98]"
          >
            NO {cents(100 - m.prob)}
          </button>
        </div>
      </article>
    </Reveal>
  );
}
