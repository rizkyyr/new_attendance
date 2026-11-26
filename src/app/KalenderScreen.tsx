import { useState, useId } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import BeachAccessRoundedIcon from "@mui/icons-material/BeachAccessRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import EditCalendarRoundedIcon from "@mui/icons-material/EditCalendarRounded"
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded"
import WbCloudyRoundedIcon from "@mui/icons-material/WbCloudyRounded"
import NightlightRoundedIcon from "@mui/icons-material/NightlightRounded"
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded"
import { useTheme, ORANGE, GREEN, BLUE, RED, PURPLE, FPOP, FJAK } from "./theme"

const MONTHS_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]
const attendanceMap: Record<string, "present" | "late" | "absent" | "holiday"> =
  {
    "2026-07-01": "present",
    "2026-07-02": "present",
    "2026-07-03": "holiday",
    "2026-07-04": "holiday",
    "2026-07-05": "absent",
    "2026-07-06": "present",
    "2026-07-07": "late",
    "2026-07-08": "present",
    "2026-07-09": "present",
    "2026-07-10": "present",
    "2026-07-11": "holiday",
    "2026-07-12": "holiday",
    "2026-07-13": "present",
  }
const statusColor = {
  present: GREEN,
  late: ORANGE,
  absent: RED,
  holiday: "transparent",
}
const statusLabel = {
  present: "Present",
  late: "Late",
  absent: "Absent",
  holiday: "Public Holiday",
}
const shiftMap: Record<string, "morning" | "afternoon" | "night"> = {
  "2026-07-01": "morning",
  "2026-07-02": "afternoon",
  "2026-07-06": "morning",
  "2026-07-07": "night",
  "2026-07-08": "morning",
  "2026-07-09": "afternoon",
  "2026-07-10": "night",
  "2026-07-13": "morning",
  "2026-07-14": "afternoon",
  "2026-07-15": "morning",
  "2026-07-16": "night",
  "2026-07-17": "morning",
  "2026-07-20": "afternoon",
  "2026-07-21": "morning",
  "2026-07-22": "night",
  "2026-07-23": "morning",
  "2026-07-24": "afternoon",
  "2026-07-27": "night",
  "2026-07-28": "morning",
  "2026-07-29": "afternoon",
  "2026-07-30": "morning",
  "2026-07-31": "night",
}
const CUTI_TYPES = [
  "Annual Leave",
  "Sick Leave",
  "Maternity Leave",
  "Emergency Leave",
  "Unpaid Leave",
]
const SHIFT_ICON_COMP: Record<string, React.ComponentType<{ sx?: object }>> = {
  morning: WbSunnyRoundedIcon,
  afternoon: WbCloudyRoundedIcon,
  night: NightlightRoundedIcon,
}
const SHIFT_LABEL: Record<string, string> = {
  morning: "Morning Shift",
  afternoon: "Afternoon Shift",
  night: "Night Shift",
}
const SHIFT_TIME: Record<string, string> = {
  morning: "06.00–14.00",
  afternoon: "14.00–22.00",
  night: "22.00–06.00",
}
const YEARLY_ATTENDANCE_2026 = [
  { bulan: "Jan", pct: 95 },
  { bulan: "Feb", pct: 88 },
  { bulan: "Mar", pct: 91 },
  { bulan: "Apr", pct: 86 },
  { bulan: "May", pct: 93 },
  { bulan: "Jun", pct: 89 },
  { bulan: "Jul", pct: 87 },
  { bulan: "Aug", pct: null },
  { bulan: "Sep", pct: null },
  { bulan: "Oct", pct: null },
  { bulan: "Nov", pct: null },
  { bulan: "Dec", pct: null },
]

