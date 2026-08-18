import { LEADERS } from "../data/markets";
import { compact } from "../lib/format";
import { Reveal } from "./Reveal";
import { IconAnchor, IconLogo, IconPlus, IconShell, IconTrophy, IconZap } from "./Icons";

const RANK_TINT = ["text-gold-400", "text-[#c9d8e0]", "text-[#d9975a]"];

export function Leaderboard({ onFaucet }: { onFaucet: () => void }) {
  return (
    <section id="leaderboard" className="wrap scroll-mt-24 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-400">
              Season 07 · The Deep Current
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-[2.6rem]">
              The high-tide table<span className="text-aqua-400">.</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
              Shell profit across every resolved market this season. Accuracy is the share of held calls that
              actually landed.
            </p>
          </Reveal>

          <div className="mt-8 space-y-1">
            {LEADERS.map((l, i) => (
              <Reveal key={l.handle} delay={i * 70}>
                <div className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-4 transition-all duration-200 hover:bg-abyss-800/50">
                  <span className={`num w-7 text-center font-display text-lg font-extrabold ${RANK_TINT[i] ?? "text-mist"}`}>
                    {i + 1}
                  </span>
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-sm font-extrabold text-abyss-950 ring-2 ring-foam/10 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${l.grad[0]}, ${l.grad[1]})` }}
                  >
                    {l.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[15px] font-bold text-foam">{l.handle}</span>
                      <span className="num hidden rounded-full border border-line bg-abyss-800 px-2 py-0.5 text-[10px] font-semibold text-mist sm:block">
                        {l.tier}
                      </span>
                    </span>
                    <span className="mt-1.5 flex items-center gap-2">
                      <span className="h-1.5 w-full max-w-[180px] overflow-hidden rounded-full bg-abyss-700">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-[width] duration-700"
                          style={{ width: `${l.acc}%` }}
                        />
                      </span>
                      <span className="num text-xs text-mist">{l.acc}% acc</span>
                    </span>
                  </span>
                  <span className="num hidden items-center gap-1 rounded-full border border-line bg-abyss-800 px-2.5 py-1 text-xs font-bold text-coral-300 md:flex">
                    <IconZap className="h-3.5 w-3.5" />W{l.streak}
                  </span>
                  <span className="num w-24 text-right text-lg font-bold text-aqua-400">+{compact(l.pnl)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={160}>
          <aside className="panel relative overflow-hidden p-6 lg:sticky lg:top-24">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-400/12 blur-2xl" />
            <span className="bob inline-grid h-14 w-14 place-items-center rounded-2xl border border-gold-400/40 bg-gold-400/10 text-gold-400">
              <IconTrophy className="h-7 w-7" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold">Season prizes</h3>
            <ul className="num mt-4 space-y-2.5 text-sm">
              <li className="flex justify-between gap-3">
                <span className="text-mist">1st — Golden Conch</span>
                <span className="font-bold text-gold-400">+250,000 sh</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-mist">2nd — Pearl Circlet</span>
                <span className="font-bold text-foam">+100,000 sh</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-mist">3rd — Kelp Crown</span>
                <span className="font-bold text-foam">+50,000 sh</span>
              </li>
            </ul>
            <p className="mt-4 rounded-lg border border-line bg-abyss-950/50 px-3.5 py-2.5 text-xs leading-relaxed text-mist">
              Top 100 prophets split a <span className="num font-bold text-gold-400">1,000,000-shell</span> reef.
              Prizes paid in shells. Obviously.
            </p>
            <button
              onClick={onFaucet}
              className="num mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-400 py-3 font-display text-[15px] font-extrabold text-abyss-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-[0_12px_32px_-6px_rgba(244,201,104,0.45)] active:translate-y-0"
            >
              <IconPlus className="h-4.5 w-4.5" /> Claim 1,000 shells
            </button>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    t: "Claim your shells",
    d: "Every prophet starts with 2,500 shells and a faucet that never runs dry. Shells are fully synthetic — they can't be deposited, withdrawn, or cashed out. That's the whole trick.",
  },
  {
    n: "02",
    t: "Read the tide",
    d: "Each market is a yes-or-no question about the future, and the odds show what the crowd believes. Buy YES if you think it lands, buy NO if you think it sinks.",
  },
  {
    n: "03",
    t: "Get paid in shells",
    d: "Hold to resolution: every right share pays exactly 1 shell, every wrong share pays nothing. Climb the tide table, stack win streaks, keep your wallet blissfully fictional.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 border-t border-line py-20">
      <div className="wrap">
        <Reveal>
          <div className="relative">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-aqua-400">
              No real money · ever
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-[2.6rem]">
              How Prophesea plays<span className="text-aqua-400">.</span>
            </h2>
            <span className="bob absolute right-0 top-0 hidden rotate-[-7deg] rounded-lg border-2 border-dashed border-coral-400/60 px-4 py-2 font-display text-sm font-extrabold uppercase tracking-[0.18em] text-coral-400 lg:block">
              0% real money
            </span>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative border-t-2 border-line pt-7">
                <span className="stroke-num pointer-events-none absolute -top-10 right-0 select-none font-display text-[5.2rem] font-extrabold leading-none">
                  {s.n}
                </span>
                <h3 className="font-display text-xl font-extrabold">{s.t}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-abyss-900/70">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-aqua-400/40 bg-aqua-400/10 text-aqua-400">
              <IconLogo className="h-5.5 w-5.5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              Prophe<span className="text-aqua-400">sea</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
            The ocean of what-if. Trade opinions on the future, earn shells, lose nothing but your bragging
            rights.
          </p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-mist/70">
            Prophesea is a play-money prediction sandbox. No real currency is accepted, held, or paid out
            anywhere on this site.
          </p>
        </div>
        <nav>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold text-foam/85">
            <li><a href="#top" className="transition-colors hover:text-aqua-400">Featured tide</a></li>
            <li><a href="#markets" className="transition-colors hover:text-aqua-400">Live markets</a></li>
            <li><a href="#leaderboard" className="transition-colors hover:text-aqua-400">High-tide table</a></li>
            <li><a href="#how" className="transition-colors hover:text-aqua-400">How it plays</a></li>
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">The rules of the reef</p>
          <ul className="mt-4 space-y-2.5 text-sm text-mist">
            {[
              "Shells have zero monetary value",
              "No deposits · no withdrawals · no accounts",
              "Every right share pays 1 shell, wrong pays 0",
              "All prophets welcome — no stakes attached",
            ].map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <IconAnchor className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400/70" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-mist">
          <span className="flex items-center gap-2">
            <IconShell className="h-4 w-4 text-gold-400/70" />© 2026 Prophesea — a play-money prediction sandbox.
          </span>
          <span className="num">made at sea level · v0.7 “Deep Current”</span>
        </div>
      </div>
    </footer>
  );
}
