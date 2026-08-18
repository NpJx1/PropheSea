import { IconCheck, IconInfo, IconShell, IconX } from "./Icons";

export interface ToastItem {
  id: number;
  msg: string;
  kind: "ok" | "warn";
  delta?: number;
}

export default function Toasts({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[min(92vw,400px)] flex-col gap-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-in pointer-events-auto flex items-center gap-3 rounded-xl border border-line bg-abyss-800/95 px-4 py-3 shadow-[0_16px_44px_rgba(0,0,0,0.55)] backdrop-blur"
        >
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
              t.kind === "ok" ? "bg-aqua-400/15 text-aqua-400" : "bg-gold-400/15 text-gold-400"
            }`}
          >
            {t.kind === "ok" ? <IconCheck className="h-4.5 w-4.5" /> : <IconInfo className="h-4.5 w-4.5" />}
          </span>
          <p className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foam" title={t.msg}>
            {t.msg}
          </p>
          {t.delta !== undefined && (
            <span
              className={`num flex shrink-0 items-center gap-1 text-sm font-bold ${
                t.delta >= 0 ? "text-gold-400" : "text-coral-400"
              }`}
            >
              <IconShell className="h-4 w-4" />
              {t.delta >= 0 ? "+" : ""}
              {t.delta.toLocaleString("en-US")}
            </span>
          )}
          <button
            onClick={() => onDismiss(t.id)}
            className="shrink-0 text-mist transition-colors hover:text-foam"
            aria-label="Dismiss"
          >
            <IconX className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
