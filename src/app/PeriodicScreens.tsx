import { useState } from "react"
import {
  AppTheme,
  useTheme,
  ORANGE,
  BLUE,
  GREEN,
  RED,
  PURPLE,
  TEAL,
  FPOP,
} from "./theme"
import { BatikBand } from "./shared"
import { ProyekItem, PROYEK_LIST } from "./appData"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import HourglassEmptyRoundedIcon from "@mui/icons-material/HourglassEmptyRounded"
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"

type PeriodicLevel = "nasional" | "cabang" | "project"

interface LatestActivity {
  id: string
  initials: string
  name: string
  role: string
  project: string
  branch: string
  task: string
  time: string
  status: "done" | "partial"
  comment: string
}

const LATEST_ACTIVITY: LatestActivity[] = [
  {
    id: "a01",
    initials: "BS",
    name: "Bambang Setiawan",
    role: "CS-Cleaner",
    project: "Menara BNI",
    branch: "Jakarta",
    task: "Kristalisasi",
    time: "Today, 14:15",
    status: "done",
    comment:
      "All zones completed as scheduled. Used correct chemical dosage. Area is now shining and client was very satisfied upon inspection.",
  },
  {
    id: "a02",
    initials: "RW",
    name: "Rina Wulandari",
    role: "CS-Cleaner",
    project: "Sequis Tower",
    branch: "Jakarta",
    task: "Glass Cleaning",
    time: "Today, 12:30",
    status: "done",
    comment:
      "Exterior glass panels cleaned on all 4 floors accessible today. Remaining top floors to be completed tomorrow pending lift access.",
  },
  {
    id: "a03",
    initials: "DK",
    name: "Doni Kurniawan",
    role: "CS-Gardener",
    project: "Ciputra World Jakarta",
    branch: "Jakarta",
    task: "Coating",
    time: "Today, 10:00",
    status: "partial",
    comment:
      "Lobby atrium and main corridor completed. West wing pending — materials ran short. Requested resupply from supervisor.",
  },
  {
    id: "a04",
    initials: "SN",
    name: "Sari Nurhayati",
    role: "CS-Senior",
    project: "Universitas Tarumanagara",
    branch: "Jakarta",
    task: "High Dusting",
    time: "Today, 08:45",
    status: "done",
    comment:
      "All classrooms and faculty corridors dusted. Library area took extra time due to density of shelving. No issues encountered.",
  },
  {
    id: "a05",
    initials: "AP",
    name: "Agus Prasetyo",
    role: "CS-Cleaner",
    project: "Waterpark Lippo Cikarang",
    branch: "Jawa Barat",
    task: "Scrubbing",
    time: "Yesterday, 16:20",
    status: "done",
    comment:
      "Pool decks and locker room floors scrubbed thoroughly. Non-slip coating checked and reported OK. Recommended re-treatment in 2 weeks.",
  },
  {
    id: "a06",
    initials: "FR",
    name: "Fitria Rahayu",
    role: "CS-Cleaner",
    project: "Piazza Grande",
    branch: "Jawa Barat",
    task: "General Cleaning",
    time: "Yesterday, 14:00",
    status: "done",
    comment:
      "Regular daily cleaning completed across all retail floors. Found and reported damaged floor tile in Zone B to building management.",
  },
  {
    id: "a07",
    initials: "MH",
    name: "Muhammad Hasan",
    role: "CS-Cleaner",
    project: "Transmart Rungkut Surabaya",
    branch: "Jawa Timur",
    task: "Mopping",
    time: "Yesterday, 11:30",
    status: "done",
    comment:
      "All floors mopped using approved chemical solution. Spill in food court area addressed immediately. No safety incidents.",
  },
  {
    id: "a08",
    initials: "LK",
    name: "Lilis Kurniati",
    role: "CS-Cleaner",
    project: "Transmart Sidoarjo",
    branch: "Jawa Timur",
    task: "Sweeping",
    time: "23 Sep, 17:00",
    status: "partial",
    comment:
      "Main shopping floor and entrance swept. Loading dock area postponed — area was occupied by delivery until closing. Will complete next morning shift.",
  },
]

function PeriodicActivityDetail({
  item,
  onBack,
}: {
  item: LatestActivity
  onBack: () => void
}) {
  const { T } = useTheme()
  const statusColor = item.status === "done" ? GREEN : ORANGE
  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <BatikBand height={14} opacity={0.85} />
      <div
        className="px-4 pt-3 pb-3 flex items-center gap-3 flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <button
          onClick={onBack}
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
              fontSize: 15,
              fontFamily: FPOP,
            }}
          >
            Activity Detail
          </p>
          <p style={{ color: T.textFaint, fontSize: 10 }}>{item.time}</p>
        </div>
        <span
          style={{
            fontSize: 9,
            fontWeight: 800,
            padding: "3px 10px",
            borderRadius: 20,
            background: `${statusColor}18`,
            color: statusColor,
            border: `1px solid ${statusColor}30`,
          }}
        >
          {item.status === "done" ? "Completed" : "Partial"}
        </span>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-4"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Worker info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <p
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              marginBottom: 12,
            }}
          >
            WORKER
          </p>
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm flex-shrink-0"
              style={{ background: `${TEAL}20`, color: TEAL, fontFamily: FPOP }}
            >
              {item.initials}
            </div>
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {item.name}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10, marginTop: 2 }}>
                {item.role}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {item.project} · {item.branch}
              </p>
            </div>
          </div>
        </div>

        {/* Task info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <p
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              marginBottom: 10,
            }}
          >
            TASK DETAILS
          </p>
          <div className="flex items-center justify-between mb-2">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              {item.task}
            </p>
            <span
              style={{
                fontSize: 9,
                fontWeight: 800,
                padding: "3px 10px",
                borderRadius: 20,
                background: `${statusColor}18`,
                color: statusColor,
              }}
            >
              {item.status === "done" ? "Done" : "Partial"}
            </span>
          </div>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            Completed: {item.time}
          </p>
        </div>

        {/* Worker's notes */}
        <div
          className="rounded-2xl p-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <p
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              marginBottom: 10,
            }}
          >
            WORKER NOTES &amp; COMMENTS
          </p>
          <div className="rounded-xl p-3" style={{ background: T.inputBg }}>
            <p
              style={{
                color: T.text,
                fontSize: 12,
                lineHeight: 1.65,
                fontStyle: "italic",
              }}
            >
              "{item.comment}"
            </p>
          </div>
          <p style={{ color: T.textFaint, fontSize: 9, marginTop: 8 }}>
            Submitted by {item.name} · {item.time}
          </p>
        </div>

        {item.status === "partial" && (
          <div
            className="rounded-2xl p-4"
            style={{
              background: `${ORANGE}08`,
              border: `1px solid ${ORANGE}25`,
            }}
          >
            <p
              style={{
                color: ORANGE,
                fontWeight: 800,
                fontSize: 11,
                marginBottom: 6,
              }}
            >
              Follow-up Required
            </p>
            <p style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.5 }}>
              Task is partially completed. Supervisor should verify the
              remaining work and update the completion status once finished.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

