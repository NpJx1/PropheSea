import type { ReactElement, SVGProps } from "react";
import type { CatId } from "../data/markets";

type P = SVGProps<SVGSVGElement>;

const S = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* Prophesea mark: an eye that sees the tide */
export function IconLogo(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M2 12C4.8 6.8 8.6 4.6 12 4.6S19.2 6.8 22 12c-2.8 5.2-6.6 7.4-10 7.4S4.8 17.2 2 12Z" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M9.2 12.6c.9-1.5 1.9-1.5 2.8 0s1.9 1.5 2.8 0" strokeWidth={1.4} />
    </svg>
  );
}

/* Scallop shell — the play-money coin */
export function IconShell(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M12 4 6 16.7a6.9 6.9 0 0 0 12 0L12 4Z" />
      <path d="M12 4v15.5M9.1 8.3l1.2 10.4M14.9 8.3l-1.2 10.4" strokeWidth={1.1} opacity={0.75} />
    </svg>
  );
}

export function IconSearch(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function IconFlame(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M12 3c.6 3-1.6 4.6-2.8 6.3C8 11 7.4 12.6 7.4 14a4.6 4.6 0 0 0 9.2 0c0-1.5-.5-2.7-1.3-3.9-.4 1-.9 1.5-1.8 2 .4-2.6-.4-6-1.5-9.1Z" />
    </svg>
  );
}

export function IconClock(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconChart(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M4 19.5V13M9.3 19.5V6.5M14.6 19.5v-8.8M20 19.5V9.5" />
    </svg>
  );
}

export function IconTrophy(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M8 4h8v6a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5.5H4.5v1.7A3.3 3.3 0 0 0 8 10.5M16 5.5h3.5v1.7A3.3 3.3 0 0 1 16 10.5" />
      <path d="M12 14v3M8.5 20h7M10 17h4v3h-4z" />
    </svg>
  );
}

export function IconUsers(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.8a3.2 3.2 0 0 1 0 5.4M17.6 14.9c1.6.8 2.6 2.4 2.9 4.6" />
    </svg>
  );
}

export function IconX(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconPlus(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconCheck(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconInfo(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 7.8v.2" />
    </svg>
  );
}

export function IconUp(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M4 17 10 11l3.5 3.5L20 8" />
      <path d="M20 13V8h-5" />
    </svg>
  );
}

export function IconDown(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M4 7l6 6 3.5-3.5L20 16" />
      <path d="M20 11v5h-5" />
    </svg>
  );
}

export function IconWave(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M2 9.5c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 15c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2" />
    </svg>
  );
}

export function IconAnchor(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="5.5" r="2.3" />
      <path d="M12 7.8V20M12 20c-4.5 0-7.5-3-8-6.5l2.3 1M12 20c4.5 0 7.5-3 8-6.5l-2.3 1M8.5 10.5h7" />
    </svg>
  );
}

export function IconZap(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5L13 3Z" />
    </svg>
  );
}

export function IconCompass(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  );
}

/* ---- category glyphs ---- */

export function IconLandmark(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="m12 3.5 8 4.5H4l8-4.5ZM5.5 8v7M9.8 8v7M14.2 8v7M18.5 8v7M4 15h16M3 19h18" />
    </svg>
  );
}

export function IconCoin(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 8.5h4a2 2 0 0 1 0 4h-3a2 2 0 0 0 0 4h4M12 6.5v2M12 16.5v2" />
    </svg>
  );
}

export function IconGlobe(p: P) {
  return (
    <svg {...S} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.4 3.7 5.2 3.7 8.5s-1.2 6.1-3.7 8.5c-2.5-2.4-3.7-5.2-3.7-8.5s1.2-6.1 3.7-8.5Z" />
    </svg>
  );
}

export function IconChip(p: P) {
  return (
    <svg {...S} {...p}>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5" />
    </svg>
  );
}

export function IconFlask(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M10 3.5h4M10.5 3.5v5L5.3 17.6A2.4 2.4 0 0 0 7.4 21h9.2a2.4 2.4 0 0 0 2.1-3.4L13.5 8.5v-5" />
      <path d="M7.5 14.5h9" />
    </svg>
  );
}

export function IconCloud(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.6 4.2 4.2 0 0 1 16.8 18H7Z" />
    </svg>
  );
}

export function IconStar(p: P) {
  return (
    <svg {...S} {...p}>
      <path d="m12 3.8 2.4 5 5.4.7-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.7 2.4-5Z" />
    </svg>
  );
}

const CAT_ICONS: Record<CatId | "all", (p: P) => ReactElement> = {
  all: IconWave,
  politics: IconLandmark,
  crypto: IconCoin,
  economics: IconGlobe,
  sports: IconTrophy,
  science: IconFlask,
  tech: IconChip,
  culture: IconStar,
  climate: IconCloud,
};

export function CatIcon({ cat, ...p }: P & { cat: CatId | "all" }) {
  const Cmp = CAT_ICONS[cat];
  return <Cmp {...p} />;
}
