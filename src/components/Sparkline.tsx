interface SparkProps {
  data: number[];
  w?: number;
  h?: number;
  stroke?: string;
  uid: string;
  className?: string;
}

function toPoints(data: number[], w: number, h: number, pad = 3) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(1, max - min);
  return data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - pad * 2) + pad;
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as const;
  });
}

export function Sparkline({ data, w = 120, h = 38, stroke = "#35e0c2", uid, className = "" }: SparkProps) {
  const pts = toPoints(data, w, h);
  const line = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `M${pts[0][0]},${h} L${line.replace(/ /g, " L")} L${pts[pts.length - 1][0]},${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.32" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g-${uid})`} className="spark-area" />
      <polyline
        points={line}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="spark-line"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

interface ChartProps extends SparkProps {
  big?: boolean;
}

export function AreaChart({ data, w = 520, h = 200, stroke = "#35e0c2", uid, big = false, className = "" }: ChartProps) {
  const pts = toPoints(data, w, h, big ? 8 : 3);
  const line = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `M${pts[0][0]},${h} L${line.replace(/ /g, " L")} L${pts[pts.length - 1][0]},${h} Z`;
  const last = pts[pts.length - 1];
  const gridYs = [0.25, 0.5, 0.75].map((f) => Math.round(h * f));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.3" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {big &&
        gridYs.map((y) => (
          <line key={y} x1="0" x2={w} y1={y} y2={y} stroke="#133248" strokeWidth="1" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
        ))}
      <path d={area} fill={`url(#g-${uid})`} className="spark-area" />
      <polyline
        points={line}
        fill="none"
        stroke={stroke}
        strokeWidth={big ? 2.4 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="spark-line"
        vectorEffect="non-scaling-stroke"
      />
      {big && (
        <g>
          <circle cx={last[0]} cy={last[1]} r="5" fill={stroke} className="pulse-dot" />
          <circle cx={last[0]} cy={last[1]} r="5" fill="none" stroke={stroke} strokeWidth="1.5" className="ping-ring" />
        </g>
      )}
    </svg>
  );
}