export default function KalenderScreen() {
  const { T, isDark } = useTheme()
  const gid = useId().replace(/:/g, "-")
  const [month, setMonth] = useState(6)
  const year = 2026
  const [selDay, setSelDay] = useState<number | null>(13)
  const [cutiModal, setCutiModal] = useState(false)
  const [cutiType, setCutiType] = useState(CUTI_TYPES[0])
  const [cutiFrom, setCutiFrom] = useState("")
  const [cutiTo, setCutiTo] = useState("")
  const [cutiNote, setCutiNote] = useState("")
  const [cutiSubmitted, setCutiSubmitted] = useState(false)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const dayKey = (d: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`
  const dayStatus = (d: number) => attendanceMap[dayKey(d)] ?? null
  const dayShift = (d: number) => shiftMap[dayKey(d)] ?? null

  const counts = { present: 0, late: 0, absent: 0 }
  for (let d = 1; d <= daysInMonth; d++) {
    const s = dayStatus(d)
    if (s && s !== "holiday") counts[(s as keyof typeof counts)]++
  }

  const monthWeeklyData: { week: string; pct: number }[] = []
  for (let startDay = 1, wk = 1; startDay <= daysInMonth; startDay += 7, wk++) {
    let hadirCnt = 0,
      workdays = 0
    for (let d = startDay; d < startDay + 7 && d <= daysInMonth; d++) {
      const s = dayStatus(d)
      if (!s || s === "holiday") continue
      workdays++
      if (s === "present" || s === "late") hadirCnt++
    }
    if (workdays > 0)
      monthWeeklyData.push({
        week: `M${wk}`,
        pct: Math.round((hadirCnt / workdays) * 100),
      })
  }
  const monthPct =
    counts.present + counts.late + counts.absent > 0
      ? Math.round(
          ((counts.present + counts.late) /
            (counts.present + counts.late + counts.absent)) *
            100,
        )
      : 0
  const yearAvg = Math.round(
    YEARLY_ATTENDANCE_2026.filter((d) => d.pct != null).reduce(
      (s, d) => s + (d.pct ?? 0),
      0,
    ) / YEARLY_ATTENDANCE_2026.filter((d) => d.pct != null).length,
  )

  const selStatus = selDay ? dayStatus(selDay) : null
  const selShift = selDay ? dayShift(selDay) : null

  const handleCutiSubmit = () => {
    if (!cutiFrom) return
    setCutiSubmitted(true)
    setTimeout(() => {
      setCutiModal(false)
      setCutiSubmitted(false)
      setCutiFrom("")
      setCutiTo("")
      setCutiNote("")
    }, 1800)
  }

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        transition: "background 0.35s",
      }}
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between">
        <div>
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 20,
              fontFamily: FPOP,
            }}
          >
            Calendar
          </p>
          <p style={{ color: T.textFaint, fontSize: 11 }}>
            {MONTHS_FULL[month]} {year}
          </p>
        </div>
        <button
          onClick={() => setCutiModal(true)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl active:scale-95 transition-all"
          style={{ background: `${ORANGE}18`, border: `1px solid ${ORANGE}30` }}
        >
          <BeachAccessRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
          <span
            style={{
              color: ORANGE,
              fontWeight: 800,
              fontSize: 12,
              fontFamily: FPOP,
            }}
          >
            Request Leave
          </span>
        </button>
      </div>

      {/* Stat pills */}
      <div className="px-4 mb-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "Present",
              val: counts.present,
              color: GREEN,
              bg: `${GREEN}15`,
              Icon: CheckCircleRoundedIcon,
            },
            {
              label: "Late",
              val: counts.late,
              color: ORANGE,
              bg: `${ORANGE}15`,
              Icon: AccessTimeRoundedIcon,
            },
            {
              label: "Absent",
              val: counts.absent,
              color: RED,
              bg: `${RED}15`,
              Icon: FingerprintRoundedIcon,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl py-2.5 px-2.5 flex items-center gap-1.5"
              style={{ background: s.bg, border: `1px solid ${s.color}22` }}
            >
              <s.Icon sx={{ fontSize: 18, color: s.color }} />
              <div>
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 18,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shift legend */}
      <div className="px-4 mb-3">
        <div
          className="flex gap-2 py-2.5 px-3 rounded-xl"
          style={{ background: T.inputBg }}
        >
          {[
            {
              shift: "morning",
              Icon: WbSunnyRoundedIcon,
              color: ORANGE,
              label: "Morning",
              time: "06–14",
            },
            {
              shift: "afternoon",
              Icon: WbCloudyRoundedIcon,
              color: BLUE,
              label: "Afternoon",
              time: "14–22",
            },
            {
              shift: "night",
              Icon: NightlightRoundedIcon,
              color: PURPLE,
              label: "Night",
              time: "22–06",
            },
          ].map((s) => (
            <div
              key={s.shift}
              className="flex items-center gap-1.5 flex-1 justify-center"
            >
              <s.Icon sx={{ fontSize: 14, color: s.color }} />
              <span style={{ color: T.textSub, fontSize: 10, fontWeight: 700 }}>
                {s.label}
              </span>
              <span style={{ color: T.textFaint, fontSize: 9 }}>{s.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar grid */}
      <div className="px-4 mb-3">
        <div className="rounded-2xl overflow-hidden" style={card}>
          <div
            className="flex items-center justify-between px-4 py-2.5"
            style={{ borderBottom: `1px solid ${T.divider}` }}
          >
            <button
              onClick={() => setMonth((m) => Math.max(0, m - 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
            </button>
            <p style={{ color: T.text, fontWeight: 700, fontSize: 14 }}>
              {MONTHS_FULL[month]} {year}
            </p>
            <button
              onClick={() => setMonth((m) => Math.min(11, m + 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ChevronRightRoundedIcon
                sx={{ fontSize: 18, color: T.textSub }}
              />
            </button>
          </div>
          <div className="grid grid-cols-7 px-1 pt-2 pb-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
              <div key={d + i} className="text-center">
                <span
                  style={{
                    color: i === 0 || i === 6 ? RED + "99" : T.textFaint,
                    fontSize: 9,
                    fontWeight: 800,
                  }}
                >
                  {d}
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 px-1 pb-3" style={{ gap: 1 }}>
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
              const st = dayStatus(d)
              const sh = dayShift(d)
              const col = st ? statusColor[st] : null
              const isToday = d === 13 && month === 6
              const isSel = d === selDay
              const isWeekend = [0, 6].includes(
                new Date(year, month, d).getDay(),
              )
              const ShiftIco = sh ? SHIFT_ICON_COMP[sh] : null
              const shiftCol =
                sh === "morning" ? ORANGE : sh === "afternoon" ? BLUE : PURPLE
              return (
                <button
                  key={d}
                  onClick={() => setSelDay(d)}
                  className="flex flex-col items-center rounded-lg pt-1 pb-1 transition-all"
                  style={
                    isSel
                      ? {
                          background: `${ORANGE}22`,
                          outline: `1.5px solid ${ORANGE}`,
                        }
                      : isToday
                        ? {
                            background: `${BLUE}12`,
                            outline: `1.5px solid ${BLUE}55`,
                          }
                        : { outline: "1.5px solid transparent" }
                  }
                >
                  <span
                    style={{
                      color: isSel
                        ? ORANGE
                        : isToday
                          ? BLUE
                          : isWeekend
                            ? RED + "99"
                            : T.textSub,
                      fontSize: 11,
                      fontWeight: isSel || isToday ? 900 : 500,
                      lineHeight: 1.4,
                    }}
                  >
                    {d}
                  </span>
                  {ShiftIco ? (
                    <ShiftIco sx={{ fontSize: 10, color: shiftCol }} />
                  ) : (
                    <div style={{ height: 10 }} />
                  )}
                  {col && col !== "transparent" ? (
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        background: col,
                        marginTop: 1,
                      }}
                    />
                  ) : (
                    <div style={{ height: 5 }} />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 mb-3">
        <div className="flex gap-3 flex-wrap">
          {[
            { c: GREEN, l: "Present" },
            { c: ORANGE, l: "Late" },
            { c: RED, l: "Absent" },
            { c: "#A0A0A0", l: "Holiday" },
          ].map((x) => (
            <div key={x.l} className="flex items-center gap-1.5">
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: x.c,
                }}
              />
              <span
                style={{ color: T.textFaint, fontSize: 10, fontWeight: 600 }}
              >
                {x.l}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly chart */}
      <div className="px-4 mb-3">
        <div className="rounded-2xl p-4" style={card}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                This Month
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {MONTHS_FULL[month]} {year}
              </p>
            </div>
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
              style={{
                background: `${GREEN}15`,
                border: `1px solid ${GREEN}20`,
              }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 13, color: GREEN }} />
              <span
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {monthPct}%
              </span>
              <span style={{ color: T.textFaint, fontSize: 9 }}>
                attendance
              </span>
            </div>
          </div>
          {monthWeeklyData.length > 0 ? (
            <>
              <svg
                style={{
                  position: "absolute",
                  width: 0,
                  height: 0,
                  overflow: "hidden",
                }}
                aria-hidden
              >
                <defs>
                  <linearGradient
                    id={`kal-mon-${gid}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={GREEN} stopOpacity={0.38} />
                    <stop offset="100%" stopColor={GREEN} stopOpacity={0} />
                  </linearGradient>
                </defs>
              </svg>
              <ResponsiveContainer width="100%" height={85}>
                <AreaChart
                  data={monthWeeklyData}
                  margin={{ top: 4, right: 0, left: -22, bottom: 0 }}
                >
                  <XAxis
                    dataKey="week"
                    tick={{ fill: T.textFaint, fontSize: 10, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: T.textFaint, fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      background: T.card,
                      border: `1px solid ${T.cardBorder}`,
                      borderRadius: 10,
                      color: T.text,
                      fontSize: 11,
                    }}
                    formatter={(v: number) => [`${v}%`, "Attendance"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="pct"
                    stroke={GREEN}
                    strokeWidth={2.5}
                    fill={`url(#kal-mon-${gid})`}
                    dot={{ fill: GREEN, r: 3.5, strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: GREEN }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </>
          ) : (
            <div className="flex items-center justify-center h-16">
              <p style={{ color: T.textFaint, fontSize: 11 }}>
                No data for this month
              </p>
            </div>
          )}
          <div
            className="flex gap-2 pt-3 mt-1"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            {[
              { label: "Present", val: counts.present, color: GREEN },
              { label: "Late", val: counts.late, color: ORANGE },
              { label: "Absent", val: counts.absent, color: RED },
            ].map((s) => (
              <div
                key={s.label}
                className="flex-1 text-center rounded-xl py-2"
                style={{ background: `${s.color}10` }}
              >
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 17,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </p>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 700,
                    marginTop: 2,
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Yearly chart */}
      <div className="px-4 mb-3">
        <div className="rounded-2xl p-4" style={card}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                Year {year}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Attendance by month
              </p>
            </div>
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}20`,
              }}
            >
              <BarChartRoundedIcon sx={{ fontSize: 13, color: ORANGE }} />
              <span
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {yearAvg}%
              </span>
              <span style={{ color: T.textFaint, fontSize: 9 }}>average</span>
            </div>
          </div>
          <svg
            style={{
              position: "absolute",
              width: 0,
              height: 0,
              overflow: "hidden",
            }}
            aria-hidden
          >
            <defs>
              <linearGradient id={`kal-yr-${gid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={ORANGE} stopOpacity={0.38} />
                <stop offset="100%" stopColor={ORANGE} stopOpacity={0} />
              </linearGradient>
            </defs>
          </svg>
          <ResponsiveContainer width="100%" height={85}>
            <AreaChart
              data={YEARLY_ATTENDANCE_2026.filter((d) => d.pct != null)}
              margin={{ top: 4, right: 0, left: -22, bottom: 0 }}
            >
              <XAxis
                dataKey="bulan"
                tick={{ fill: T.textFaint, fontSize: 9, fontWeight: 700 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: T.textFaint, fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                domain={[70, 100]}
              />
              <Tooltip
                contentStyle={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  borderRadius: 10,
                  color: T.text,
                  fontSize: 11,
                }}
                formatter={(v: unknown) =>
                  v != null ? [`${v}%`, "Attendance"] : ["No data yet", ""]
                }
              />
              <Area
                type="monotone"
                dataKey="pct"
                stroke={ORANGE}
                strokeWidth={2.5}
                fill={`url(#kal-yr-${gid})`}
                dot={{ fill: ORANGE, r: 3.5, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: ORANGE }}
                connectNulls={false}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div
            className="flex gap-2 pt-3 mt-1"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            <div
              className="flex-1 rounded-xl px-3 py-2"
              style={{ background: `${GREEN}10` }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  marginBottom: 1,
                }}
              >
                BEST
              </p>
              <p
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                Jan · 95%
              </p>
            </div>
            <div
              className="flex-1 rounded-xl px-3 py-2"
              style={{ background: `${RED}10` }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  marginBottom: 1,
                }}
              >
                LOWEST
              </p>
              <p
                style={{
                  color: RED,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                Apr · 86%
              </p>
            </div>
            <div
              className="flex-1 rounded-xl px-3 py-2"
              style={{ background: `${BLUE}10` }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  marginBottom: 1,
                }}
              >
                RECORDED
              </p>
              <p
                style={{
                  color: BLUE,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                7 months
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Selected day detail */}
      {selDay && (
        <div className="px-4 pb-6">
          <div className="rounded-2xl overflow-hidden" style={card}>
            <div
              className="px-4 py-2.5 flex items-center justify-between"
              style={{
                background:
                  selStatus && selStatus !== "holiday"
                    ? `${statusColor[selStatus]}18`
                    : T.inputBg,
              }}
            >
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  {selDay} {MONTHS_FULL[month]} {year}
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {new Date(year, month, selDay).toLocaleDateString("en-US", {
                    weekday: "long",
                  })}
                </p>
              </div>
              {selShift &&
                (() => {
                  const SIco = SHIFT_ICON_COMP[selShift]
                  const sc =
                    selShift === "morning"
                      ? ORANGE
                      : selShift === "afternoon"
                        ? BLUE
                        : PURPLE
                  return (
                    <div
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                      style={{
                        background: `${sc}18`,
                        border: `1px solid ${sc}25`,
                      }}
                    >
                      <SIco sx={{ fontSize: 15, color: sc }} />
                      <span
                        style={{ color: sc, fontWeight: 800, fontSize: 11 }}
                      >
                        {SHIFT_LABEL[selShift]}
                      </span>
                    </div>
                  )
                })()}
            </div>
            <div className="px-4 py-3">
              {selStatus ? (
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${statusColor[selStatus]}20` }}
                  >
                    {selStatus === "present" && (
                      <CheckCircleRoundedIcon
                        sx={{ fontSize: 22, color: GREEN }}
                      />
                    )}
                    {selStatus === "late" && (
                      <AccessTimeRoundedIcon
                        sx={{ fontSize: 22, color: ORANGE }}
                      />
                    )}
                    {selStatus === "absent" && (
                      <FingerprintRoundedIcon
                        sx={{ fontSize: 22, color: RED }}
                      />
                    )}
                    {selStatus === "holiday" && (
                      <span style={{ fontSize: 18 }}>🏖️</span>
                    )}
                  </div>
                  <div>
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 14,
                        fontFamily: FPOP,
                      }}
                    >
                      {statusLabel[selStatus]}
                    </p>
                    {selStatus === "present" && (
                      <div>
                        <p style={{ color: T.textFaint, fontSize: 11 }}>
                          Check In 08:54 · Check Out 17:30
                        </p>
                        {selShift && (
                          <p style={{ color: T.textFaint, fontSize: 10 }}>
                            {SHIFT_TIME[selShift]}
                          </p>
                        )}
                      </div>
                    )}
                    {selStatus === "late" && (
                      <p style={{ color: T.textFaint, fontSize: 11 }}>
                        Check In 09:47 · Late 47 minutes
                      </p>
                    )}
                    {selStatus === "absent" && (
                      <p style={{ color: T.textFaint, fontSize: 11 }}>
                        No attendance recorded
                      </p>
                    )}
                    {selStatus === "holiday" && (
                      <p style={{ color: T.textFaint, fontSize: 11 }}>
                        Public holiday
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <EditCalendarRoundedIcon
                      sx={{ fontSize: 20, color: T.textFaint }}
                    />
                  </div>
                  <div>
                    <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                      No data yet
                    </p>
                    {selShift && (
                      <p style={{ color: T.textFaint, fontSize: 11 }}>
                        Schedule: {SHIFT_LABEL[selShift]} ·{" "}
                        {SHIFT_TIME[selShift]}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {(!selStatus || selStatus === "holiday") && (
                <button
                  onClick={() => {
                    setCutiFrom(
                      `${year}-${String(month + 1).padStart(2, "0")}-${String(selDay).padStart(2, "0")}`,
                    )
                    setCutiModal(true)
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl active:scale-95 transition-all"
                  style={{
                    background: `${ORANGE}12`,
                    border: `1px solid ${ORANGE}25`,
                  }}
                >
                  <BeachAccessRoundedIcon
                    sx={{ fontSize: 16, color: ORANGE }}
                  />
                  <span
                    style={{ color: ORANGE, fontWeight: 700, fontSize: 12 }}
                  >
                    Request Leave Today
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cuti Modal */}
      <AnimatePresence>
        {cutiModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCutiModal(false)}
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.55)",
                zIndex: 40,
              }}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 38 }}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                background: T.card,
                borderRadius: "24px 24px 0 0",
                borderTop: `1px solid ${T.cardBorder}`,
              }}
            >
              {cutiSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 px-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                      style={{ background: `${GREEN}20` }}
                    >
                      <CheckCircleRoundedIcon
                        sx={{ fontSize: 38, color: GREEN }}
                      />
                    </div>
                  </motion.div>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                    }}
                  >
                    Request Submitted!
                  </p>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 12,
                      marginTop: 4,
                      textAlign: "center",
                    }}
                  >
                    Your leave request is being processed by HR.
                  </p>
                </div>
              ) : (
                <div className="px-5 pt-4 pb-8">
                  <div
                    className="w-10 h-1 rounded-full mx-auto mb-4"
                    style={{ background: T.divider }}
                  />
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <BeachAccessRoundedIcon
                        sx={{ fontSize: 20, color: ORANGE }}
                      />
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 900,
                          fontSize: 16,
                          fontFamily: FPOP,
                        }}
                      >
                        Request Leave
                      </p>
                    </div>
                    <button
                      onClick={() => setCutiModal(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: T.inputBg }}
                    >
                      <CloseRoundedIcon
                        sx={{ fontSize: 17, color: T.textSub }}
                      />
                    </button>
                  </div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      marginBottom: 8,
                    }}
                  >
                    LEAVE TYPE
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {CUTI_TYPES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setCutiType(t)}
                        className="px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95"
                        style={
                          cutiType === t
                            ? { background: ORANGE, color: "white" }
                            : {
                                background: T.inputBg,
                                color: T.textSub,
                                border: `1px solid ${T.cardBorder}`,
                              }
                        }
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      marginBottom: 8,
                    }}
                  >
                    DATE
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[
                      { label: "From", val: cutiFrom, set: setCutiFrom },
                      { label: "To", val: cutiTo, set: setCutiTo },
                    ].map((f) => (
                      <div key={f.label}>
                        <p
                          style={{
                            color: T.textFaint,
                            fontSize: 10,
                            marginBottom: 4,
                          }}
                        >
                          {f.label}
                        </p>
                        <input
                          type="date"
                          value={f.val}
                          onChange={(e) => f.set(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "10px 12px",
                            borderRadius: 12,
                            fontSize: 12,
                            background: T.inputBg,
                            color: T.text,
                            border: `1px solid ${T.cardBorder}`,
                            outline: "none",
                            fontFamily: FPOP,
                            colorScheme: isDark ? "dark" : "light",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      marginBottom: 8,
                    }}
                  >
                    NOTES
                  </p>
                  <textarea
                    rows={2}
                    value={cutiNote}
                    onChange={(e) => setCutiNote(e.target.value)}
                    placeholder="Write your reason for leave..."
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 12,
                      fontSize: 12,
                      resize: "none",
                      background: T.inputBg,
                      color: T.text,
                      border: `1px solid ${T.cardBorder}`,
                      outline: "none",
                      fontFamily: FJAK,
                      marginBottom: 16,
                    }}
                  />
                  <button
                    onClick={handleCutiSubmit}
                    className="w-full py-3.5 rounded-xl font-black text-white flex items-center justify-center gap-2 active:scale-95 transition-all"
                    style={{
                      background: cutiFrom
                        ? `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`
                        : T.inputBg,
                      color: cutiFrom ? "white" : T.textFaint,
                      fontFamily: FPOP,
                      fontSize: 14,
                      boxShadow: cutiFrom
                        ? "0 4px 18px rgba(249,115,22,0.35)"
                        : "none",
                    }}
                  >
                    <BeachAccessRoundedIcon sx={{ fontSize: 18 }} />
                    Submit Leave Request
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
