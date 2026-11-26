import { useState, type ReactNode } from "react"
import { useTheme, ORANGE, BLUE, GREEN, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import BeachAccessRoundedIcon from "@mui/icons-material/BeachAccessRounded"
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded"
import CelebrationRoundedIcon from "@mui/icons-material/CelebrationRounded"
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded"
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded"

// ── Data: Teuku Riski Rinaldi, Jan 1 – Sep 29 2026 ───────────────────────────
const YEAR = {
  workDays: 197,
  done: 183,
  late: 7,
  leave: 5,
  sick: 3,
  holiday: 13,
}
const MONTH = { workDays: 20, done: 18, late: 1, leave: 1, sick: 0, holiday: 1 }

const MONTHLY = [
  { m: "Jan", days: 20, late: 1, leave: 0, sick: 0, holiday: 2 },
  { m: "Feb", days: 19, late: 2, leave: 0, sick: 1, holiday: 1 },
  { m: "Mar", days: 21, late: 0, leave: 1, sick: 0, holiday: 2 },
  { m: "Apr", days: 18, late: 1, leave: 2, sick: 0, holiday: 3 },
  { m: "May", days: 20, late: 1, leave: 0, sick: 0, holiday: 2 },
  { m: "Jun", days: 18, late: 0, leave: 0, sick: 1, holiday: 2 },
  { m: "Jul", days: 22, late: 1, leave: 1, sick: 0, holiday: 1 },
  { m: "Aug", days: 21, late: 0, leave: 0, sick: 1, holiday: 1 },
  { m: "Sep", days: 18, late: 1, leave: 1, sick: 0, holiday: 1 },
]

type Field = "days" | "late" | "leave" | "sick" | "holiday"
const FIELDS: { key: Field; label: string; color: string }[] = [
  { key: "days", label: "Days", color: ORANGE },
  { key: "late", label: "Late", color: RED },
  { key: "leave", label: "Leave", color: BLUE },
  { key: "sick", label: "Sick", color: PURPLE },
  { key: "holiday", label: "Holiday", color: TEAL },
]

// ── Arc progress ──────────────────────────────────────────────────────────────
function Arc({
  done,
  total,
  color,
  size = 88,
}: {
  done: number
  total: number
  color: string
  size?: number
}) {
  const r = (size - 10) / 2,
    cx = size / 2,
    cy = size / 2
  const circ = 2 * Math.PI * r
  const dash = Math.min(done / total, 1) * circ
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth={8}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={8}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
      />
    </svg>
  )
}

// ── Monthly bar chart ─────────────────────────────────────────────────────────
function Bars({ field }: { field: Field }) {
  const { T } = useTheme()
  const color = FIELDS.find((f) => f.key === field)!.color
  const vals = MONTHLY.map((m) => m[field])
  const mx = Math.max(...vals, 1)
  return (
    <div className="flex items-end gap-1 w-full" style={{ height: 52 }}>
      {MONTHLY.map((m, i) => {
        const h = Math.max((vals[i] / mx) * 40, vals[i] > 0 ? 4 : 0)
        const cur = i === MONTHLY.length - 1
        return (
          <div key={m.m} className="flex flex-col items-center flex-1 gap-1">
            {vals[i] > 0 && (
              <span
                style={{
                  fontSize: 7,
                  color: cur ? color : T.textFaint,
                  fontWeight: 800,
                }}
              >
                {vals[i]}
              </span>
            )}
            <div
              className="w-full rounded-sm"
              style={{
                height: h,
                background: cur ? color : `${color}45`,
                minHeight: vals[i] > 0 ? 3 : 0,
                transition: "height 0.4s",
              }}
            />
            <span
              style={{
                fontSize: 7,
                color: cur ? color : T.textFaint,
                fontWeight: cur ? 900 : 600,
                lineHeight: 1,
              }}
            >
              {m.m}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function Card({
  icon,
  label,
  yr,
  mo,
  color,
  note,
}: {
  icon: ReactNode
  label: string
  yr: number
  mo: number
  color: string
  note: string
}) {
  const { T } = useTheme()
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3"
      style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: `${color}15` }}
        >
          {icon}
        </div>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.07em",
            color: T.textFaint,
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <span
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 30,
              fontFamily: FPOP,
              lineHeight: 1,
            }}
          >
            {yr}
          </span>
          <p
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 600,
              marginTop: 1,
            }}
          >
            this year
          </p>
        </div>
        <div className="text-right">
          <div
            className="px-2.5 py-1.5 rounded-xl"
            style={{ background: `${color}12`, border: `1px solid ${color}25` }}
          >
            <span
              style={{
                color: color,
                fontWeight: 900,
                fontSize: 18,
                fontFamily: FPOP,
              }}
            >
              {mo}
            </span>
          </div>
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 600,
              display: "block",
              marginTop: 2,
            }}
          >
            this month
          </span>
        </div>
      </div>
      <p
        style={{
          color: T.textFaint,
          fontSize: 9,
          borderTop: `1px solid ${T.divider}`,
          paddingTop: 8,
        }}
      >
        {note}
      </p>
    </div>
  )
}

