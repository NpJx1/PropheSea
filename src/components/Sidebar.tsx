import { CATEGORIES, type CatId, type Position, type Market, type Side } from "../data/markets";
import { CatIcon, IconAnchor, IconInfo } from "./Icons";
import { shells } from "../lib/format";

export interface LedgerRow {
  pos: Position;
  market?: Market;
  value: number;
  pnl: number;
}

interface Props {
  active: CatId | "all";
  onCat: (c: CatId | "all") => void;
  counts: Record<string, number>;
  ledger: LedgerRow[];
}

function SideChip({ side }: { side: Side }) {
  return (
    <span
      className={`num rounded px-1.5 py-px text-[10px] font-bold ${
        side === "YES" ? "bg-aqua-400/15 text-aqua-400" : "bg-coral-400/15 text-coral-400"
      }`}
    >
      {side}
    </span>
  );
}

export default function Sidebar({ active, onCat, counts, ledger }: Props) {
  const total = ledger.reduce((s, r) => s + r.value, 0);
  const totalPnl = ledger.reduce((s, r) => s + r.pnl, 0);

  return (
    <aside className="sticky top-[5.5rem] hidden h-fit space-y-6 lg:block">
      <nav className="panel p-3">
        <p className="px-3 pb-2 pt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">
          Tides
        </p>
        <ul className="space-y-0.5">
          {CATEGORIES.map((c) => {
            const on = active === c.id;
            return (
              <li key={c.id}>
                <button
                  onClick={() => onCat(c.id)}
                  className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                    on
                      ? "bg-aqua-400/12 text-aqua-400 shadow-[inset_2px_0_0_#35e0c2]"
                      : "text-mist hover:bg-abyss-800/80 hover:text-foam"
                  }`}
                >
                  <CatIcon cat={c.id} className={`h-4.5 w-4.5 transition-transform duration-200 ${on ? "" : "group-hover:scale-110"}`} />
                  {c.label}
                  <span className="num ml-auto text-[11px] text-mist/80">
                    {c.id === "all" ? counts.all : counts[c.id] ?? 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="panel p-4">
        <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">
          <IconAnchor className="h-3.5 w-3.5 text-aqua-400" />
          Your ledger
        </p>
        {ledger.length === 0 ? (
          <p className="mt-3 text-[13px] leading-relaxed text-mist">
            No positions yet. Back a <span className="font-bold text-aqua-400">YES</span> or{" "}
            <span className="font-bold text-coral-400">NO</span> in any market — it costs shells, never money.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {ledger.map((r, i) => (
              <li key={`${r.pos.marketId}-${r.pos.side}-${i}`} className="rounded-lg border border-line bg-abyss-950/50 p-2.5">
                <p className="truncate text-xs font-semibold text-foam/90">{r.market?.q ?? r.pos.marketId}</p>
                <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                  <SideChip side={r.pos.side} />
                  <span className="num text-mist">{r.pos.shares} sh</span>
                  <span className={`num ml-auto font-bold ${r.pnl >= 0 ? "text-aqua-400" : "text-coral-400"}`}>
                    {r.pnl >= 0 ? "+" : ""}
                    {r.pnl.toFixed(0)}
                  </span>
                </div>
              </li>
            ))}
            <li className="flex items-center justify-between border-t border-line pt-2.5 text-xs">
              <span className="font-semibold text-mist">Held value</span>
              <span className="num font-bold text-foam">
                {shells(total)} ·{" "}
                <span className={totalPnl >= 0 ? "text-aqua-400" : "text-coral-400"}>
                  {totalPnl >= 0 ? "+" : ""}
                  {totalPnl.toFixed(0)}
                </span>
              </span>
            </li>
          </ul>
        )}
      </div>

      <div className="panel flex gap-3 p-4">
        <IconInfo className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
        <p className="text-xs leading-relaxed text-mist">
          Every right share pays <span className="num font-bold text-foam">1 shell</span>, every wrong share pays{" "}
          <span className="num font-bold text-foam">0</span>. Shells are 100% synthetic — no deposits, no withdrawals, no
          real stakes.
        </p>
      </div>
    </aside>
  );
}
