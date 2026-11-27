/**
 * Original CSS/SVG visual mockups representing each project's actual category.
 * These are stylized interface illustrations — not screenshots or stock images.
 */

/* ---------- 01 · Bitcoin price prediction: candlestick + forecast chart ---------- */
export function BitcoinMockup() {
  const candles = [
    [35, 55, 20, 62], [48, 72, 42, 70], [55, 60, 38, 88], [62, 78, 55, 92],
    [70, 74, 50, 82], [58, 85, 52, 90], [72, 90, 65, 96], [80, 92, 70, 78],
    [76, 88, 68, 95], [84, 96, 76, 72], [70, 80, 60, 100], [88, 100, 82, 94],
  ] as const;

  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Stylized candlestick chart with LSTM forecast, representing the Bitcoin Price Prediction dashboard"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="640" height="400" fill="#0d0d0d" />
      {/* grid */}
      {[80, 140, 200, 260, 320].map((y) => (
        <line key={y} x1="40" x2="620" y1={y} y2={y} stroke="#1f1f1f" strokeWidth="1" />
      ))}
      <line x1="40" x2="620" y1="340" y2="340" stroke="#3a3a3a" strokeWidth="1" />
      {/* candles */}
      {candles.map(([o, h, l, c], i) => {
        const x = 60 + i * 38;
        const top = 360 - h * 1.6;
        const bot = 360 - l * 1.6;
        const yO = 360 - o * 1.6;
        const yC = 360 - c * 1.6;
        const up = c >= o;
        return (
          <g key={i}>
            <line x1={x + 8} x2={x + 8} y1={top} y2={bot} stroke={up ? "#e8e8e8" : "#5a5a5a"} strokeWidth="2" />
            <rect
              x={x} y={Math.min(yO, yC)}
              width="16" height={Math.max(4, Math.abs(yC - yO))}
              fill={up ? "#ffffff" : "#3f3f3f"}
            />
          </g>
        );
      })}
      {/* forecast region */}
      <line x1="480" x2="480" y1="40" y2="360" stroke="#a0a0a0" strokeDasharray="4 6" strokeWidth="1.5" />
      <text x="488" y="56" fill="#a0a0a0" fontSize="11" fontFamily="monospace">LSTM FORECAST →</text>
      <path
        d="M480 96 C 510 76, 540 110, 620 64"
        fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5"
      />
      {/* header */}
      <text x="40" y="28" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="bold">
        BTC/USD · 4,421 RECORDS · 22 FEATURES
      </text>
      <text x="40" y="382" fill="#6a6a6a" fontSize="11" fontFamily="monospace">
        SMA · EMA · RSI · MACD — 7 MODELS EVALUATED
      </text>
    </svg>
  );
}