const PERIODIC_CABANG_DATA = [
  { cab: "Jakarta", color: ORANGE, plan: 72, done: 58 },
  { cab: "Jawa Barat", color: BLUE, plan: 60, done: 41 },
  { cab: "Jawa Tengah", color: PURPLE, plan: 54, done: 46 },
  { cab: "Jawa Timur", color: TEAL, plan: 90, done: 72 },
  { cab: "Sumatera", color: "#F59E0B", plan: 36, done: 22 },
  { cab: "Bali", color: GREEN, plan: 48, done: 39 },
]

function genPeriodicForProject(p: ProyekItem) {
  const seed = p.id.charCodeAt(p.id.length - 1) * 7 + p.manpower * 3
  const mPlan = 6 + (seed % 4)
  const wPlan = 4 + (seed % 3)
  const dPlan = 6 + (seed % 5)
  const mDone = Math.round(mPlan * (0.4 + (seed % 60) / 100))
  const wDone = Math.round(wPlan * (0.5 + (seed % 50) / 100))
  const dDone = Math.round(dPlan * (0.55 + (seed % 45) / 100))
  return { mPlan, wPlan, dPlan, mDone, wDone, dDone }
}

function genPeriodicDayDot(
  proyekId: string,
  day: number,
): "green" | "orange" | "red" | null {
  if (day > 9) return null
  const seed =
    proyekId.charCodeAt(proyekId.length - 1) * 17 +
    day * 31 +
    proyekId.charCodeAt(0) * 7
  const v = seed % 10
  if (v < 5) return "green"
  if (v < 8) return "orange"
  return "red"
}

const AUG_CAL_ROWS: (number | null)[][] = (() => {
  const firstDay = 6
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ]
  while (cells.length % 7) cells.push(null)
  const rows: (number | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7))
  return rows
})()
const AUG_DAY_LABELS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]

interface TaskHistoryEntry {
  date: string
  displayDate: string
  area: string
  detail: string
  done: boolean
}
function genTaskHistory(
  taskName: string,
  proyekId: string,
): TaskHistoryEntry[] {
  const seed = taskName.charCodeAt(0) * 13 + proyekId.charCodeAt(0) * 7
  const MONTH_DATA = [
    { mIdx: 0, mLabel: "Jan", year: 2025, days: 31 },
    { mIdx: 1, mLabel: "Feb", year: 2025, days: 28 },
    { mIdx: 2, mLabel: "Mar", year: 2025, days: 31 },
    { mIdx: 3, mLabel: "Apr", year: 2025, days: 30 },
    { mIdx: 4, mLabel: "Mei", year: 2025, days: 31 },
    { mIdx: 5, mLabel: "Jun", year: 2025, days: 30 },
    { mIdx: 6, mLabel: "Jul", year: 2025, days: 31 },
    { mIdx: 7, mLabel: "Agt", year: 2025, days: 31 },
    { mIdx: 8, mLabel: "Sep", year: 2025, days: 30 },
    { mIdx: 9, mLabel: "Okt", year: 2025, days: 31 },
    { mIdx: 10, mLabel: "Nov", year: 2025, days: 30 },
    { mIdx: 11, mLabel: "Des", year: 2025, days: 31 },
    { mIdx: 0, mLabel: "Jan", year: 2026, days: 31 },
    { mIdx: 1, mLabel: "Feb", year: 2026, days: 28 },
    { mIdx: 2, mLabel: "Mar", year: 2026, days: 31 },
    { mIdx: 3, mLabel: "Apr", year: 2026, days: 30 },
    { mIdx: 4, mLabel: "Mei", year: 2026, days: 31 },
    { mIdx: 5, mLabel: "Jun", year: 2026, days: 30 },
    { mIdx: 6, mLabel: "Jul", year: 2026, days: 31 },
    { mIdx: 7, mLabel: "Agt", year: 2026, days: 9 },
  ]
  const areas = [
    "LANTAI ALL AREA",
    "BASEMENT 1 - ZONA A",
    "BASEMENT 1 - ZONA B",
    "PARKIR-ZONA A",
    "KANTIN LOBY",
    "EXTERNAL SELATAN",
    "LOBBY",
    "BASEMENT 2 - ZONA A",
  ]
  const details = [
    "ZONA 1",
    "ZONA 2",
    "ZONA 2A",
    "ZONA 2B",
    "ZONA 3",
    "MAIN AREA",
  ]
  const results: TaskHistoryEntry[] = []
  MONTH_DATA.forEach(({ mIdx, mLabel, year, days }) => {
    const count = 1 + ((seed + mIdx) % 4)
    for (let i = 0; i < count; i++) {
      const d2 = 1 + ((seed * (i + 1) * 3 + mIdx * 7) % days)
      const dd = String(d2).padStart(2, "0")
      const mm = String(mIdx + 1).padStart(2, "0")
      results.push({
        date: `${dd}-${mm}-${year}`,
        displayDate: `${d2} ${mLabel} ${year}`,
        area: areas[(seed + i + mIdx) % areas.length],
        detail: details[(seed * i + mIdx) % details.length],
        done: (seed + i + mIdx) % 6 !== 0,
      })
    }
  })
  return results
}