// ── Screen ────────────────────────────────────────────────────────────────────
export default function MyAttendanceScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const [field, setField] = useState<Field>("days")

  const yearPct = Math.round((YEAR.done / YEAR.workDays) * 100)
  const monthPct = Math.round((MONTH.done / MONTH.workDays) * 100)
  const rate = yearPct >= 92

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Header ── */}
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={13} opacity={0.85} />
        <div className="px-4 pt-3 pb-4 flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 18,
                fontFamily: FPOP,
              }}
            >
              My Attendance
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              Teuku Riski Rinaldi · January – September 2026
            </p>
          </div>
          <div
            className="rounded-2xl px-3 py-1.5 flex items-center gap-1.5"
            style={{ background: `${GREEN}12`, border: `1px solid ${GREEN}25` }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: GREEN }}
            />
            <span style={{ color: GREEN, fontSize: 10, fontWeight: 800 }}>
              Active
            </span>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── Hero: year vs month arcs ── */}
        <div
          className="rounded-3xl p-5 mb-4"
          style={{
            background: `linear-gradient(135deg,${ORANGE} 0%,#FB923C 100%)`,
            boxShadow: `0 12px 32px ${ORANGE}40`,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 10,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.09em",
              marginBottom: 14,
            }}
          >
            Work Day Attendance
          </p>
          <div className="flex items-center justify-around">
            {/* Year arc */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative" style={{ width: 88, height: 88 }}>
                <Arc
                  done={YEAR.done}
                  total={YEAR.workDays}
                  color="white"
                  size={88}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    style={{
                      color: "white",
                      fontWeight: 900,
                      fontSize: 19,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {yearPct}%
                  </span>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    YEAR
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {YEAR.done}
                </p>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 9 }}>
                  of {YEAR.workDays} days
                </p>
              </div>
            </div>

            <div
              style={{
                width: 1,
                height: 84,
                background: "rgba(255,255,255,0.22)",
              }}
            />

            {/* Month arc */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative" style={{ width: 88, height: 88 }}>
                <Arc
                  done={MONTH.done}
                  total={MONTH.workDays}
                  color="white"
                  size={88}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    style={{
                      color: "white",
                      fontWeight: 900,
                      fontSize: 19,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {monthPct}%
                  </span>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    MONTH
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {MONTH.done}
                </p>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 9 }}>
                  of {MONTH.workDays} days · Sep
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stat cards 2×2 ── */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Card
            icon={<AccessTimeRoundedIcon sx={{ fontSize: 17, color: RED }} />}
            label="Late"
            yr={YEAR.late}
            mo={MONTH.late}
            color={RED}
            note="Times arrived after scheduled start"
          />

          <Card
            icon={<BeachAccessRoundedIcon sx={{ fontSize: 17, color: BLUE }} />}
            label="Annual Leave"
            yr={YEAR.leave}
            mo={MONTH.leave}
            color={BLUE}
            note="Leave days taken"
          />

          <Card
            icon={
              <LocalHospitalRoundedIcon sx={{ fontSize: 17, color: PURPLE }} />
            }
            label="Sick Days"
            yr={YEAR.sick}
            mo={MONTH.sick}
            color={PURPLE}
            note="Sick leave days recorded"
          />

          <Card
            icon={<CelebrationRoundedIcon sx={{ fontSize: 17, color: TEAL }} />}
            label="Holidays"
            yr={YEAR.holiday}
            mo={MONTH.holiday}
            color={TEAL}
            note="National & regional holidays"
          />
        </div>

        {/* ── Monthly chart ── */}
        <div
          className="rounded-2xl p-4 mb-3"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between mb-3">
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              Monthly Breakdown
            </p>
            <span style={{ color: T.textFaint, fontSize: 9 }}>
              Jan – Sep 2026
            </span>
          </div>
          <div
            className="flex gap-1.5 mb-4 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {FIELDS.map((f) => (
              <button
                key={f.key}
                onClick={() => setField(f.key)}
                className="px-3 py-1.5 rounded-full flex-shrink-0 text-xs font-bold transition-all active:scale-95"
                style={
                  field === f.key
                    ? { background: f.color, color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
          <Bars field={field} />
          <p
            style={{
              color: T.textFaint,
              fontSize: 9,
              marginTop: 10,
              textAlign: "right",
            }}
          >
            Sep = current month
          </p>
        </div>

        {/* ── Summary note ── */}
        <div
          className="rounded-2xl px-4 py-3 flex items-start gap-2.5"
          style={{
            background: `${rate ? GREEN : ORANGE}10`,
            border: `1px solid ${rate ? GREEN : ORANGE}25`,
          }}
        >
          <TrendingUpRoundedIcon
            sx={{
              fontSize: 16,
              color: rate ? GREEN : ORANGE,
              flexShrink: 0,
              marginTop: "1px",
            }}
          />
          <div>
            <p
              style={{
                color: rate ? GREEN : ORANGE,
                fontWeight: 800,
                fontSize: 11,
              }}
            >
              {rate ? "On Track — Excellent" : "Needs Attention"}
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                lineHeight: 1.5,
                marginTop: 1,
              }}
            >
              Attendance rate this year is{" "}
              <strong style={{ color: T.text }}>{yearPct}%</strong>
              {rate
                ? ", above the company target of 92%. Keep it up!"
                : ", below the company target of 92%. Please improve attendance."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