/* ---------- 02 · EventFlow: event discovery + booking UI ---------- */
export function EventflowMockup() {
  const events = [
    ["TECH SUMMIT '26", "98%", "BENGALURU"],
    ["AI WORKSHOP", "76%", "ONLINE"],
    ["MUSIC FEST", "88%", "MUMBAI"],
    ["STARTUP MEET", "64%", "HARIHAR"],
  ];

  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Stylized event discovery interface with booking cards, representing the EventFlow platform"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="640" height="400" fill="#f4f4f4" />
      {/* top bar */}
      <rect width="640" height="52" fill="#080808" />
      <circle cx="26" cy="26" r="8" fill="#ffffff" />
      <rect x="44" y="21" width="90" height="10" rx="2" fill="#ffffff" opacity="0.9" />
      <rect x="420" y="18" width="100" height="16" rx="8" fill="#1f1f1f" />
      <rect x="532" y="18" width="80" height="16" rx="8" fill="#ffffff" opacity="0.25" />
      {/* search */}
      <rect x="40" y="76" width="380" height="34" fill="#ffffff" stroke="#080808" strokeWidth="1.5" />
      <text x="52" y="98" fill="#808080" fontSize="12" fontFamily="monospace">SEARCH EVENTS…</text>
      {["TECH", "MUSIC", "BUSINESS"].map((tag, i) => (
        <g key={tag}>
          <rect x={436 + i * 66} y={78} width="58" height="30" fill="none" stroke="#080808" strokeWidth="1.2" />
          <text x={448 + i * 66} y={98} fill="#080808" fontSize="10" fontFamily="monospace">{tag}</text>
        </g>
      ))}
      {/* event cards */}
      {events.map(([name, seats, city], i) => {
        const x = 40 + (i % 2) * 292;
        const y = 136 + Math.floor(i / 2) * 128;
        return (
          <g key={name}>
            <rect x={x} y={y} width="268" height="108" fill="#ffffff" stroke="#080808" strokeWidth="1.5" />
            <rect x={x} y={y} width="268" height="44" fill="#080808" />
            <text x={x + 14} y={y + 28} fill="#ffffff" fontSize="13" fontFamily="monospace" fontWeight="bold">
              {name}
            </text>
            <text x={x + 14} y={y + 66} fill="#505050" fontSize="11" fontFamily="monospace">{city}</text>
            <rect x={x + 14} y={y + 76} width="160" height="8" fill="#e2e2e2" />
            <rect x={x + 14} y={y + 76} width={160 * (parseInt(seats) / 100)} height="8" fill="#080808" />
            <text x={x + 186} y={y + 98} fill="#080808" fontSize="11" fontFamily="monospace">{seats} TKT</text>
            <rect x={x + 196} y={y + 66} width="58" height="26" fill="#080808" />
            <text x={x + 208} y={y + 83} fill="#ffffff" fontSize="10" fontFamily="monospace">BOOK</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- 03 · Customer journey: segmentation clusters ---------- */
export function JourneyMockup() {
  const clusters: Array<[number, number, string]> = [
    [170, 170, "SEG A"], [430, 150, "SEG B"], [310, 300, "SEG C"],
  ];
  const points = [
    [140, 150], [180, 190], [120, 200], [200, 140], [165, 220], [145, 120],
    [410, 130], [450, 170], [400, 180], [470, 120], [430, 200], [460, 155],
    [290, 280], [330, 320], [270, 320], [350, 290], [310, 250], [255, 295],
  ];

  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label="Stylized K-Means customer segmentation scatter plot, representing the Customer Journey Mapping dashboard"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="640" height="400" fill="#0d0d0d" />
      {[100, 180, 260, 340].map((y) => (
        <line key={y} x1="40" x2="620" y1={y} y2={y} stroke="#1c1c1c" strokeWidth="1" />
      ))}
      {[160, 280, 400, 520].map((x) => (
        <line key={x} x1={x} x2={x} y1="40" y2="360" stroke="#1c1c1c" strokeWidth="1" />
      ))}
      {/* cluster hulls */}
      <ellipse cx="165" cy="170" rx="72" ry="66" fill="none" stroke="#e8e8e8" strokeDasharray="5 6" strokeWidth="1.5" />
      <ellipse cx="435" cy="158" rx="72" ry="62" fill="none" stroke="#8a8a8a" strokeDasharray="5 6" strokeWidth="1.5" />
      <ellipse cx="310" cy="296" rx="76" ry="58" fill="none" stroke="#545454" strokeDasharray="5 6" strokeWidth="1.5" />
      {/* points */}
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#ffffff" opacity={i % 3 === 0 ? 1 : 0.75} />
      ))}
      {clusters.map(([x, y, label]) => (
        <g key={label}>
          <rect x={x - 26} y={y - 92} width="52" height="20" fill="#ffffff" />
          <text x={x} y={y - 78} fill="#080808" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      {/* side stats */}
      <text x="40" y="28" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="bold">
        K-MEANS · 10,000 RECORDS · 3 SEGMENTS
      </text>
      <text x="40" y="384" fill="#6a6a6a" fontSize="11" fontFamily="monospace">
        LOGISTIC REGRESSION 68% ACC · ROC-AUC 0.71 EVALUATED
      </text>
    </svg>
  );
}