const PHOTO_SEEDS = [
  "floor-a",
  "floor-b",
  "floor-c",
  "wall-a",
  "wall-b",
  "clean-a",
  "clean-b",
  "spray-a",
]
function PeriodicTaskPhotoReport({
  taskName,
  proyekId,
  onBack,
  T,
  card,
}: {
  taskName: string
  proyekId: string
  onBack: () => void
  T: AppTheme
  card: object
}) {
  const history = genTaskHistory(taskName, proyekId)
  const ps = (s: string, w: number, h: number) =>
    `https://picsum.photos/seed/${s}/${w}/${h}`
  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={onBack}
        className="flex items-center gap-2 py-2 px-3 rounded-xl active:opacity-70 transition-all"
        style={{ background: T.inputBg }}
      >
        <ChevronLeftRoundedIcon sx={{ fontSize: 16, color: T.textSub }} />
        <span style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
          Kembali ke daftar {taskName}
        </span>
      </button>
      <div className="rounded-2xl p-3" style={card}>
        <div className="flex items-center justify-between mb-2">
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 13,
              fontFamily: FPOP,
            }}
          >
            {taskName}
          </p>
          <span style={{ color: TEAL, fontSize: 9, fontWeight: 700 }}>
            {history.filter((h) => h.done).length}/{history.length} done
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {history.map((h, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden"
              style={{ border: `1px solid ${T.cardBorder}` }}
            >
              <div
                className="px-3 py-2 flex items-center justify-between"
                style={{ background: h.done ? `${GREEN}10` : `${RED}08` }}
              >
                <div>
                  <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
                    {h.displayDate}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>
                    {h.area} · {h.detail}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    padding: "2px 8px",
                    borderRadius: 20,
                    background: h.done ? `${GREEN}18` : `${RED}12`,
                    color: h.done ? GREEN : RED,
                  }}
                >
                  {h.done ? "Done" : "Pending"}
                </span>
              </div>
              {h.done && (
                <div
                  className="grid grid-cols-3 gap-1 p-2"
                  style={{ background: T.inputBg }}
                >
                  {(["Before", "Progress", "After"] as const).map(
                    (label, pi) => (
                      <div key={label} className="flex flex-col gap-0.5">
                        <div
                          className="rounded-lg overflow-hidden"
                          style={{ height: 64, background: T.trackColor }}
                        >
                          <img
                            src={ps(
                              `${PHOTO_SEEDS[(i + pi) % PHOTO_SEEDS.length]}-${taskName}-${i}-${pi}`,
                              120,
                              80,
                            )}
                            alt={label}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              ;(e.target as HTMLImageElement).style.display =
                                "none"
                            }}
                          />
                        </div>
                        <p
                          style={{
                            color: T.textFaint,
                            fontSize: 7,
                            fontWeight: 700,
                            textAlign: "center",
                          }}
                        >
                          {label}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PeriodicSearchResults({
  query,
  proyekId,
}: {
  query: string
  proyekId: string
}) {
  const { T } = useTheme()
  const [period, setPeriod] = useState<"bulan" | "tahun" | "semua">("bulan")

  const allTasks = [
    "KRISTALISASI",
    "COATING",
    "GLASS CLEANING",
    "GENERAL CLEANING",
    "WASHING",
    "SPOTING",
    "POLISHING",
    "STRIPPING",
    "BRUSHING",
    "HIGH DUSTING",
    "DUSTING",
    "MOPING",
    "SWEEPING DEEP",
    "SCRUBBING",
    "VACUUMING",
    "SWEEPING",
    "MOPPING",
    "DUSTING RINGAN",
    "LITTER PICKING",
    "SANITASI MEJA",
  ]
  const q = query.toLowerCase().trim()
  const taskMatched = allTasks.filter((t) => t.toLowerCase().includes(q))
  const isAreaSearch = taskMatched.length === 0

  const results = (isAreaSearch ? allTasks : taskMatched).flatMap((t) =>
    genTaskHistory(t, proyekId)
      .filter((h) => (isAreaSearch ? h.area.toLowerCase().includes(q) : true))
      .map((h) => ({ ...h, taskName: t })),
  )

  const bulanCount = results.filter((r) => r.date.includes("-08-2026")).length
  const tahunCount = results.filter((r) => r.date.endsWith("2026")).length
  const semuaCount = results.length
  const bulanDone = results.filter(
    (r) => r.date.includes("-08-2026") && r.done,
  ).length
  const tahunDone = results.filter(
    (r) => r.date.endsWith("2026") && r.done,
  ).length
  const semuaDone = results.filter((r) => r.done).length

  const filtered =
    period === "bulan"
      ? results.filter((r) => r.date.includes("-08-2026"))
      : period === "tahun"
        ? results.filter((r) => r.date.endsWith("2026"))
        : results
  const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date))

  const cs: React.CSSProperties = {
    background: T.card,
    border: `1px solid ${T.cardBorder}`,
  }

  return (
    <div className="rounded-2xl overflow-hidden" style={cs}>
      <div
        className="px-4 pt-3 pb-2.5"
        style={{ borderBottom: `1px solid ${T.divider}` }}
      >
        <p
          style={{
            color: T.textFaint,
            fontSize: 10,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          Hasil pencarian: "{query}"
        </p>
        <div className="grid grid-cols-3 gap-2">
          {([
            {
              key: "bulan" as const,
              label: "This Month",
              count: bulanCount,
              done: bulanDone,
              color: TEAL,
            },
            {
              key: "tahun" as const,
              label: "This Year",
              count: tahunCount,
              done: tahunDone,
              color: BLUE,
            },
            {
              key: "semua" as const,
              label: "All",
              count: semuaCount,
              done: semuaDone,
              color: PURPLE,
            },
          ] as const).map(({ key, label, count, done, color }) => (
            <button
              key={key}
              onClick={() => setPeriod(key)}
              className="rounded-xl p-2.5 text-center transition-all active:scale-95"
              style={
                period === key
                  ? { background: `${color}18`, border: `1.5px solid ${color}` }
                  : {
                      background: T.inputBg,
                      border: `1px solid ${T.cardBorder}`,
                    }
              }
            >
              <p
                style={{
                  color: period === key ? color : T.text,
                  fontWeight: 900,
                  fontSize: 20,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                {count}
              </p>
              <p
                style={{
                  color: period === key ? color : T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  marginTop: 3,
                }}
              >
                {label}
              </p>
              <div
                style={{ height: 1, background: T.divider, margin: "5px 0" }}
              />
              <p
                style={{
                  color: GREEN,
                  fontWeight: 800,
                  fontSize: 11,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                {done}
              </p>
              <p style={{ color: T.textFaint, fontSize: 7, marginTop: 2 }}>
                Done
              </p>
            </button>
          ))}
        </div>
      </div>
      {sorted.length === 0 ? (
        <div className="px-4 py-6 text-center">
          <span style={{ fontSize: 24 }}>🔍</span>
          <p style={{ color: T.textFaint, fontSize: 11, marginTop: 4 }}>
            Tidak ditemukan "{query}"
          </p>
          <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
            Coba kata kunci lain
          </p>
        </div>
      ) : (
        <>
          <div className="px-4 py-1.5" style={{ background: T.inputBg }}>
            <span style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
              {sorted.length} CATATAN ·{" "}
              {period === "bulan"
                ? "AGUSTUS 2026"
                : period === "tahun"
                  ? "TAHUN 2026"
                  : "SEMUA PERIODE"}
            </span>
          </div>
          {sorted.slice(0, 12).map((r, i) => (
            <div
              key={i}
              className="px-4 py-2.5 flex items-center gap-3"
              style={{ borderTop: `1px solid ${T.divider}` }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: r.done ? `${GREEN}18` : `${RED}12` }}
              >
                {r.done ? (
                  <CheckCircleRoundedIcon sx={{ fontSize: 13, color: GREEN }} />
                ) : (
                  <HourglassEmptyRoundedIcon
                    sx={{ fontSize: 12, color: RED }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
                  {r.taskName}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                  {r.area} · {r.displayDate}
                </p>
              </div>
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 800,
                  padding: "2px 7px",
                  borderRadius: 20,
                  flexShrink: 0,
                  background: r.done ? `${GREEN}15` : `${RED}12`,
                  color: r.done ? GREEN : RED,
                }}
              >
                {r.done ? "Done" : "Pending"}
              </span>
            </div>
          ))}
          {sorted.length > 12 && (
            <div
              className="px-4 py-2 text-center"
              style={{ borderTop: `1px solid ${T.divider}` }}
            >
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                +{sorted.length - 12} catatan lainnya
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function PeriodicProjectDetail({
  selProyek,
  detailTab,
  T,
  card,
}: {
  selProyek: ProyekItem
  detailTab: "monthly" | "weekly"
  T: AppTheme
  card: object
}) {
  const [selDay, setSelDay] = useState(9)
  const [photoTask, setPhotoTask] = useState<string | null>(null)

  const d = genPeriodicForProject(selProyek)
  const tPlan = d.mPlan + d.wPlan
  const tDone = d.mDone + d.wDone
  const totPct = Math.round((tDone / tPlan) * 100)
  const totCol = totPct >= 80 ? GREEN : totPct >= 60 ? ORANGE : RED
  const cabColor =
    PERIODIC_CABANG_DATA.find((c) => c.cab === selProyek.cabang)?.color ??
    ORANGE

  const sections = [
    {
      key: "monthly" as const,
      label: "Monthly",
      plan: d.mPlan,
      done: d.mDone,
      color: PURPLE,
    },
    {
      key: "weekly" as const,
      label: "Weekly",
      plan: d.wPlan,
      done: d.wDone,
      color: TEAL,
    },
  ]
  const sel = sections.find((s) => s.key === detailTab)!
  const selPct = Math.round((sel.done / sel.plan) * 100)
  const selCol = selPct >= 80 ? GREEN : selPct >= 60 ? ORANGE : RED
  const taskNames: Record<string, string[]> = {
    monthly: [
      "KRISTALISASI",
      "COATING",
      "GLASS CLEANING",
      "GENERAL CLEANING",
      "WASHING",
      "SPOTING",
      "POLISHING",
      "STRIPPING",
    ],
    weekly: [
      "BRUSHING",
      "HIGH DUSTING",
      "DUSTING",
      "MOPING",
      "SWEEPING DEEP",
      "SCRUBBING",
      "VACUUMING",
    ],
  }
  const areas = [
    "BASEMENT 1 - ZONA A",
    "BASEMENT 1 - ZONA B",
    "BASEMENT 2 - ZONA A",
    "PARKIR8-ZONA A",
    "KANTIN-1",
    "EXTERNAL-SELATAN",
    "ALL AREA",
    "LOBBY",
  ]

  const TODAY = 9
  const isFuture = selDay > TODAY
  const dayDotCol = isFuture
    ? "planned"
    : genPeriodicDayDot(selProyek.id, selDay)
  const dayTaskCount = 2 + ((selProyek.id.charCodeAt(0) * selDay) % 3)
  const dayDoneCount = isFuture
    ? 0
    : dayDotCol === "green"
      ? dayTaskCount
      : dayDotCol === "orange"
        ? Math.ceil(dayTaskCount / 2)
        : 0
  const DAY_TASK_POOL = [
    "SWEEPING",
    "MOPPING",
    "DUSTING RINGAN",
    "LITTER PICKING",
    "SANITASI MEJA",
    "HIGH DUSTING",
    "SCRUBBING",
    "VACUUMING",
  ]
  const dayTasks = DAY_TASK_POOL.slice(0, dayTaskCount).map((name, i) => ({
    name,
    area: areas[i % 8],
    done: isFuture ? false : i < dayDoneCount,
    planned: isFuture,
  }))

  if (photoTask) {
    return (
      <PeriodicTaskPhotoReport
        taskName={photoTask}
        proyekId={selProyek.id}
        onBack={() => setPhotoTask(null)}
        T={T}
        card={card}
      />
    )
  }

  return (
    <>
      {/* Summary card */}
      <div className="rounded-2xl p-4" style={card}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${cabColor}18` }}
          >
            <WorkRoundedIcon sx={{ fontSize: 20, color: cabColor }} />
          </div>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 13,
                fontFamily: FPOP,
                lineHeight: 1.2,
              }}
            >
              {selProyek.nama}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              {selProyek.kode} · {selProyek.cabang}
            </p>
          </div>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `${totCol}12`,
              border: `2px solid ${totCol}35`,
            }}
          >
            <span
              style={{
                color: totCol,
                fontWeight: 900,
                fontSize: 16,
                fontFamily: FPOP,
              }}
            >
              {totPct}%
            </span>
          </div>
        </div>
        <p style={{ color: T.textFaint, fontSize: 9, marginBottom: 6 }}>
          Plan this month: {tPlan} tasks · Done: {tDone} tasks
        </p>
        <div
          className="rounded-full overflow-hidden mb-3"
          style={{ height: 6, background: T.trackColor }}
        >
          <div
            style={{
              width: `${totPct}%`,
              height: "100%",
              background: cabColor,
              borderRadius: 9999,
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {sections.map((s) => {
            const pct = Math.round((s.done / s.plan) * 100)
            return (
              <div
                key={s.key}
                className="rounded-xl p-2.5 text-center"
                style={{ background: T.inputBg }}
              >
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 15,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {pct}%
                </p>
                <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                  {s.label}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8 }}>
                  {s.done}/{s.plan}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Calendar */}
      <div className="rounded-2xl p-3" style={card}>
        <div className="flex items-center justify-between mb-2.5">
          <p
            style={{
              color: T.text,
              fontWeight: 800,
              fontSize: 12,
              fontFamily: FPOP,
            }}
          >
            Agustus 2026
          </p>
          <div className="flex items-center gap-3">
            {[
              { c: GREEN, l: "Done" },
              { c: ORANGE, l: "Partial" },
              { c: RED, l: "Pending" },
            ].map((x) => (
              <div key={x.l} className="flex items-center gap-1">
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: x.c,
                    display: "inline-block",
                  }}
                />
                <span style={{ color: T.textFaint, fontSize: 8 }}>{x.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 mb-1">
          {AUG_DAY_LABELS.map((l) => (
            <div
              key={l}
              style={{
                textAlign: "center",
                fontSize: 8,
                fontWeight: 700,
                color: T.textFaint,
              }}
            >
              {l}
            </div>
          ))}
        </div>
        {AUG_CAL_ROWS.map((row, ri) => (
          <div key={ri} className="grid grid-cols-7 mb-0.5">
            {row.map((day, di) => {
              const isPast = day !== null && day <= TODAY
              const isFut = day !== null && day > TODAY
              const isToday = day === TODAY
              const isSel = day === selDay
              const dot = isPast ? genPeriodicDayDot(selProyek.id, day!) : null
              const dotColor =
                dot === "green"
                  ? GREEN
                  : dot === "orange"
                    ? ORANGE
                    : dot === "red"
                      ? RED
                      : null
              return (
                <button
                  key={di}
                  disabled={!day}
                  onClick={() => {
                    if (day) setSelDay(day)
                  }}
                  style={{
                    textAlign: "center",
                    padding: "3px 0",
                    fontSize: 10,
                    fontWeight: isSel ? 900 : 600,
                    borderRadius: 6,
                    position: "relative",
                    background: isSel
                      ? isFut
                        ? BLUE
                        : cabColor
                      : isToday
                        ? `${cabColor}22`
                        : "transparent",
                    color: isSel
                      ? "white"
                      : isToday
                        ? cabColor
                        : isFut
                          ? T.textSub
                          : day
                            ? T.text
                            : "transparent",
                  }}
                >
                  {day ?? ""}
                  {dotColor && (
                    <span
                      style={{
                        position: "absolute",
                        bottom: 1,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: isSel ? 4 : 3,
                        height: isSel ? 4 : 3,
                        borderRadius: "50%",
                        background: isSel ? "white" : dotColor,
                        display: "block",
                      }}
                    />
                  )}
                  {isFut && !isSel && day && (
                    <span
                      style={{
                        position: "absolute",
                        bottom: 1,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 3,
                        height: 3,
                        borderRadius: "50%",
                        background: `${BLUE}50`,
                        display: "block",
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      {/* Daily tasks */}
      <div
        className="rounded-2xl"
        style={{
          background: (card as any).background,
          border: (card as any).border,
          overflow: "visible",
        }}
      >
        <div
          className="px-4 py-2.5 flex items-center justify-between rounded-t-2xl"
          style={{ borderBottom: `1px solid ${T.divider}`, background: T.card }}
        >
          <div>
            <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
              {isFuture ? "Rencana Pekerjaan" : "Pekerjaan Harian"} — {selDay}{" "}
              Agustus
            </p>
            {isFuture ? (
              <p
                style={{
                  color: BLUE,
                  fontSize: 9,
                  fontWeight: 700,
                  marginTop: 1,
                }}
              >
                📅 {dayTaskCount} tugas dijadwalkan
              </p>
            ) : dayTaskCount - dayDoneCount > 0 ? (
              <p
                style={{
                  color: RED,
                  fontSize: 9,
                  fontWeight: 700,
                  marginTop: 1,
                }}
              >
                ⚠ {dayTaskCount - dayDoneCount} tasks not yet done
              </p>
            ) : (
              <p
                style={{
                  color: GREEN,
                  fontSize: 9,
                  fontWeight: 700,
                  marginTop: 1,
                }}
              >
                ✓ All tasks done
              </p>
            )}
          </div>
          <span
            style={{
              fontSize: 9,
              fontWeight: 800,
              padding: "3px 9px",
              borderRadius: 20,
              background: isFuture
                ? `${BLUE}15`
                : dayDotCol === "green"
                  ? `${GREEN}15`
                  : dayDotCol === "orange"
                    ? `${ORANGE}15`
                    : `${RED}15`,
              color: isFuture
                ? BLUE
                : dayDotCol === "green"
                  ? GREEN
                  : dayDotCol === "orange"
                    ? ORANGE
                    : RED,
              border: `1px solid ${
                isFuture
                  ? BLUE
                  : dayDotCol === "green"
                    ? GREEN
                    : dayDotCol === "orange"
                      ? ORANGE
                      : RED
              }30`,
            }}
          >
            {isFuture
              ? `${dayTaskCount} plan`
              : `${dayDoneCount}/${dayTaskCount} done`}
          </span>
        </div>
        <div
          className="rounded-b-2xl"
          style={{
            background: T.card,
            border: `1px solid ${T.cardBorder}`,
            borderTop: "none",
          }}
        >
          {dayTasks.map((t, i) => (
            <div
              key={i}
              className="px-4 py-3 flex items-center gap-3"
              style={{
                borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                background: t.planned
                  ? `${BLUE}06`
                  : !t.done
                    ? `${RED}06`
                    : "transparent",
              }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: t.planned
                    ? `${BLUE}15`
                    : t.done
                      ? `${GREEN}18`
                      : `${RED}15`,
                }}
              >
                {t.planned ? (
                  <AccessTimeRoundedIcon sx={{ fontSize: 15, color: BLUE }} />
                ) : t.done ? (
                  <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                ) : (
                  <HourglassEmptyRoundedIcon
                    sx={{ fontSize: 15, color: RED }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: t.planned ? BLUE : t.done ? T.text : RED,
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                >
                  {t.name}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>{t.area}</p>
              </div>
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 800,
                  padding: "3px 8px",
                  borderRadius: 20,
                  background: t.planned
                    ? `${BLUE}15`
                    : t.done
                      ? `${GREEN}15`
                      : `${RED}15`,
                  color: t.planned ? BLUE : t.done ? GREEN : RED,
                  border: `1px solid ${
                    t.planned ? BLUE : t.done ? GREEN : RED
                  }25`,
                }}
              >
                {t.planned ? "Planned" : t.done ? "Done" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Task list */}
      <div className="rounded-2xl overflow-hidden" style={card}>
        <div
          className="px-4 py-2.5 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
            {sel.label} Tasks — Agustus 2026
          </p>
          <div
            className="px-2 py-0.5 rounded-full"
            style={{ background: `${selCol}18` }}
          >
            <span style={{ color: selCol, fontSize: 9, fontWeight: 800 }}>
              {selPct}% done
            </span>
          </div>
        </div>
        <div
          className="flex flex-col divide-y"
          style={{ borderColor: T.divider }}
        >
          {taskNames[detailTab].slice(0, sel.plan).map((name, i) => {
            const isDone = i < sel.done
            return (
              <button
                key={i}
                onClick={() => setPhotoTask(name)}
                className="w-full text-left px-4 py-2.5 flex items-center gap-3 active:opacity-70 transition-all"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: isDone ? `${GREEN}18` : `${RED}12` }}
                >
                  {isDone ? (
                    <CheckCircleRoundedIcon
                      sx={{ fontSize: 14, color: GREEN }}
                    />
                  ) : (
                    <HourglassEmptyRoundedIcon
                      sx={{ fontSize: 13, color: RED }}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: isDone ? T.text : T.textSub,
                      fontWeight: 700,
                      fontSize: 10,
                    }}
                  >
                    {name}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 8 }}>
                    {areas[i % 8]}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: 20,
                      background: isDone ? `${GREEN}15` : `${RED}12`,
                      color: isDone ? GREEN : RED,
                    }}
                  >
                    {isDone ? "Done" : "Pending"}
                  </span>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 13, color: T.textFaint }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div style={{ height: 4 }} />
    </>
  )
}

export default function PeriodicRekapScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }
  const [level, setLevel] = useState<PeriodicLevel>("nasional")
  const [selCabang, setSelCabang] = useState<string>("")
  const [selProyek, setSelProyek] = useState<ProyekItem | null>(null)
  const [detailTab, setDetailTab] = useState<"monthly" | "weekly">("monthly")
  const [searchQ, setSearchQ] = useState("")
  const [showAllActivity, setShowAllActivity] = useState(false)
  const [selActivity, setSelActivity] = useState<LatestActivity | null>(null)

  const totPlan = PERIODIC_CABANG_DATA.reduce((s, c) => s + c.plan, 0)
  const totDone = PERIODIC_CABANG_DATA.reduce((s, c) => s + c.done, 0)
  const nasionalPct = Math.round((totDone / totPlan) * 100)
  const nasCol = nasionalPct >= 80 ? GREEN : nasionalPct >= 60 ? ORANGE : RED

  const cabProjects = PROYEK_LIST.filter((p) => p.cabang === selCabang)

  const goBack = () => {
    setSearchQ("")
    if (level === "project") setLevel("cabang")
    else if (level === "cabang") setLevel("nasional")
    else onClose()
  }

  const breadcrumb =
    level === "nasional"
      ? "National"
      : level === "cabang"
        ? `National › ${selCabang}`
        : `${selCabang} › ${selProyek?.nama}`

  if (selActivity) {
    return (
      <PeriodicActivityDetail
        item={selActivity}
        onBack={() => setSelActivity(null)}
      />
    )
  }

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={goBack}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 16,
                fontFamily: FPOP,
              }}
            >
              Rekap Pekerjaan Periodic
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{breadcrumb}</p>
          </div>
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${TEAL}18`, border: `1px solid ${TEAL}28` }}
          >
            <AssignmentTurnedInRoundedIcon sx={{ fontSize: 20, color: TEAL }} />
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-6 flex flex-col gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {/* NASIONAL LEVEL */}
        {level === "nasional" && (
          <>
            <div className="rounded-2xl p-4" style={card}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: 4,
                }}
              >
                NATIONAL ACHIEVEMENT — AUGUST 2026
              </p>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 22,
                      fontFamily: FPOP,
                    }}
                  >
                    {nasionalPct}% done
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    {totDone} dari {totPlan} rencana pekerjaan
                  </p>
                </div>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${nasCol}15`,
                    border: `2px solid ${nasCol}35`,
                  }}
                >
                  <span
                    style={{
                      color: nasCol,
                      fontWeight: 900,
                      fontSize: 20,
                      fontFamily: FPOP,
                    }}
                  >
                    {nasionalPct}%
                  </span>
                </div>
              </div>
              <div
                className="rounded-full overflow-hidden"
                style={{ height: 7, background: T.trackColor }}
              >
                <div
                  style={{
                    width: `${nasionalPct}%`,
                    height: "100%",
                    background: nasCol,
                    borderRadius: 9999,
                    transition: "width 0.5s ease",
                  }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {[
                  { label: "Plan This Month", val: totPlan, color: BLUE },
                  { label: "Completed", val: totDone, color: GREEN },
                  { label: "Not Done", val: totPlan - totDone, color: RED },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl p-2.5 text-center"
                    style={{ background: T.inputBg }}
                  >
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
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        marginTop: 2,
                        lineHeight: 1.3,
                      }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-4" style={card}>
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 13,
                  marginBottom: 12,
                }}
              >
                By Branch
              </p>
              <div className="flex flex-col gap-3">
                {PERIODIC_CABANG_DATA.map((c) => {
                  const pct = Math.round((c.done / c.plan) * 100)
                  const col = pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED
                  return (
                    <button
                      key={c.cab}
                      onClick={() => {
                        setSelCabang(c.cab)
                        setLevel("cabang")
                      }}
                      className="w-full text-left active:opacity-70 transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          style={{
                            color: c.color,
                            fontWeight: 800,
                            fontSize: 10,
                            width: 70,
                            flexShrink: 0,
                          }}
                        >
                          {c.cab.replace("Jawa ", "J.")}
                        </span>
                        <div className="flex-1" />
                        <span style={{ color: T.textFaint, fontSize: 9 }}>
                          {c.done}/{c.plan} tugas
                        </span>
                        <span
                          style={{
                            color: col,
                            fontWeight: 900,
                            fontSize: 11,
                            fontFamily: FPOP,
                            width: 34,
                            textAlign: "right",
                          }}
                        >
                          {pct}%
                        </span>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 13, color: T.textFaint }}
                        />
                      </div>
                      <div
                        className="rounded-full overflow-hidden"
                        style={{ height: 6, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background: c.color,
                            borderRadius: 9999,
                          }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Latest Activity Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.07em",
                  }}
                >
                  LATEST ACTIVITY
                </p>
                <button
                  onClick={() => setShowAllActivity((v) => !v)}
                  className="px-3 py-1.5 rounded-full active:scale-95 transition-all"
                  style={{
                    background: `${TEAL}15`,
                    border: `1px solid ${TEAL}30`,
                  }}
                >
                  <span style={{ color: TEAL, fontWeight: 800, fontSize: 10 }}>
                    {showAllActivity ? "Show Less" : "View Latest"}
                  </span>
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden" style={card}>
                {(showAllActivity
                  ? LATEST_ACTIVITY
                  : LATEST_ACTIVITY.slice(0, 4)
                ).map((a, i) => {
                  const statusColor = a.status === "done" ? GREEN : ORANGE
                  return (
                    <button
                      key={a.id}
                      onClick={() => setSelActivity(a)}
                      className="w-full text-left px-4 py-3.5 flex items-center gap-3 active:opacity-70 transition-all"
                      style={{
                        borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                        style={{
                          background: `${TEAL}18`,
                          color: TEAL,
                          fontFamily: FPOP,
                        }}
                      >
                        {a.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          style={{
                            color: T.text,
                            fontWeight: 800,
                            fontSize: 11,
                            fontFamily: FPOP,
                          }}
                        >
                          {a.name}
                        </p>
                        <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                          {a.role} · {a.project}
                        </p>
                        <p style={{ color: T.textFaint, fontSize: 9 }}>
                          <span style={{ color: TEAL, fontWeight: 700 }}>
                            {a.task}
                          </span>{" "}
                          · {a.time}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                        <span
                          style={{
                            fontSize: 8.5,
                            fontWeight: 800,
                            padding: "2px 8px",
                            borderRadius: 20,
                            background: `${statusColor}15`,
                            color: statusColor,
                          }}
                        >
                          {a.status === "done" ? "Done" : "Partial"}
                        </span>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 14, color: T.textFaint }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* CABANG LEVEL */}
        {level === "cabang" && (
          <>
            {(() => {
              const cabD = PERIODIC_CABANG_DATA.find(
                (c) => c.cab === selCabang,
              )!
              const pct = Math.round((cabD.done / cabD.plan) * 100)
              const col = pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED
              return (
                <div className="rounded-2xl p-4" style={card}>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      marginBottom: 4,
                    }}
                  >
                    CAPAIAN {selCabang.toUpperCase()} — AGUSTUS 2026
                  </p>
                  <div className="flex items-center justify-between mb-2">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                      }}
                    >
                      {pct}% done
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 10 }}>
                      {cabD.done}/{cabD.plan} tugas
                    </p>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ height: 6, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        background: col,
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                </div>
              )
            })()}

            <div className="rounded-2xl overflow-hidden" style={card}>
              <div
                className="px-4 py-3"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                  Project di {selCabang} ({cabProjects.length})
                </p>
              </div>
              <div className="flex flex-col">
                {cabProjects.map((p, i) => {
                  const pd = genPeriodicForProject(p)
                  const tP = pd.mPlan + pd.wPlan + pd.dPlan
                  const tD = pd.mDone + pd.wDone + pd.dDone
                  const pct = Math.round((tD / tP) * 100)
                  const col = pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED
                  const cabColor =
                    PERIODIC_CABANG_DATA.find((c) => c.cab === selCabang)
                      ?.color ?? ORANGE
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelProyek(p)
                        setLevel("project")
                        setDetailTab("monthly")
                      }}
                      className="w-full text-left active:bg-opacity-50 transition-all"
                      style={{
                        borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                      }}
                    >
                      <div className="px-4 py-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex-1 min-w-0 pr-2">
                            <p
                              style={{
                                color: T.text,
                                fontWeight: 800,
                                fontSize: 11,
                                lineHeight: 1.3,
                              }}
                            >
                              {p.nama}
                            </p>
                            <p style={{ color: T.textFaint, fontSize: 9 }}>
                              {p.kode} · {tD}/{tP} tugas
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span
                              style={{
                                color: col,
                                fontWeight: 900,
                                fontSize: 13,
                                fontFamily: FPOP,
                              }}
                            >
                              {pct}%
                            </span>
                            <ChevronRightRoundedIcon
                              sx={{ fontSize: 13, color: T.textFaint }}
                            />
                          </div>
                        </div>
                        <div
                          className="rounded-full overflow-hidden"
                          style={{ height: 4, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              background: cabColor,
                              borderRadius: 9999,
                            }}
                          />
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* PROJECT LEVEL */}
        {level === "project" && selProyek && (
          <>
            <div
              className="rounded-2xl px-3 py-2.5 flex items-center gap-2"
              style={
                {
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                } as React.CSSProperties
              }
            >
              <SearchRoundedIcon
                sx={{ fontSize: 16, color: T.textFaint, flexShrink: 0 }}
              />
              <input
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Cari kategori pekerjaan (misal: Sweeping)..."
                style={
                  {
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: T.text,
                    fontSize: 11,
                    fontWeight: 600,
                  } as React.CSSProperties
                }
              />
              {searchQ.length > 0 && (
                <button onClick={() => setSearchQ("")}>
                  <span
                    style={{ color: T.textFaint, fontSize: 16, lineHeight: 1 }}
                  >
                    ×
                  </span>
                </button>
              )}
            </div>
            {searchQ.trim().length > 0 ? (
              <PeriodicSearchResults
                query={searchQ.trim()}
                proyekId={selProyek.id}
              />
            ) : (
              <PeriodicProjectDetail
                selProyek={selProyek}
                detailTab={detailTab}
                T={T}
                card={card}
              />
            )}
          </>
        )}
      </div>

      {/* Sticky tab bar — project level only */}
      {level === "project" &&
        selProyek &&
        (() => {
          const pd = genPeriodicForProject(selProyek)
          const tabs = [
            {
              key: "monthly" as const,
              label: "Monthly",
              done: pd.mDone,
              plan: pd.mPlan,
              color: PURPLE,
            },
            {
              key: "weekly" as const,
              label: "Weekly",
              done: pd.wDone,
              plan: pd.wPlan,
              color: TEAL,
            },
          ]
          return (
            <div
              className="flex-shrink-0 flex gap-2 px-4 pt-2 pb-3"
              style={{ background: T.bg, borderTop: `1px solid ${T.divider}` }}
            >
              {tabs.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setDetailTab(s.key)}
                  className="flex-1 py-2.5 rounded-2xl flex flex-col items-center transition-all active:scale-95"
                  style={
                    detailTab === s.key
                      ? {
                          background: s.color,
                          boxShadow: `0 4px 12px ${s.color}40`,
                        }
                      : {
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  <p
                    style={{
                      color: detailTab === s.key ? "white" : T.text,
                      fontWeight: 900,
                      fontSize: 12,
                      fontFamily: FPOP,
                    }}
                  >
                    {s.label}
                  </p>
                  <p
                    style={{
                      color:
                        detailTab === s.key
                          ? "rgba(255,255,255,0.75)"
                          : T.textFaint,
                      fontSize: 9,
                      marginTop: 1,
                    }}
                  >
                    {s.done}/{s.plan}
                  </p>
                </button>
              ))}
            </div>
          )
        })()}
    </div>
  )
}
