import { IconLogo, IconPlus, IconSearch, IconShell } from "./Icons";
import { shells } from "../lib/format";

interface Props {
  balance: number;
  onFaucet: () => void;
  query: string;
  onQuery: (q: string) => void;
}

export default function Header({ balance, onFaucet, query, onQuery }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-abyss-950/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-3 sm:gap-5">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-aqua-400/40 bg-aqua-400/10 text-aqua-400 transition-all duration-300 group-hover:bg-aqua-400/25 group-hover:shadow-[0_0_24px_rgba(53,224,194,0.35)]">
            <IconLogo className="h-5.5 w-5.5" />
          </span>
          <span className="font-display text-[1.35rem] font-extrabold leading-none tracking-tight">
            Prophe<span className="text-aqua-400">sea</span>
          </span>
        </a>

        <div className="relative hidden max-w-md flex-1 sm:block">
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search the future… “fed”, “world cup”, “gpt”"
            className="w-full rounded-full border border-line bg-abyss-800/70 py-2.5 pl-10 pr-4 text-sm text-foam placeholder-mist/70 outline-none transition-all duration-300 focus:border-aqua-400/60 focus:bg-abyss-800 focus:ring-2 focus:ring-aqua-400/20"
          />
        </div>

        <nav className="ml-auto hidden items-center gap-5 text-sm font-semibold text-mist lg:flex">
          <a href="#markets" className="transition-colors hover:text-foam">Markets</a>
          <a href="#leaderboard" className="transition-colors hover:text-foam">Tide table</a>
          <a href="#how" className="transition-colors hover:text-foam">How it plays</a>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <div
            className="flex items-center gap-2 rounded-full border border-line bg-abyss-800/80 py-1.5 pl-3 pr-2"
            title="Your shell balance — play-money only"
          >
            <IconShell className="h-4.5 w-4.5 text-gold-400" />
            <span key={balance} className="num pop inline-block text-sm font-semibold text-foam">
              {shells(balance)}
            </span>
            <button
              onClick={onFaucet}
              className="group flex items-center gap-1 rounded-full border border-gold-400/40 bg-gold-400/10 px-2.5 py-1 text-xs font-bold text-gold-400 transition-all duration-200 hover:-translate-y-px hover:bg-gold-400/25 hover:shadow-[0_4px_16px_rgba(244,201,104,0.25)] active:translate-y-0"
            >
              <IconPlus className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
              1,000
            </button>
          </div>
          <div
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-aqua-400 to-abyss-600 font-display text-sm font-extrabold text-abyss-950 ring-2 ring-aqua-400/30"
            title="Captain Anonymous · no account needed"
          >
            C
          </div>
        </div>
      </div>
    </header>
  );
}
