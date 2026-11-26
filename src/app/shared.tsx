// Shared decorative and utility components used by multiple screen files
import { useTheme, FPOP, FJAK } from "./theme"

const BATIK_BLUE = "#1D3A8A"
const BATIK_ORG = "#C2640A"

function _OTile({ x, y, s }: { x: number; y: number; s: number }) {
  const cx = x + s / 2,
    cy = y + s / 2,
    r = s / 2
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={BATIK_ORG} />
      <rect
        x={x + 1}
        y={y + 1}
        width={s - 2}
        height={s - 2}
        fill="none"
        stroke={BATIK_BLUE}
        strokeWidth="0.8"
      />
      <path
        d={`M${cx} ${y + 2} L${x + s - 2} ${cy} L${cx} ${y + s - 2} L${x + 2} ${cy} Z`}
        fill="none"
        stroke={BATIK_BLUE}
        strokeWidth="0.9"
      />
      <path
        d={`M${cx} ${cy - r * 0.55} Q${cx + r * 0.2} ${cy} ${cx} ${cy + r * 0.55} Q${cx - r * 0.2} ${cy} ${cx} ${cy - r * 0.55} Z`}
        fill={BATIK_BLUE}
        opacity="0.8"
      />
      <path
        d={`M${cx - r * 0.55} ${cy} Q${cx} ${cy - r * 0.2} ${cx + r * 0.55} ${cy} Q${cx} ${cy + r * 0.2} ${cx - r * 0.55} ${cy} Z`}
        fill={BATIK_BLUE}
        opacity="0.8"
      />
      <circle cx={cx} cy={cy} r={r * 0.18} fill="white" />
      {[
        [x + 2.5, y + 2.5],
        [x + s - 2.5, y + 2.5],
        [x + 2.5, y + s - 2.5],
        [x + s - 2.5, y + s - 2.5],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="1" fill={BATIK_BLUE} />
      ))}
    </g>
  )
}

function _BTile({ x, y, s }: { x: number; y: number; s: number }) {
  const cx = x + s / 2,
    cy = y + s / 2,
    r = s / 2
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={BATIK_BLUE} />
      <rect
        x={x + 1}
        y={y + 1}
        width={s - 2}
        height={s - 2}
        fill="none"
        stroke={BATIK_ORG}
        strokeWidth="0.8"
      />
      <path
        d={`M${cx} ${y + 2} L${x + s - 2} ${cy} L${cx} ${y + s - 2} L${x + 2} ${cy} Z`}
        fill="none"
        stroke={BATIK_ORG}
        strokeWidth="0.9"
      />
      <path
        d={`M${cx} ${cy - r * 0.35} L${cx + r * 0.35} ${cy} L${cx} ${cy + r * 0.35} L${cx - r * 0.35} ${cy} Z`}
        fill={BATIK_ORG}
      />
      {[
        [cx, y + 2],
        [cx, y + s - 2],
        [x + 2, cy],
        [x + s - 2, cy],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="1.2" fill={BATIK_ORG} />
      ))}
      {[
        [x + 2.5, y + 2.5],
        [x + s - 2.5, y + 2.5],
        [x + 2.5, y + s - 2.5],
        [x + s - 2.5, y + s - 2.5],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="0.8" fill="white" opacity="0.7" />
      ))}
    </g>
  )
}

export function BatikBand({
  height = 18,
  opacity = 1,
}: {
  height?: number
  opacity?: number
}) {
  const s = height,
    pw = s * 3
  return (
    <div
      style={{
        width: "100%",
        height,
        overflow: "hidden",
        flexShrink: 0,
        opacity,
      }}
    >
      <svg width="100%" height={height} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern
            id="batik-band"
            x="0"
            y="0"
            width={pw}
            height={s}
            patternUnits="userSpaceOnUse"
          >
            <_OTile x={0} y={0} s={s} />
            <_BTile x={s} y={0} s={s} />
            <_OTile x={s * 2} y={0} s={s} />
          </pattern>
        </defs>
        <rect width="100%" height={height} fill="url(#batik-band)" />
      </svg>
    </div>
  )
}

export function ArcGauge({
  pct,
  value,
  label,
  color,
  size = 80,
}: {
  pct: number
  value: string
  label: string
  color: string
  size?: number
}) {
  const { T } = useTheme()
  const r = 30,
    circ = 2 * Math.PI * r,
    arc = circ * 0.72,
    fill = arc * Math.min(pct, 1)
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox="0 0 76 76">
        <circle
          cx="38"
          cy="38"
          r={r}
          fill="none"
          stroke={T.trackColor}
          strokeWidth="5"
          strokeDasharray={`${arc} ${circ - arc}`}
          strokeLinecap="round"
          transform="rotate(144 38 38)"
        />
        <circle
          cx="38"
          cy="38"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeDasharray={`${fill} ${circ - fill}`}
          strokeLinecap="round"
          transform="rotate(144 38 38)"
          style={{ transition: "stroke-dasharray 0.8s ease" }}
        />
        <text
          x="38"
          y="43"
          textAnchor="middle"
          fill={T.text}
          fontSize="14"
          fontWeight="800"
          fontFamily={FPOP}
        >
          {value}
        </text>
      </svg>
      <p
        style={{
          color: T.textFaint,
          fontSize: 9,
          fontWeight: 700,
          fontFamily: FJAK,
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </p>
    </div>
  )
}
