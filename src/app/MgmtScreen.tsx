import React, { useState } from "react"
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import CheckRoundedIcon from "@mui/icons-material/CheckRounded"
import HourglassEmptyRoundedIcon from "@mui/icons-material/HourglassEmptyRounded"
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded"
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded"
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded"
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded"
import FlightRoundedIcon from "@mui/icons-material/FlightRounded"
import { useTheme, ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"

// ── Types & Data ──────────────────────────────────────────────────────────────
export type MgmtLevel = "Field Manager" | "Operation Manager" | "General Manager" | "Vice President"

export const MGMT_LEVEL_SHORT: Record<MgmtLevel, string> = {
  "Field Manager": "FM",
  "Operation Manager": "OM",
  "General Manager": "GM",
  "Vice President": "VP",
}
export const MGMT_LEVEL_COLOR: Record<MgmtLevel, string> = {
  "Field Manager": ORANGE,
  "Operation Manager": BLUE,
  "General Manager": PURPLE,
  "Vice President": RED,
}
export const MGMT_LEVEL_TARGET: Record<MgmtLevel, number> = {
  "Field Manager": 2,
  "Operation Manager": 2,
  "General Manager": 1,
  "Vice President": 0,
}

export const CABANG_LIST = [
  "Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Sumatera",
  "Bali",
  "Cabang RRA",
]
export const CABANG_COLOR: Record<string, string> = {
  Jakarta: ORANGE,
  "Jawa Barat": BLUE,
  "Jawa Tengah": TEAL,
  "Jawa Timur": PURPLE,
  Sumatera: GREEN,
  Bali: RED,
  "Cabang RRA": "#8B5CF6",
}

export interface MgmtMember {
  id: string
  nama: string
  initials: string
  level: MgmtLevel
  cabang: string
  proyek: string
  checkIn: string | null
  todayVisits: number
  monthVisits: number
  monthTarget: number
  prevMonthVisits: number
  prevMonthTarget: number
}

// August 9 2026: expected by today for FM (48/month) = ceil(48×9/31)=14
export const REAL_PROJECT_DIRECTORY = [
  "MARKETING GALLERY FOUR SEASONS RESIDENCE",
  "CIPUTRA WORLD JAKARTA ESTATE",
  "CIPUTRA WORLD JAKARTA FACADE",
  "CIPUTRA WORLD JAKARTA - OFFICE",
  "CIPUTRA MALL SEMARANG",
  "CIPUTRA WORLD 2 JAKARTA - OFFICE",
  "APARTMENT CIPUTRA INTERNATIONAL",
  "OFFICE BOY CIPUTRA INTERNATIONAL",
  "CIPUTRA WORLD SURABAYA II",
  "CIPUTRA WORLD SURABAYA II (PEST CONTROL)",
  "MENTENG REGENCY",
  "HARCO PASAR BARU",
  "SEQUIS CENTER",
  "SEQUIS TOWER",
  "PT. VALE EKSPLORASI INDONESIA",
  "GP PLAZA (CLEANING)",
  "PT. GOVINDO",
  "BIG MALL SAMARINDA",
  "GALERY JOGJAKARTA",
  "HERMES PLACE POLONIA",
  "TUNJUNGAN PLAZA 5 MALL",
  "THE PINNACLE APARTMENT",
  "WARHOL APARTMENT",
  "MARQUIS DE LAFAYATTE APARTMENT",
  "CENTRAL CITY SEMARANG",
  "MALL PARAGON",
  "CIBINONG CITY MALL",
  "KOMPLEK DUTA MERLIN",
  "DARMAWANGSA SQUARE",
  "THE MANSION KEMAYORAN (JASMINE)",
  "GOLF RESIDENCE KEMAYORAN",
  "GREEN SEDAYU APARTMENT",
  "APARTMENT PIK TOKYO RIVERSIDE",
  "THE PAPILION KEMANG",
  "TRANS BALI (TRANSMART STORE)",
  "PLN - PLTP LAHENDONG I & II",
] as const

const REAL_MANAGER_NAMES = [
  "YONGKI WIDYARI",
  "BAMBANG BASUKI RAHMAT",
  "SUPRAYITNO",
  "MUHAMMAD AMIR YAHYA",
  "I KADEK FRADITA ADRIANA",
  "ADE ANA",
  "SUMARNA",
  "DENI PERMANA",
  "SARIPUDIN",
  "DOEDIK",
  "SLAMET ARIANTO",
  "MUHAMMAD ARIZAL BUSJRO",
  "AGUNG ERNAWANTO",
  "ADMIN - PEST CONTROL",
  "ANGRI SASETIO",
  "ANDI PRAMBUDI",
  "IFAN SUHENDRA",
  "MUHAMMAD KHAERUDIN",
  "I MADE GUNAWAN ADI SAPUTRA",
  "HERI EKA PUTRA",
  "SUMARTONO",
  "BODI KENCANA",
  "A MASDAR IRAWAN",
  "RISMAN EFENDY",
  "SUHERMAN",
  "ADMIN - LAZADA",
  "LISBETH HUTAURUK",
  "NURHASAN",
  "HUSNI MUBARAK",
  "ARIFIN HIDAYAT",
  "FARAH VIRGI PUTRI SHAFIRRA",
  "AGUNG WARSITO",
] as const

export function projectBranch(project: string): string {
  if (/SURABAYA|TUNJUNGAN/.test(project)) return "Jawa Timur"
  if (/SEMARANG|PARAGON|JOGJAKARTA|LAFAYATTE/.test(project))
    return "Jawa Tengah"
  if (/BALI/.test(project)) return "Bali"
  if (/POLONIA/.test(project)) return "Sumatera"
  if (/SAMARINDA/.test(project)) return "Cabang RRA"
  if (/LAHENDONG|VALE/.test(project)) return "Cabang RRA"
  if (/CIBINONG/.test(project)) return "Jawa Barat"
  return "Jakarta"
}

function managerInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((part) => part !== "-")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
}

// Names and project spellings mirror the operational lists supplied by the user.
export const MGMT_TEAM: MgmtMember[] = REAL_MANAGER_NAMES.map((nama, index) => {
  const proyek = REAL_PROJECT_DIRECTORY[index % REAL_PROJECT_DIRECTORY.length]
  const monthVisits = 18 + ((index * 7) % 17)
  const isYongki = nama === "YONGKI WIDYARI"
  const level: MgmtLevel = isYongki
    ? "General Manager"
    : index % 4 === 1
      ? "Operation Manager"
      : index % 4 === 2
        ? "Field Manager"
        : index % 4 === 3
          ? "Operation Manager"
          : "Field Manager"
  return {
    id: `manager-${String(index + 1).padStart(2, "0")}`,
    nama,
    initials: managerInitials(nama),
    level,
    cabang: projectBranch(proyek),
    proyek,
    checkIn:
      index % 6 === 4
        ? null
        : `${String(7 + (index % 3)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}`,
    todayVisits: index % 6 === 4 ? 0 : 1 + (index % 2),
    monthVisits,
    monthTarget: 44,
    prevMonthVisits: Math.min(44, monthVisits + 5),
    prevMonthTarget: 44,
  }
})

const MGMT_CHECKLIST_DB = [
  {
    cat: "MESIN",
    name: "Machine Condition",
    details: ["Damaged", "Good"],
    photo: true,
  },
  {
    cat: "MESIN",
    name: "Machine Sound",
    details: ["Problem", "Good"],
    photo: true,
  },
  {
    cat: "MESIN",
    name: "Machine Body",
    details: ["Damaged", "Good"],
    photo: true,
  },
  {
    cat: "INSPEKSI",
    name: "Check Attendance",
    details: ["Compliant", "Non-Compliant"],
    photo: true,
  },
  {
    cat: "INSPEKSI",
    name: "Inspection Area",
    details: ["Compliant", "Non-Compliant"],
    photo: true,
  },
  {
    cat: "INSPEKSI",
    name: "Handover Process Monitoring",
    details: ["Non-Compliant", "Compliant"],
    photo: true,
  },
  {
    cat: "INSPEKSI",
    name: "Morning Shift Briefing",
    details: ["Compliant", "Non-Compliant"],
    photo: true,
  },
  {
    cat: "INSPEKSI",
    name: "Afternoon Shift Briefing",
    details: ["Non-Compliant", "Compliant"],
    photo: true,
  },
  {
    cat: "SUPERVISI",
    name: "Present at Briefing",
    details: ["Present", "Absent"],
    photo: true,
  },
  {
    cat: "SUPERVISI",
    name: "Check Grooming",
    details: ["Done", "Neat"],
    photo: true,
  },
  {
    cat: "SUPERVISI",
    name: "Meeting with PIC",
    details: ["Done", "Not Done"],
    photo: true,
  },
  {
    cat: "EQUIPMENT_AND_CHEMICAL",
    name: "Equipment Cleanliness",
    details: ["Adequate", "Inadequate"],
    photo: true,
  },
  {
    cat: "EQUIPMENT_AND_CHEMICAL",
    name: "Fit for Use",
    details: ["Adequate", "Inadequate"],
    photo: true,
  },
  {
    cat: "EQUIPMENT_AND_CHEMICAL",
    name: "Stock",
    details: ["Available", "Not Available"],
    photo: true,
  },
  {
    cat: "EQUIPMENT_AND_CHEMICAL",
    name: "Safe to Use",
    details: ["Safe", "Unsafe"],
    photo: true,
  },
  {
    cat: "SOP",
    name: "RKB Schedule",
    details: ["Per RKB", "Not Per RKB"],
    photo: true,
  },
  {
    cat: "SOP",
    name: "Work Items Available",
    details: ["Available", "Not Available"],
    photo: true,
  },
]

const MGMT_CAT_COLOR: Record<string, string> = {
  MESIN: "#3B82F6",
  INSPEKSI: GREEN,
  SUPERVISI: TEAL,
  EQUIPMENT_AND_CHEMICAL: ORANGE,
  SOP: PURPLE,
}
const MGMT_CAT_LABEL: Record<string, string> = {
  MESIN: "Machine",
  INSPEKSI: "Inspection",
  SUPERVISI: "Supervision",
  EQUIPMENT_AND_CHEMICAL: "Equipment & Chemical",
  SOP: "SOP",
}

const MONTH_NAMES = [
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
const TODAY_MONTH = 7 // Agustus (0-indexed)
const TODAY_YEAR = 2026
const TODAY_DAY = 19
const TODAY_DATE_LABEL = "August 19, 2026"
const TODAY_SIM_HOUR = 10 // simulate current time = 10:00 WIB
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const MAINDAYS = 24 // total working maindays per month
const TODAY_MAINDAY = 13 // working days elapsed in August (Aug 1=Sat, Aug 3–19 = 13 maindays)

// ── Today's visit schedule data ───────────────────────────────────────────────
export interface TodaySlot {
  project: string
  scheduledTime: string
  realisasi: boolean
  uploadTime: string | null
}
export interface TodayManagerSchedule {
  managerId: string
  slots: TodaySlot[]
}

export const TODAY_SCHEDULE: TodayManagerSchedule[] = MGMT_TEAM.map(
  (manager, index) => ({
    managerId: manager.id,
    slots: [
      {
        project: manager.proyek,
        scheduledTime: `${String(7 + (index % 3)).padStart(2, "0")}:00`,
        realisasi: manager.checkIn !== null,
        uploadTime: manager.checkIn,
      },
    ],
  }),
)

export const LEVEL_ORDER: MgmtLevel[] = [
  "Vice President",
  "General Manager",
  "Operation Manager",
  "Field Manager",
]

function slotStatus(
  slot: TodaySlot,
  simH: number,
): "done" | "missed" | "pending" {
  const h = parseInt(slot.scheduledTime.split(":")[0])
  if (h > simH) return "pending"
  return slot.realisasi ? "done" : "missed"
}

function cabangTodayStats(cabang: string, simH: number) {
  const members = MGMT_TEAM.filter((m) => m.cabang === cabang)
  const allSlots = members.flatMap((m) => {
    const sched = TODAY_SCHEDULE.find((s) => s.managerId === m.id)
    return (sched?.slots ?? []).map((slot) => ({
      ...slot,
      memberId: m.id,
      memberName: m.nama,
      memberInitials: m.initials,
      memberLevel: m.level,
    }))
  })
  const passed = allSlots.filter((s) => slotStatus(s, simH) !== "pending")
  const done = passed.filter((s) => s.realisasi).length
  const missed = passed.length - done
  const pending = allSlots.length - passed.length
  const pct = passed.length > 0 ? Math.round((done / passed.length) * 100) : 100
  return {
    total: allSlots.length,
    done,
    missed,
    pending,
    pct,
    passed: passed.length,
    slots: allSlots,
  }
}

function nationalTodayStats(simH: number) {
  const allSlots = TODAY_SCHEDULE.flatMap((m) => m.slots)
  const passed = allSlots.filter((s) => slotStatus(s, simH) !== "pending")
  const done = passed.filter((s) => s.realisasi).length
  const missed = passed.length - done
  const pending = allSlots.length - passed.length
  const pct = passed.length > 0 ? Math.round((done / passed.length) * 100) : 100
  return {
    total: allSlots.length,
    done,
    missed,
    pending,
    pct,
    passed: passed.length,
  }
}

// Pro-rated % up to today when current month, else full-month %
function calcPacePct(m: MgmtMember, month: number): number {
  if (m.monthTarget === 0) return 9999
  const denom =
    month === TODAY_MONTH
      ? Math.max(1, Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS))
      : m.monthTarget
  return Math.round((m.monthVisits / denom) * 100)
}

// ── Per-manager project zones ─────────────────────────────────────────────────
export const MANAGER_PROJECTS: Record<string, {
  name: string
  address: string
}[]> = Object.fromEntries(
  MGMT_TEAM.map((manager, managerIndex) => {
    const projects = REAL_PROJECT_DIRECTORY.filter(
      (_, projectIndex) => projectIndex % MGMT_TEAM.length === managerIndex,
    ).map((name) => ({ name, address: projectBranch(name) }))

    // Keep every listed manager available in reporting while preserving every supplied project once.
    if (!projects.length) {
      const name =
        REAL_PROJECT_DIRECTORY[managerIndex % REAL_PROJECT_DIRECTORY.length]
      projects.push({ name, address: projectBranch(name) })
    }

    return [manager.id, projects]
  }),
)

function genDayVisits(memberId: string, dateNum: number, monthIdx: number) {
  const projects = MANAGER_PROJECTS[memberId] ?? []
  if (!projects.length) return []
  const isPast =
    monthIdx < TODAY_MONTH || (monthIdx === TODAY_MONTH && dateNum < TODAY_DAY)
  const seed = dateNum * 97 + monthIdx * 31 + memberId.charCodeAt(0) * 13
  const count = 2 + (seed % 2)
  const result: { name: string; address: string; visited: boolean }[] = []
  const used = new Set<number>()
  for (let i = 0; result.length < count && i < 20; i++) {
    const idx = (seed * (i + 1) * 17 + i * 43) % projects.length
    if (!used.has(idx)) {
      used.add(idx)
      result.push({ ...projects[idx], visited: false })
    }
  }
  if (isPast) {
    result.forEach((r, i) => {
      r.visited = !(seed % 7 === 0 && i === result.length - 1)
    })
  }
  return result
}

export function genMgmtActivitiesForMember(
  member: MgmtMember,
  dateNum: number,
  monthIdx: number,
) {
  const seed =
    (member.id.charCodeAt(0) * 17 +
      member.id.charCodeAt(1) * 7 +
      dateNum * 31 +
      monthIdx * 13) %
    1000
  const picks = MGMT_CHECKLIST_DB.filter(
    (_, i) => (seed + i * 13) % 5 < 3,
  ).slice(0, Math.max(2, (seed % 4) + 2))
  const isToday = monthIdx === TODAY_MONTH && dateNum === 20
  return picks.map((item, i) => ({
    item,
    status:
      isToday && i >= picks.length - 1
        ? "pending"
        : ((seed + i) % 3 === 0
            ? "not_ok"
            : "ok") as "ok" | "not_ok" | "pending",
    photoUrl: `https://picsum.photos/seed/${member.id}${dateNum}${i}/120/80`,
    time: `${String(7 + ((seed + i * 3) % 10)).padStart(2, "0")}:${String((seed + i * 7) % 60).padStart(2, "0")}`,
  }))
}

// ── Compact home card — TODAY focused ────────────────────────────────────────
export function MgmtScheduleCard({ onOpenPage }: { onOpenPage: () => void }) {
  const { T } = useTheme()
  const nat = nationalTodayStats(TODAY_SIM_HOUR)
  const pctCol = nat.pct >= 80 ? GREEN : nat.pct >= 50 ? ORANGE : RED

  // SVG donut
  const R = 32
  const CX = 38
  const CY = 38
  const SW = 11
  const circ = 2 * Math.PI * R
  const doneArc = nat.passed > 0 ? circ * (nat.done / nat.passed) : 0
  const missArc = nat.passed > 0 ? circ * (nat.missed / nat.passed) : 0
  const pendArc = nat.total > 0 ? circ * (nat.pending / nat.total) : 0
  // rotation: start at top (−90°)
  const doneOffset = circ * 0.25
  const missOffset = doneOffset - doneArc
  const pendStart = 2 * Math.PI * R * (nat.passed / nat.total)

  return (
    <div className="px-4 mb-3">
      <button
        onClick={onOpenPage}
        className="w-full text-left active:scale-[0.98] transition-all"
      >
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          {/* Header */}
          <div
            className="px-4 pt-3 pb-2 flex items-center gap-2"
            style={{ borderBottom: `1px solid ${T.divider}` }}
          >
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                Visit Board
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                Today · {TODAY_DATE_LABEL}
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {nat.missed > 0 && (
                <div
                  className="px-2 py-0.5 rounded-full flex items-center gap-1"
                  style={{ background: `${RED}15` }}
                >
                  <ReportProblemRoundedIcon sx={{ fontSize: 10, color: RED }} />
                  <span
                    style={{
                      color: RED,
                      fontWeight: 800,
                      fontSize: 9,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {nat.missed} missed
                  </span>
                </div>
              )}
              <ChevronRightRoundedIcon
                sx={{ fontSize: 18, color: T.textFaint }}
              />
            </div>
          </div>

          {/* Body: donut + stats */}
          <div className="flex items-center gap-3 px-4 pt-3 pb-2">
            {/* Donut */}
            <svg width={76} height={76} style={{ flexShrink: 0 }}>
              {/* Track */}
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={T.trackColor}
                strokeWidth={SW}
              />
              {/* Pending arc (grey) */}
              {nat.pending > 0 && (
                <circle
                  cx={CX}
                  cy={CY}
                  r={R}
                  fill="none"
                  stroke={`${BLUE}30`}
                  strokeWidth={SW}
                  strokeDasharray={`${pendArc} ${circ - pendArc}`}
                  strokeDashoffset={circ * 0.25 - doneArc - missArc}
                  strokeLinecap="round"
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: `${CX}px ${CY}px`,
                  }}
                />
              )}
              {/* Missed arc (red) */}
              {nat.missed > 0 && (
                <circle
                  cx={CX}
                  cy={CY}
                  r={R}
                  fill="none"
                  stroke={RED}
                  strokeWidth={SW}
                  strokeDasharray={`${missArc} ${circ - missArc}`}
                  strokeDashoffset={missOffset}
                  strokeLinecap="round"
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: `${CX}px ${CY}px`,
                  }}
                />
              )}
              {/* Done arc (green) */}
              {nat.done > 0 && (
                <circle
                  cx={CX}
                  cy={CY}
                  r={R}
                  fill="none"
                  stroke={GREEN}
                  strokeWidth={SW}
                  strokeDasharray={`${doneArc} ${circ - doneArc}`}
                  strokeDashoffset={doneOffset}
                  strokeLinecap="round"
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: `${CX}px ${CY}px`,
                  }}
                />
              )}
              {/* Center % */}
              <text
                x={CX}
                y={CY - 3}
                textAnchor="middle"
                fill={pctCol}
                fontSize={14}
                fontWeight={900}
                fontFamily="system-ui"
              >
                {nat.pct}%
              </text>
              <text
                x={CX}
                y={CY + 9}
                textAnchor="middle"
                fill={T.textFaint}
                fontSize={7}
                fontWeight={600}
              >
                national
              </text>
            </svg>

            {/* Right side stats */}
            <div className="flex-1 flex flex-col gap-1.5">
              <div>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  TOTAL SCHEDULE TODAY
                </p>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {nat.total}{" "}
                  <span
                    style={{
                      fontSize: 11,
                      color: T.textFaint,
                      fontWeight: 600,
                    }}
                  >
                    schedules
                  </span>
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: GREEN }}
                  />
                  <span style={{ color: T.textSub, fontSize: 10 }}>
                    <strong style={{ color: GREEN }}>{nat.done}</strong>{" "}
                    completed
                  </span>
                </div>
                {nat.missed > 0 && (
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: RED }}
                    />
                    <span style={{ color: RED, fontSize: 10, fontWeight: 700 }}>
                      {nat.missed} not completed
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: `${BLUE}50` }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 10 }}>
                    {nat.pending} not yet due
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress bar: passed slots only */}
          <div className="px-4 pb-1">
            <div className="flex items-center justify-between mb-0.5">
              <span style={{ color: T.textFaint, fontSize: 8 }}>
                Of {nat.passed} schedules that have passed (as of{" "}
                {String(TODAY_SIM_HOUR).padStart(2, "0")}:00)
              </span>
              <span
                style={{
                  color: pctCol,
                  fontWeight: 900,
                  fontSize: 9,
                  fontFamily: FPOP,
                }}
              >
                {nat.done}/{nat.passed}
              </span>
            </div>
            <div
              className="rounded-full overflow-hidden"
              style={{ height: 4, background: T.trackColor }}
            >
              <div
                style={{
                  width: `${nat.pct}%`,
                  height: "100%",
                  background: pctCol,
                  borderRadius: 9999,
                }}
              />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="px-4 pb-3 pt-2">
            <div
              className="flex items-center justify-center gap-2 py-2 rounded-xl"
              style={{ background: `${TEAL}10`, border: `1px solid ${TEAL}20` }}
            >
              <ScheduleRoundedIcon sx={{ fontSize: 13, color: TEAL }} />
              <span style={{ color: TEAL, fontSize: 10.5, fontWeight: 700 }}>
                View Details by Branch
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 13, color: TEAL }} />
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}

// ── Full page ─────────────────────────────────────────────────────────────────
export function MgmtSchedulePage({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }
  const [viewMonth, setViewMonth] = useState(TODAY_MONTH)
  const [selMember, setSelMember] = useState<MgmtMember | null>(null)
  const [selDate, setSelDate] = useState(TODAY_DAY)
  const [memberView, setMemberView] = useState<"list" | "detail">("list")
  const [mainTab, setMainTab] = useState<"today" | "monthly" | "helicopter">(
    "today",
  )
  const [selCabang, setSelCabang] = useState<string | null>(null)
  const [openLevels, setOpenLevels] = useState<Set<string>>(new Set())
  const toggleLevel = (key: string) =>
    setOpenLevels((prev) => {
      const n = new Set(prev)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
  const [showChecklist, setShowChecklist] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [showBelum, setShowBelum] = useState(false)

  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][
    viewMonth
  ]
  const firstDows: Record<number, number> = {
    0: 4,
    1: 0,
    2: 0,
    3: 3,
    4: 5,
    5: 1,
    6: 3,
    7: 6,
    8: 2,
    9: 4,
    10: 0,
    11: 2,
  }
  const firstDow = firstDows[viewMonth] ?? 0
  const calRows: (number | null)[][] = []
  let cells: (number | null)[] = Array(firstDow).fill(null)
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d)
    if (cells.length === 7) {
      calRows.push(cells)
      cells = []
    }
  }
  if (cells.length > 0) {
    while (cells.length < 7) cells.push(null)
    calRows.push(cells)
  }

  const belum = MGMT_TEAM.filter((m) => !m.checkIn)
  // Sort worst pace-% first; no-target members go to the bottom
  const sorted = [...MGMT_TEAM].sort(
    (a, b) => calcPacePct(a, viewMonth) - calcPacePct(b, viewMonth),
  )

  // Member detail view
  if (memberView === "detail" && selMember) {
    const activities = genMgmtActivitiesForMember(selMember, selDate, viewMonth)
    const doneCount = activities.filter((a) => a.status !== "pending").length
    const col = MGMT_LEVEL_COLOR[selMember.level]
    const isToday = viewMonth === TODAY_MONTH && selDate === TODAY_DAY
    const hasAbsen = !selMember.checkIn
    const isCurMonth = viewMonth === TODAY_MONTH
    const hasTarget = selMember.monthTarget > 0
    const expected = hasTarget
      ? isCurMonth
        ? Math.max(
            1,
            Math.ceil((selMember.monthTarget * TODAY_MAINDAY) / MAINDAYS),
          )
        : selMember.monthTarget
      : 0
    const pacePct = hasTarget
      ? Math.min(200, Math.round((selMember.monthVisits / expected) * 100))
      : null
    const pctCol =
      pacePct == null
        ? T.textFaint
        : pacePct >= 100
          ? GREEN
          : pacePct >= 70
            ? ORANGE
            : RED
    const myProjects = MANAGER_PROJECTS[selMember.id] ?? []
    const dayVisits = genDayVisits(selMember.id, selDate, viewMonth)

    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <BatikBand height={14} opacity={0.85} />
          <div className="px-4 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setMemberView("list")}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ArrowBackRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs"
                  style={{
                    background: `${col}22`,
                    color: col,
                    fontFamily: FPOP,
                  }}
                >
                  {selMember.initials}
                </div>
                <div>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 14,
                      fontFamily: FPOP,
                      lineHeight: 1.2,
                    }}
                  >
                    {selMember.nama}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    {selMember.level} · {selMember.cabang} · {selMember.proyek}
                  </p>
                </div>
              </div>
            </div>
            {hasAbsen && isToday && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full"
                style={{ background: `${RED}15`, border: `1px solid ${RED}25` }}
              >
                <ReportProblemRoundedIcon sx={{ fontSize: 12, color: RED }} />
                <span style={{ color: RED, fontWeight: 800, fontSize: 10 }}>
                  Not Checked In
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between px-4 pb-3">
            <button
              onClick={() => {
                setViewMonth((m) => Math.max(0, m - 1))
                setSelDate(1)
              }}
              disabled={viewMonth === 0}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                background: T.inputBg,
                opacity: viewMonth === 0 ? 0.3 : 1,
              }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 16, color: T.textSub }} />
            </button>
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              {MONTH_NAMES[viewMonth]} {TODAY_YEAR}
            </p>
            <button
              onClick={() => {
                setViewMonth((m) => Math.min(TODAY_MONTH, m + 1))
                setSelDate(viewMonth + 1 === TODAY_MONTH ? 20 : 1)
              }}
              disabled={viewMonth >= TODAY_MONTH}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                background: T.inputBg,
                opacity: viewMonth >= TODAY_MONTH ? 0.3 : 1,
              }}
            >
              <ChevronRightRoundedIcon
                sx={{ fontSize: 16, color: T.textSub }}
              />
            </button>
          </div>
          <div className="px-4 pb-3">
            <div className="grid grid-cols-7 mb-1">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div
                  key={d}
                  style={{
                    textAlign: "center",
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 700,
                  }}
                >
                  {d}
                </div>
              ))}
            </div>
            {calRows.map((row, ri) => (
              <div key={ri} className="grid grid-cols-7 mb-0.5">
                {row.map((d, di) => {
                  const isT = viewMonth === TODAY_MONTH && d === TODAY_DAY
                  const isSel = d === selDate
                  const past =
                    viewMonth < TODAY_MONTH ||
                    (viewMonth === TODAY_MONTH && d !== null && d <= TODAY_DAY)
                  const dayV =
                    past && d ? genDayVisits(selMember.id, d, viewMonth) : []
                  const total = dayV.length
                  const done = dayV.filter((v) => v.visited).length
                  const dotCol =
                    total === 0
                      ? null
                      : done === total
                        ? GREEN
                        : done === 0
                          ? RED
                          : ORANGE
                  return (
                    <button
                      key={di}
                      disabled={!d || !past}
                      onClick={() => {
                        if (d) {
                          setSelDate(d)
                          setShowChecklist(false)
                          setShowProjects(false)
                        }
                      }}
                      style={{
                        textAlign: "center",
                        padding: "3px 0",
                        fontSize: 10,
                        fontWeight: isSel ? 900 : 600,
                        borderRadius: 6,
                        position: "relative",
                        background: isSel
                          ? col
                          : isT
                            ? `${col}22`
                            : "transparent",
                        color: isSel
                          ? "white"
                          : isT
                            ? col
                            : d
                              ? T.text
                              : "transparent",
                        opacity: d && !past ? 0.3 : 1,
                      }}
                    >
                      {d ?? ""}
                      {past && d && dotCol && (
                        <span
                          style={{
                            position: "absolute",
                            bottom: 1,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: isSel ? 4 : 3,
                            height: isSel ? 4 : 3,
                            borderRadius: "50%",
                            background: isSel ? "white" : dotCol,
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
        </div>

        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-6 flex flex-col gap-3"
          style={{ scrollbarWidth: "none" }}
        >
          {/* ── Ringkasan Bulan Ini ── */}
          <div className="rounded-2xl p-4" style={card}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                  }}
                >
                  {MONTH_NAMES[viewMonth].toUpperCase()} SUMMARY
                  {isCurMonth ? ` — up to day ${TODAY_DAY}` : ""}
                </p>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                    marginTop: 1,
                  }}
                >
                  {pacePct != null ? `${pacePct}% on pace` : "No target set"}
                </p>
              </div>
              {pacePct != null && (
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${pctCol}15`,
                    border: `2px solid ${pctCol}40`,
                  }}
                >
                  <span
                    style={{
                      color: pctCol,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                    }}
                  >
                    {pacePct > 100 ? "✓" : `${pacePct}%`}
                  </span>
                </div>
              )}
            </div>
            {pacePct != null && (
              <>
                <div
                  className="rounded-full overflow-hidden mb-3"
                  style={{ height: 6, background: T.trackColor }}
                >
                  <div
                    style={{
                      width: `${Math.min(pacePct, 100)}%`,
                      height: "100%",
                      borderRadius: 9999,
                      background: pctCol,
                    }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      label: "Visits",
                      val: selMember.monthVisits,
                      color: TEAL,
                    },
                    {
                      label: "Target",
                      val: isCurMonth
                        ? `${expected} exp`
                        : selMember.monthTarget,
                      color: ORANGE,
                    },
                    {
                      label: "Full Target",
                      val: selMember.monthTarget,
                      color: T.textFaint,
                    },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl p-2"
                      style={{ background: T.inputBg, textAlign: "center" }}
                    >
                      <p
                        style={{
                          color: s.color as string,
                          fontWeight: 900,
                          fontSize: 16,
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
                        }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Zone / Projects */}
            {myProjects.length > 0 && (
              <div className="mt-3">
                <button
                  onClick={() => setShowProjects((p) => !p)}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-xl transition-all active:opacity-70"
                  style={{
                    background: `${col}10`,
                    border: `1px solid ${col}25`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <WorkRoundedIcon sx={{ fontSize: 13, color: col }} />
                    <span style={{ color: col, fontWeight: 800, fontSize: 11 }}>
                      {myProjects.length} Project di {selMember.cabang}
                    </span>
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{
                      fontSize: 14,
                      color: col,
                      transform: showProjects
                        ? "rotate(90deg)"
                        : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {showProjects && (
                  <div className="mt-2 flex flex-col gap-1.5">
                    {myProjects.map((p, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl"
                        style={{ background: T.inputBg }}
                      >
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 9,
                            fontWeight: 700,
                            width: 16,
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}.
                        </span>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 700,
                              fontSize: 10,
                              lineHeight: 1.2,
                            }}
                          >
                            {p.name}
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 9 }}>
                            {p.address}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Jadwal Kunjungan per tanggal ── */}
          <div className="rounded-2xl overflow-hidden" style={card}>
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 12,
                  fontFamily: FPOP,
                }}
              >
                Visit Schedule — {selDate} {MONTH_NAMES[viewMonth]}
              </p>
              <span style={{ color: T.textFaint, fontSize: 9 }}>
                {dayVisits.filter((v) => v.visited).length}/{dayVisits.length}{" "}
                completed
              </span>
            </div>
            <div
              className="flex flex-col divide-y"
              style={{ borderColor: T.divider }}
            >
              {dayVisits.length === 0 ? (
                <div className="px-4 py-4 text-center">
                  <p style={{ color: T.textFaint, fontSize: 11 }}>
                    No schedule for this date
                  </p>
                </div>
              ) : (
                dayVisits.map((v, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 flex items-start gap-3"
                    style={{ borderTopColor: T.divider }}
                  >
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: v.visited ? `${GREEN}18` : `${RED}15`,
                      }}
                    >
                      {v.visited ? (
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 14, color: GREEN }}
                        />
                      ) : (
                        <WarningAmberRoundedIcon
                          sx={{ fontSize: 14, color: RED }}
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: v.visited ? T.text : RED,
                          fontWeight: 800,
                          fontSize: 11,
                          lineHeight: 1.3,
                        }}
                      >
                        {v.name}
                      </p>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          marginTop: 1,
                        }}
                      >
                        {v.address}
                      </p>
                      {!v.visited && (
                        <span
                          className="inline-block mt-1 px-2 py-0.5 rounded-full text-[8px] font-black"
                          style={{ background: `${RED}15`, color: RED }}
                        >
                          No Realisasi
                        </span>
                      )}
                    </div>
                    {v.visited && (
                      <span
                        style={{
                          color: GREEN,
                          fontSize: 9,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        Done
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* ── Histori Pekerjaan (collapsed) ── */}
          <button
            onClick={() => setShowChecklist((c) => !c)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl transition-all active:scale-[0.98]"
            style={{
              background: showChecklist ? `${TEAL}12` : T.card,
              border: `1px solid ${showChecklist ? TEAL + "40" : T.cardBorder}`,
            }}
          >
            <div className="flex items-center gap-2">
              <CheckRoundedIcon sx={{ fontSize: 16, color: TEAL }} />
              <span style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                View Work History {selDate} {MONTH_NAMES[viewMonth]}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="px-2 py-0.5 rounded-full"
                style={{ background: `${GREEN}18` }}
              >
                <span style={{ color: GREEN, fontSize: 9, fontWeight: 800 }}>
                  {doneCount}/{activities.length}
                </span>
              </div>
              <ChevronRightRoundedIcon
                sx={{
                  fontSize: 14,
                  color: T.textFaint,
                  transform: showChecklist ? "rotate(90deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              />
            </div>
          </button>

          {showChecklist && (
            <div className="flex flex-col gap-3">
              {activities.map((a, i) => {
                const catCol = MGMT_CAT_COLOR[a.item.cat] ?? ORANGE
                return (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden"
                    style={{
                      border: `1px solid ${catCol}20`,
                      background: T.card,
                    }}
                  >
                    <div className="w-full h-28 bg-gray-200 relative">
                      <img
                        src={a.photoUrl}
                        alt={a.item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).style.display = "none"
                        }}
                      />
                      <div className="absolute top-2 left-2">
                        <span
                          style={{
                            background: `${catCol}EE`,
                            color: "white",
                            fontSize: 8,
                            fontWeight: 800,
                            padding: "2px 7px",
                            borderRadius: 20,
                          }}
                        >
                          {MGMT_CAT_LABEL[a.item.cat]}
                        </span>
                      </div>
                      <div className="absolute top-2 right-2">
                        <span
                          style={{
                            background: "rgba(0,0,0,0.6)",
                            color: "white",
                            fontSize: 9,
                            fontWeight: 700,
                            padding: "2px 6px",
                            borderRadius: 20,
                          }}
                        >
                          {a.time}
                        </span>
                      </div>
                    </div>
                    <div className="px-3 py-2.5">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 13,
                          marginBottom: 4,
                        }}
                      >
                        {a.item.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: 20,
                            background:
                              a.status === "ok"
                                ? `${GREEN}18`
                                : a.status === "not_ok"
                                  ? `${RED}15`
                                  : `${ORANGE}15`,
                            color:
                              a.status === "ok"
                                ? GREEN
                                : a.status === "not_ok"
                                  ? RED
                                  : ORANGE,
                          }}
                        >
                          {a.status === "ok"
                            ? a.item.details[0]
                            : a.status === "not_ok"
                              ? a.item.details[1]
                              : "Pending"}
                        </span>
                        <div className="flex items-center gap-0.5">
                          {a.status === "ok" && (
                            <CheckCircleRoundedIcon
                              sx={{ fontSize: 14, color: GREEN }}
                            />
                          )}
                          {a.status === "not_ok" && (
                            <WarningAmberRoundedIcon
                              sx={{ fontSize: 14, color: RED }}
                            />
                          )}
                          {a.status === "pending" && (
                            <HourglassEmptyRoundedIcon
                              sx={{ fontSize: 14, color: ORANGE }}
                            />
                          )}
                          <span style={{ color: T.textFaint, fontSize: 9 }}>
                            {a.status === "ok"
                              ? "Compliant"
                              : a.status === "not_ok"
                                ? "Non-Compliant"
                                : "Not Checked"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Belum dikunjungi screen
  if (showBelum)
    return <BelumDikunjungiScreen onClose={() => setShowBelum(false)} />

  // List view
  const nat = nationalTodayStats(TODAY_SIM_HOUR)
  const natPctCol = nat.pct >= 80 ? GREEN : nat.pct >= 50 ? ORANGE : RED
  const cabangList = CABANG_LIST
  const cabColMap = CABANG_COLOR

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-2 flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
          </button>
          <div className="flex-1">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 16,
                fontFamily: FPOP,
              }}
            >
              Visit Board
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              Management Team · {TODAY_DATE_LABEL}
            </p>
          </div>
          {nat.missed > 0 && (
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-full"
              style={{ background: `${RED}12`, border: `1px solid ${RED}20` }}
            >
              <ReportProblemRoundedIcon sx={{ fontSize: 12, color: RED }} />
              <span style={{ color: RED, fontWeight: 800, fontSize: 10 }}>
                {nat.missed} missed
              </span>
            </div>
          )}
        </div>
        {/* Main tabs */}
        <div className="flex gap-1.5 px-4 pb-3">
          {[
            { key: "today" as const, label: "Today", Icon: WbSunnyRoundedIcon },
            {
              key: "monthly" as const,
              label: "Monthly",
              Icon: ScheduleRoundedIcon,
            },
            {
              key: "helicopter" as const,
              label: "Helicopter",
              Icon: FlightRoundedIcon,
            },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setMainTab(key)}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl transition-all active:scale-95"
              style={
                mainTab === key
                  ? {
                      background: TEAL,
                      color: "white",
                      boxShadow: `0 2px 8px ${TEAL}40`,
                    }
                  : {
                      background: T.inputBg,
                      color: T.textFaint,
                      border: `1px solid ${T.cardBorder}`,
                    }
              }
            >
              <Icon sx={{ fontSize: 12 }} />
              <span style={{ fontSize: 10, fontWeight: 800, fontFamily: FPOP }}>
                {label}
              </span>
            </button>
          ))}
        </div>
        {mainTab === "monthly" && (
          <div className="flex items-center justify-between px-5 pb-3">
            <button
              onClick={() => {
                setViewMonth((m) => Math.max(0, m - 1))
                setSelDate(1)
              }}
              disabled={viewMonth === 0}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: T.inputBg,
                opacity: viewMonth === 0 ? 0.3 : 1,
              }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
            </button>
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              {MONTH_NAMES[viewMonth]} {TODAY_YEAR}
            </p>
            <button
              onClick={() => {
                setViewMonth((m) => Math.min(TODAY_MONTH, m + 1))
                setSelDate(viewMonth + 1 === TODAY_MONTH ? 20 : 1)
              }}
              disabled={viewMonth >= TODAY_MONTH}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: T.inputBg,
                opacity: viewMonth >= TODAY_MONTH ? 0.3 : 1,
              }}
            >
              <ChevronRightRoundedIcon
                sx={{ fontSize: 18, color: T.textSub }}
              />
            </button>
          </div>
        )}
      </div>

      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── Hari Ini tab ── */}
        {mainTab === "today" && (
          <div className="px-4 pt-3 pb-8 flex flex-col gap-3">
            {/* National summary card */}
            <div
              className="rounded-2xl p-4"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: 8,
                }}
              >
                NATIONAL VISIT COMPLETION TODAY
              </p>
              <div className="flex items-center gap-4">
                {/* Big % */}
                <div
                  className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
                  style={{
                    background: `${natPctCol}15`,
                    border: `2px solid ${natPctCol}35`,
                  }}
                >
                  <span
                    style={{
                      color: natPctCol,
                      fontWeight: 900,
                      fontSize: 26,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {nat.pct}%
                  </span>
                  <span
                    style={{ color: T.textFaint, fontSize: 8, marginTop: 2 }}
                  >
                    national
                  </span>
                </div>
                {/* Stat breakdown */}
                <div className="flex-1">
                  <p
                    style={{ color: T.textFaint, fontSize: 9, marginBottom: 4 }}
                  >
                    As of{" "}
                    <strong style={{ color: T.text }}>
                      {String(TODAY_SIM_HOUR).padStart(2, "0")}:00 WIB
                    </strong>
                  </p>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                      { label: "Total Scheduled", val: nat.total, col: T.text },
                      { label: "Completed", val: nat.done, col: GREEN },
                      { label: "Missed", val: nat.missed, col: RED },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl p-2 text-center"
                        style={{ background: T.inputBg }}
                      >
                        <p
                          style={{
                            color: s.col as string,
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
                            fontSize: 7.5,
                            marginTop: 2,
                          }}
                        >
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  {/* Progress bar */}
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ height: 5, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${nat.pct}%`,
                        height: "100%",
                        background: natPctCol,
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 8, marginTop: 3 }}>
                    {nat.done}/{nat.passed} of elapsed schedules completed
                    {nat.pending > 0 && (
                      <span style={{ color: BLUE }}>
                        {" "}
                        · {nat.pending} not yet due
                      </span>
                    )}
                  </p>
                </div>
              </div>
              {/* Smart note */}
              {nat.pending > 0 && (
                <div
                  className="mt-3 px-3 py-2 rounded-xl flex items-start gap-2"
                  style={{
                    background: `${BLUE}0C`,
                    border: `1px solid ${BLUE}25`,
                  }}
                >
                  <span style={{ fontSize: 12 }}>ℹ️</span>
                  <p
                    style={{
                      color: BLUE,
                      fontSize: 9,
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    <strong>{nat.pending} schedules not yet started</strong>{" "}
                    because the time hasn't come. Percentage is only calculated
                    from {nat.passed} schedules that have passed that time.
                  </p>
                </div>
              )}
            </div>

            {/* Belum Dikunjungi Button */}
            {(() => {
              const cnt = VISIT_LOG.filter((v) => !vBulan(v)).length
              return (
                <button
                  onClick={() => setShowBelum(true)}
                  className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 transition-all active:scale-[0.98]"
                  style={{
                    background: `${RED}10`,
                    border: `2px solid ${RED}35`,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${RED}22` }}
                  >
                    <ReportProblemRoundedIcon
                      sx={{ fontSize: 20, color: RED }}
                    />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 13,
                        fontFamily: FPOP,
                      }}
                    >
                      Projects Not Yet Visited
                    </p>
                    <p
                      style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}
                    >
                      <span style={{ color: RED, fontWeight: 700 }}>
                        {cnt} projects
                      </span>{" "}
                      not yet visited this month
                    </p>
                  </div>
                  <ChevronRightRoundedIcon sx={{ fontSize: 20, color: RED }} />
                </button>
              )
            })()}

            {/* Per-cabang list */}
            <p
              style={{
                color: T.textFaint,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.07em",
              }}
            >
              COMPLETION BY BRANCH
            </p>
            {cabangList.map((cab) => {
              const stats = cabangTodayStats(cab, TODAY_SIM_HOUR)
              if (stats.total === 0) return null
              const col = cabColMap[cab] ?? ORANGE
              const pctCol2 =
                stats.pct >= 80 ? GREEN : stats.pct >= 50 ? ORANGE : RED
              const isOpen = selCabang === cab
              const members = MGMT_TEAM.filter((m) => m.cabang === cab)
              return (
                <div
                  key={cab}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1px solid ${
                      stats.missed > 0 ? RED + "40" : T.cardBorder
                    }`,
                  }}
                >
                  {/* Cabang header row */}
                  <button
                    className="w-full px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all"
                    onClick={() => setSelCabang(isOpen ? null : cab)}
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${col}18` }}
                    >
                      <span
                        style={{ color: col, fontWeight: 900, fontSize: 10 }}
                      >
                        {cab.replace("Jawa ", "J.").slice(0, 3).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 12,
                          fontFamily: FPOP,
                        }}
                      >
                        {cab}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span style={{ color: T.textFaint, fontSize: 9 }}>
                          {stats.done}/{stats.passed} completed
                          {stats.pending > 0 && (
                            <span style={{ color: BLUE }}>
                              {" "}
                              · {stats.pending} not yet due
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex flex-col items-end">
                        <span
                          style={{
                            color: pctCol2,
                            fontWeight: 900,
                            fontSize: 16,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {stats.pct}%
                        </span>
                        {stats.missed > 0 && (
                          <span
                            style={{ color: RED, fontSize: 8, fontWeight: 800 }}
                          >
                            ⚠ {stats.missed} missed
                          </span>
                        )}
                        {stats.missed === 0 && stats.passed > 0 && (
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 8,
                              fontWeight: 700,
                            }}
                          >
                            ✓ On track
                          </span>
                        )}
                      </div>
                      <ChevronRightRoundedIcon
                        sx={{
                          fontSize: 16,
                          color: T.textFaint,
                          transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}
                      />
                    </div>
                  </button>
                  {/* Progress bar */}
                  <div
                    className="mx-4 mb-3 rounded-full overflow-hidden"
                    style={{ height: 3, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${stats.pct}%`,
                        height: "100%",
                        background: pctCol2,
                        borderRadius: 9999,
                      }}
                    />
                  </div>

                  {/* Expanded: grouped by jabatan → then individual members */}
                  {isOpen && (
                    <div
                      className="border-t"
                      style={{ borderColor: T.divider }}
                    >
                      {LEVEL_ORDER.map((level) => {
                        const levelMembers = members.filter(
                          (m) => m.level === level,
                        )
                        if (levelMembers.length === 0) return null
                        const lvlKey = `${cab}:${level}`
                        const lvlOpen = openLevels.has(lvlKey)
                        const lvlCol = MGMT_LEVEL_COLOR[level]
                        const lvlShort = MGMT_LEVEL_SHORT[level]
                        // Count slots for this level group
                        const lvlSlots = levelMembers.flatMap(
                          (m) =>
                            TODAY_SCHEDULE.find((s) => s.managerId === m.id)
                              ?.slots ?? [],
                        )
                        const lvlPassed = lvlSlots.filter(
                          (s) => slotStatus(s, TODAY_SIM_HOUR) !== "pending",
                        )
                        const lvlDone = lvlPassed.filter(
                          (s) => s.realisasi,
                        ).length
                        const lvlMissed = lvlPassed.length - lvlDone
                        return (
                          <div
                            key={level}
                            style={{ borderTop: `1px solid ${T.divider}` }}
                          >
                            {/* Jabatan group header */}
                            <button
                              className="w-full flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                              style={{
                                background: lvlOpen
                                  ? `${lvlCol}08`
                                  : "transparent",
                              }}
                              onClick={() => toggleLevel(lvlKey)}
                            >
                              <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ background: `${lvlCol}20` }}
                              >
                                <span
                                  style={{
                                    color: lvlCol,
                                    fontWeight: 900,
                                    fontSize: 9,
                                    fontFamily: FPOP,
                                  }}
                                >
                                  {lvlShort}
                                </span>
                              </div>
                              <div className="flex-1 text-left">
                                <p
                                  style={{
                                    color: T.text,
                                    fontWeight: 800,
                                    fontSize: 11,
                                  }}
                                >
                                  {level}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span
                                    style={{
                                      color: lvlCol,
                                      fontSize: 9,
                                      fontWeight: 700,
                                    }}
                                  >
                                    {levelMembers.length} people
                                  </span>
                                  {lvlSlots.length > 0 && (
                                    <span
                                      style={{
                                        color: T.textFaint,
                                        fontSize: 9,
                                      }}
                                    >
                                      · {lvlDone}/{lvlPassed.length} completed
                                      {lvlMissed > 0 && (
                                        <span style={{ color: RED }}>
                                          {" "}
                                          · {lvlMissed} missed
                                        </span>
                                      )}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <ChevronRightRoundedIcon
                                sx={{
                                  fontSize: 16,
                                  color: T.textFaint,
                                  transform: lvlOpen
                                    ? "rotate(90deg)"
                                    : "rotate(0deg)",
                                  transition: "transform 0.2s",
                                }}
                              />
                            </button>
                            {/* Individual members */}
                            {lvlOpen &&
                              levelMembers.map((m) => {
                                const sched = TODAY_SCHEDULE.find(
                                  (s) => s.managerId === m.id,
                                )
                                const slots = sched?.slots ?? []
                                return (
                                  <div
                                    key={m.id}
                                    className="px-4 pb-3"
                                    style={{
                                      borderTop: `1px solid ${T.divider}`,
                                      background: `${lvlCol}04`,
                                    }}
                                  >
                                    <button
                                      className="w-full flex items-center gap-2 pt-3 pb-2 active:opacity-70"
                                      onClick={() => {
                                        setSelMember(m)
                                        setSelDate(TODAY_DAY)
                                        setMemberView("detail")
                                      }}
                                    >
                                      <div
                                        className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-[10px]"
                                        style={{
                                          background: `${lvlCol}22`,
                                          color: lvlCol,
                                          fontFamily: FPOP,
                                        }}
                                      >
                                        {m.initials}
                                      </div>
                                      <div className="flex-1 text-left min-w-0">
                                        <p
                                          style={{
                                            color: T.text,
                                            fontWeight: 800,
                                            fontSize: 11,
                                          }}
                                        >
                                          {m.nama}
                                        </p>
                                        <p
                                          style={{
                                            color: T.textFaint,
                                            fontSize: 9,
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                          }}
                                        >
                                          {m.proyek}
                                        </p>
                                      </div>
                                      <div className="flex items-center gap-1 flex-shrink-0">
                                        {m.checkIn ? (
                                          <span
                                            style={{
                                              color: GREEN,
                                              fontSize: 9,
                                              fontWeight: 700,
                                            }}
                                          >
                                            ✓ {m.checkIn}
                                          </span>
                                        ) : (
                                          <span
                                            style={{
                                              color: RED,
                                              fontSize: 9,
                                              fontWeight: 700,
                                            }}
                                          >
                                            Not in
                                          </span>
                                        )}
                                        <ChevronRightRoundedIcon
                                          sx={{
                                            fontSize: 13,
                                            color: T.textFaint,
                                          }}
                                        />
                                      </div>
                                    </button>
                                    {/* Slots */}
                                    {slots.length > 0 && (
                                      <div className="flex flex-col gap-1.5 pl-9">
                                        {slots.map((slot, si) => {
                                          const st = slotStatus(
                                            slot,
                                            TODAY_SIM_HOUR,
                                          )
                                          const slotCol =
                                            st === "done"
                                              ? GREEN
                                              : st === "missed"
                                                ? RED
                                                : BLUE
                                          const slotBg =
                                            st === "done"
                                              ? `${GREEN}0D`
                                              : st === "missed"
                                                ? `${RED}09`
                                                : `${BLUE}08`
                                          const slotLabel =
                                            st === "done"
                                              ? `✓ ${slot.uploadTime}`
                                              : st === "missed"
                                                ? "⚠ Not uploaded"
                                                : "⏰ Not yet due"
                                          return (
                                            <div
                                              key={si}
                                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl"
                                              style={{
                                                background: slotBg,
                                                border: `1px solid ${slotCol}22`,
                                              }}
                                            >
                                              <span
                                                style={{
                                                  color: slotCol,
                                                  fontWeight: 900,
                                                  fontSize: 10,
                                                  fontFamily: FPOP,
                                                  width: 40,
                                                  flexShrink: 0,
                                                }}
                                              >
                                                {slot.scheduledTime}
                                              </span>
                                              <span
                                                style={{
                                                  color: T.text,
                                                  fontWeight: 600,
                                                  fontSize: 10,
                                                  flex: 1,
                                                  overflow: "hidden",
                                                  textOverflow: "ellipsis",
                                                  whiteSpace: "nowrap",
                                                }}
                                              >
                                                {slot.project}
                                              </span>
                                              <span
                                                style={{
                                                  color: slotCol,
                                                  fontSize: 8,
                                                  fontWeight: 800,
                                                  flexShrink: 0,
                                                }}
                                              >
                                                {slotLabel}
                                              </span>
                                            </div>
                                          )
                                        })}
                                      </div>
                                    )}
                                    {slots.length === 0 && (
                                      <p
                                        style={{
                                          color: T.textFaint,
                                          fontSize: 9,
                                          paddingLeft: 36,
                                          paddingBottom: 4,
                                        }}
                                      >
                                        No schedule today
                                      </p>
                                    )}
                                  </div>
                                )
                              })}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* ── Helicopter View ── */}
        {mainTab === "helicopter" && (
          <HelicopterView
            T={T}
            card={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          />
        )}

        {/* ── Bulanan tab — cabang-first, jabatan-second, member-third ── */}
        {mainTab === "monthly" && (
          <div className="px-4 pt-3 pb-8 flex flex-col gap-2">
            {/* Per-cabang cards */}
            {cabangList.map((cab) => {
              const isCur = viewMonth === TODAY_MONTH
              const cabMembers = MGMT_TEAM.filter((m) => m.cabang === cab)
              if (cabMembers.length === 0) return null
              const col = cabColMap[cab] ?? ORANGE
              const withTarget = cabMembers.filter((m) => m.monthTarget > 0)
              const totalVisits = cabMembers.reduce(
                (s, m) => s + m.monthVisits,
                0,
              )
              const totalTarget = withTarget.reduce(
                (s, m) => s + m.monthTarget,
                0,
              )
              const totalExp = withTarget.reduce((s, m) => {
                const exp = isCur
                  ? Math.max(
                      1,
                      Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                    )
                  : m.monthTarget
                return s + exp
              }, 0)
              const cabPct =
                totalExp > 0 ? Math.round((totalVisits / totalExp) * 100) : 100
              const cabTerpenuhi = withTarget.filter((m) => {
                const exp = isCur
                  ? Math.max(
                      1,
                      Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                    )
                  : m.monthTarget
                return m.monthVisits >= exp
              }).length
              const allTerpenuhi =
                cabTerpenuhi === withTarget.length && withTarget.length > 0
              const pctCol2 =
                cabPct >= 100 ? GREEN : cabPct >= 70 ? ORANGE : RED
              const cabKey = `bl:${cab}`
              const cabOpen = openLevels.has(cabKey)

              return (
                <div
                  key={cab}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1px solid ${
                      allTerpenuhi
                        ? GREEN + "35"
                        : withTarget.length > 0
                          ? RED + "35"
                          : T.cardBorder
                    }`,
                  }}
                >
                  {/* Cabang header — tap to expand jabatan groups */}
                  <button
                    className="w-full px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all"
                    onClick={() => toggleLevel(cabKey)}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${col}18` }}
                    >
                      <span
                        style={{
                          color: col,
                          fontWeight: 900,
                          fontSize: 9,
                          fontFamily: FPOP,
                        }}
                      >
                        {cab
                          .replace("Cabang ", "")
                          .replace("Jawa ", "J.")
                          .slice(0, 3)
                          .toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 900,
                          fontSize: 13,
                          fontFamily: FPOP,
                        }}
                      >
                        {cab}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span style={{ color: T.textFaint, fontSize: 9 }}>
                          {cabMembers.length} managers · {totalVisits}/
                          {totalTarget} visits
                        </span>
                        <span
                          style={{
                            color: allTerpenuhi ? GREEN : RED,
                            fontSize: 9,
                            fontWeight: 700,
                          }}
                        >
                          · {cabTerpenuhi}/{withTarget.length} on track
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="text-right">
                        <p
                          style={{
                            color: pctCol2,
                            fontWeight: 900,
                            fontSize: 17,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {cabPct}%
                        </p>
                        <p
                          style={{
                            color: pctCol2,
                            fontSize: 8,
                            fontWeight: 700,
                          }}
                        >
                          {cabPct >= 100 ? "✓ On pace" : "⚠ Below target"}
                        </p>
                      </div>
                      <ChevronRightRoundedIcon
                        sx={{
                          fontSize: 16,
                          color: T.textFaint,
                          transform: cabOpen ? "rotate(90deg)" : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}
                      />
                    </div>
                  </button>
                  <div
                    className="mx-4 mb-3 rounded-full overflow-hidden"
                    style={{ height: 3, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, cabPct)}%`,
                        height: "100%",
                        background: pctCol2,
                        borderRadius: 9999,
                      }}
                    />
                  </div>

                  {/* Level 2: Jabatan groups (expanded when cabOpen) */}
                  {cabOpen && (
                    <div style={{ borderTop: `1px solid ${T.divider}` }}>
                      {LEVEL_ORDER.map((level) => {
                        const lvlMembers = cabMembers.filter(
                          (m) => m.level === level,
                        )
                        if (lvlMembers.length === 0) return null
                        const lvlKey2 = `bl:${cab}:${level}`
                        const lvlOpen2 = openLevels.has(lvlKey2)
                        const lvlCol = MGMT_LEVEL_COLOR[level]
                        const lvlShort = MGMT_LEVEL_SHORT[level]
                        const lvlVisits = lvlMembers.reduce(
                          (s, m) => s + m.monthVisits,
                          0,
                        )
                        const lvlTgt = lvlMembers
                          .filter((m) => m.monthTarget > 0)
                          .reduce((s, m) => s + m.monthTarget, 0)
                        const lvlExp = lvlMembers
                          .filter((m) => m.monthTarget > 0)
                          .reduce((s, m) => {
                            const exp = isCur
                              ? Math.max(
                                  1,
                                  Math.ceil(
                                    (m.monthTarget * TODAY_MAINDAY) / MAINDAYS,
                                  ),
                                )
                              : m.monthTarget
                            return s + exp
                          }, 0)
                        const lvlPct =
                          lvlExp > 0
                            ? Math.round((lvlVisits / lvlExp) * 100)
                            : 100
                        const lvlPctCol =
                          lvlPct >= 100 ? GREEN : lvlPct >= 70 ? ORANGE : RED
                        const lvlWithTgt = lvlMembers.filter(
                          (m) => m.monthTarget > 0,
                        )
                        const lvlTerpenuhi = lvlWithTgt.filter((m) => {
                          const exp = isCur
                            ? Math.max(
                                1,
                                Math.ceil(
                                  (m.monthTarget * TODAY_MAINDAY) / MAINDAYS,
                                ),
                              )
                            : m.monthTarget
                          return m.monthVisits >= exp
                        }).length

                        return (
                          <div
                            key={level}
                            style={{ borderTop: `1px solid ${T.divider}` }}
                          >
                            {/* Jabatan header — tap to expand members */}
                            <button
                              className="w-full flex items-center gap-3 px-4 py-2.5 active:opacity-70 transition-all"
                              style={{
                                background: lvlOpen2
                                  ? `${lvlCol}07`
                                  : "transparent",
                              }}
                              onClick={() => toggleLevel(lvlKey2)}
                            >
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ background: `${lvlCol}18` }}
                              >
                                <span
                                  style={{
                                    color: lvlCol,
                                    fontWeight: 900,
                                    fontSize: 9,
                                    fontFamily: FPOP,
                                  }}
                                >
                                  {lvlShort}
                                </span>
                              </div>
                              <div className="flex-1 text-left min-w-0">
                                <p
                                  style={{
                                    color: T.text,
                                    fontWeight: 800,
                                    fontSize: 11,
                                  }}
                                >
                                  {level}
                                </p>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span
                                    style={{
                                      color: lvlCol,
                                      fontSize: 9,
                                      fontWeight: 700,
                                    }}
                                  >
                                    {lvlMembers.length} people
                                  </span>
                                  <span
                                    style={{ color: T.textFaint, fontSize: 9 }}
                                  >
                                    · {lvlVisits}/{lvlTgt} visits
                                  </span>
                                  <span
                                    style={{
                                      color:
                                        lvlTerpenuhi === lvlWithTgt.length &&
                                        lvlWithTgt.length > 0
                                          ? GREEN
                                          : RED,
                                      fontSize: 9,
                                      fontWeight: 700,
                                    }}
                                  >
                                    · {lvlTerpenuhi}/{lvlWithTgt.length} on
                                    track
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                <span
                                  style={{
                                    color: lvlPctCol,
                                    fontWeight: 900,
                                    fontSize: 13,
                                    fontFamily: FPOP,
                                  }}
                                >
                                  {lvlPct}%
                                </span>
                                <ChevronRightRoundedIcon
                                  sx={{
                                    fontSize: 14,
                                    color: T.textFaint,
                                    transform: lvlOpen2
                                      ? "rotate(90deg)"
                                      : "rotate(0deg)",
                                    transition: "transform 0.2s",
                                  }}
                                />
                              </div>
                            </button>

                            {/* Level 3: Individual managers */}
                            {lvlOpen2 && (
                              <div
                                style={{ borderTop: `1px solid ${T.divider}` }}
                              >
                                {lvlMembers.map((m, mi) => {
                                  const hasTarget = m.monthTarget > 0
                                  const expected = hasTarget
                                    ? isCur
                                      ? Math.max(
                                          1,
                                          Math.ceil(
                                            (m.monthTarget * TODAY_MAINDAY) /
                                              MAINDAYS,
                                          ),
                                        )
                                      : m.monthTarget
                                    : 0
                                  const pacePct = hasTarget
                                    ? Math.round(
                                        (m.monthVisits / expected) * 100,
                                      )
                                    : null
                                  const isTerpenuhi =
                                    pacePct != null && pacePct >= 100
                                  const pctColor =
                                    pacePct == null
                                      ? T.textFaint
                                      : isTerpenuhi
                                        ? GREEN
                                        : pacePct >= 70
                                          ? ORANGE
                                          : RED
                                  return (
                                    <button
                                      key={m.id}
                                      onClick={() => {
                                        setSelMember(m)
                                        setSelDate(
                                          isCur ? TODAY_DAY : daysInMonth,
                                        )
                                        setMemberView("detail")
                                      }}
                                      className="w-full text-left active:opacity-70"
                                      style={{
                                        borderTop:
                                          mi === 0
                                            ? "none"
                                            : `1px solid ${T.divider}`,
                                        background:
                                          hasTarget && !isTerpenuhi
                                            ? `${RED}06`
                                            : `${lvlCol}04`,
                                      }}
                                    >
                                      <div className="px-4 py-2.5">
                                        <div className="flex items-center gap-2 mb-1.5">
                                          <div
                                            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-[10px]"
                                            style={{
                                              background: `${lvlCol}22`,
                                              color: lvlCol,
                                              fontFamily: FPOP,
                                            }}
                                          >
                                            {m.initials}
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
                                              {m.nama}
                                            </p>
                                            <p
                                              style={{
                                                color: T.textFaint,
                                                fontSize: 8,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                              }}
                                            >
                                              {m.proyek}
                                            </p>
                                          </div>
                                          <div className="flex items-center gap-1 flex-shrink-0">
                                            {pacePct != null ? (
                                              <span
                                                style={{
                                                  color: isTerpenuhi
                                                    ? GREEN
                                                    : pctColor,
                                                  fontSize: 9,
                                                  fontWeight: 800,
                                                  background: isTerpenuhi
                                                    ? `${GREEN}18`
                                                    : `${pctColor}15`,
                                                  paddingLeft: 6,
                                                  paddingRight: 6,
                                                  paddingTop: 2,
                                                  paddingBottom: 2,
                                                  borderRadius: 6,
                                                }}
                                              >
                                                {isTerpenuhi
                                                  ? "✓ On Track"
                                                  : `${pacePct}% short`}
                                              </span>
                                            ) : (
                                              <span
                                                style={{
                                                  color: T.textFaint,
                                                  fontSize: 8,
                                                }}
                                              >
                                                —
                                              </span>
                                            )}
                                            <ChevronRightRoundedIcon
                                              sx={{
                                                fontSize: 13,
                                                color: T.textFaint,
                                              }}
                                            />
                                          </div>
                                        </div>
                                        {pacePct != null && (
                                          <div className="pl-9">
                                            <div className="flex justify-between mb-0.5">
                                              <span
                                                style={{
                                                  color: T.textFaint,
                                                  fontSize: 8,
                                                }}
                                              >
                                                {isCur
                                                  ? `up to day ${TODAY_DAY} — ${m.monthVisits}/${expected} visits`
                                                  : MONTH_NAMES[viewMonth]}
                                              </span>
                                              <span
                                                style={{
                                                  color: pctColor,
                                                  fontSize: 8,
                                                  fontWeight: 900,
                                                }}
                                              >
                                                {pacePct}%
                                              </span>
                                            </div>
                                            <div
                                              className="rounded-full overflow-hidden"
                                              style={{
                                                height: 3,
                                                background: T.trackColor,
                                              }}
                                            >
                                              <div
                                                style={{
                                                  width: `${Math.min(100, pacePct)}%`,
                                                  height: "100%",
                                                  borderRadius: 9999,
                                                  background: pctColor,
                                                }}
                                              />
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </button>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Helicopter View ───────────────────────────────────────────────────────────
type VisitType = "Regular" | "Meeting" | "Inspection"
interface VisitEntry {
  project: string
  cabang: string
  lastVisit: string | null
  visitor: string | null
  visitType?: VisitType
  freq: number
  scheduledDate?: string
  lastVisitYear?: string
  picManagerId: string
}
const VISIT_LOG: VisitEntry[] = REAL_PROJECT_DIRECTORY.map((project, index) => {
  const manager = MGMT_TEAM[index % MGMT_TEAM.length]
  const hasCurrentMonthVisit = index % 4 !== 0
  const hasOlderVisit = !hasCurrentMonthVisit && index % 3 !== 0
  return {
    project,
    cabang: projectBranch(project),
    lastVisit: hasCurrentMonthVisit
      ? `2026-08-${String(1 + (index % 18)).padStart(2, "0")}`
      : null,
    visitor: hasCurrentMonthVisit ? manager.nama : null,
    visitType: (["Regular", "Inspection", "Meeting"] as VisitType[])[index % 3],
    freq: [7, 10, 14, 21][index % 4],
    scheduledDate: hasCurrentMonthVisit
      ? undefined
      : `2026-08-${String(20 + (index % 9)).padStart(2, "0")}`,
    lastVisitYear: hasOlderVisit
      ? `2026-${String(1 + (index % 6)).padStart(2, "0")}-${String(4 + (index % 20)).padStart(2, "0")}`
      : undefined,
    picManagerId: manager.id,
  }
})

// ── Visit status helpers ──────────────────────────────────────────────────────
function vBulan(v: VisitEntry) {
  return !!v.lastVisit && v.lastVisit.startsWith("2026-08")
}
function vTahun(v: VisitEntry) {
  if (vBulan(v)) return true
  if (v.lastVisit && v.lastVisit.startsWith("2026")) return true
  if (v.lastVisitYear && v.lastVisitYear.startsWith("2026")) return true
  return false
}
function vPernah(v: VisitEntry) {
  return !!(v.lastVisit || v.lastVisitYear)
}
const MO_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]
function vFmtDate(iso: string) {
  const [yr, m, d] = iso.split("-")
  return `${parseInt(d)} ${MO_NAMES[parseInt(m) - 1]} ${yr}`
}
function vLastLabel(v: VisitEntry) {
  const d = v.lastVisit ?? v.lastVisitYear ?? null
  return d ? vFmtDate(d) : "Never visited"
}
const VISIT_TYPE_COLOR: Record<VisitType, string> = {
  Regular: TEAL,
  Meeting: BLUE,
  Inspection: PURPLE,
}

// ── Belum Dikunjungi Screen ───────────────────────────────────────────────────
type BelumStatFilter = "all" | "bulan" | "tahun" | "pernah"

function BelumDikunjungiScreen({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const cs: React.CSSProperties = {
    background: T.card,
    border: `1px solid ${T.cardBorder}`,
  }

  const [view, setView] = useState<"project" | "manager">("project")
  const [level, setLevel] = useState<"nasional" | "cabang" | "filtered">(
    "nasional",
  )
  const [selCabang, setSelCabang] = useState("")
  const [selManager, setSelManager] = useState<MgmtMember | null>(null)
  const [statFilter, setStatFilter] = useState<BelumStatFilter>("all")
  const [searchQ, setSearchQ] = useState("")
  const [showHistori, setShowHistori] = useState(false)

  const goBack = () => {
    if (view === "manager" && selManager) {
      setSelManager(null)
      setShowHistori(false)
      return
    }
    if (level === "filtered") {
      setLevel("nasional")
      setStatFilter("all")
      return
    }
    if (level === "cabang") {
      setLevel("nasional")
      return
    }
    onClose()
  }

  // Filtered by search
  const searched = (list: VisitEntry[]) =>
    searchQ.trim()
      ? list.filter((v) =>
          v.project.toLowerCase().includes(searchQ.trim().toLowerCase()),
        )
      : list

  const allBelumBulan = VISIT_LOG.filter((v) => !vBulan(v))
  const allBelumTahun = VISIT_LOG.filter((v) => !vTahun(v))
  const allBelumPernah = VISIT_LOG.filter((v) => !vPernah(v))
  const allSudah = VISIT_LOG.filter((v) => vBulan(v))

  const cabangSummary = CABANG_LIST.map((c) => {
    const all = VISIT_LOG.filter((v) => v.cabang === c)
    const sudah = all.filter((v) => vBulan(v)).length
    return {
      cabang: c,
      color: CABANG_COLOR[c] ?? ORANGE,
      total: all.length,
      sudah,
      belumB: all.filter((v) => !vBulan(v)).length,
      belumT: all.filter((v) => !vTahun(v)).length,
      belumP: all.filter((v) => !vPernah(v)).length,
    }
  }).filter((c) => c.total > 0)

  const mgrWithBelum = MGMT_TEAM.filter((m) =>
    VISIT_LOG.some((v) => v.picManagerId === m.id && !vBulan(v)),
  )

  // Group per-manager list by cabang, sorted by most unvisited projects first
  const mgrCabangGroups: {
    cabang: string
    totalBelum: number
    mgrs: MgmtMember[]
  }[] = (() => {
    const map = new Map<string, { totalBelum: number; mgrs: MgmtMember[] }>()
    for (const mgr of mgrWithBelum) {
      const belum = VISIT_LOG.filter(
        (v) => v.picManagerId === mgr.id && !vBulan(v),
      ).length
      if (!map.has(mgr.cabang)) map.set(mgr.cabang, { totalBelum: 0, mgrs: [] })
      const g = map.get(mgr.cabang)!
      g.totalBelum += belum
      g.mgrs.push(mgr)
    }
    return Array.from(map.entries())
      .map(([cabang, { totalBelum, mgrs }]) => ({
        cabang,
        totalBelum,
        mgrs: [...mgrs].sort(
          (a, b) =>
            VISIT_LOG.filter((v) => v.picManagerId === b.id && !vBulan(v))
              .length -
            VISIT_LOG.filter((v) => v.picManagerId === a.id && !vBulan(v))
              .length,
        ),
      }))
      .sort((a, b) => b.totalBelum - a.totalBelum)
  })()

  const breadcrumb =
    view === "manager"
      ? selManager
        ? selManager.nama
        : "Per Manager"
      : level === "filtered"
        ? statFilter === "pernah"
          ? "Never Visited — All Branches"
          : statFilter === "tahun"
            ? "Not This Year — All"
            : "Not This Month — All"
        : level === "cabang"
          ? `National › ${selCabang}`
          : "National"

  // ── Shared unvisited project card ──
  function BelumCard({ v }: { v: VisitEntry }) {
    const mgr = MGMT_TEAM.find((m) => m.id === v.picManagerId)
    const mgrCol = mgr ? MGMT_LEVEL_COLOR[mgr.level] : ORANGE
    const tag = !vPernah(v)
      ? { label: "Never visited", color: RED }
      : !vTahun(v)
        ? { label: "Not this year", color: PURPLE }
        : { label: "Not this month", color: ORANGE }
    return (
      <div
        className="rounded-2xl p-3 flex flex-col gap-2"
        style={{ background: T.card, border: `1px solid ${tag.color}28` }}
      >
        <div className="flex items-start gap-2">
          <span
            className="flex-shrink-0 px-2 py-0.5 rounded-full text-[8px] font-black mt-0.5"
            style={{ background: `${tag.color}18`, color: tag.color }}
          >
            {tag.label}
          </span>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 11.5,
                lineHeight: 1.3,
              }}
            >
              {v.project}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{v.cabang}</p>
          </div>
        </div>
        {mgr && (
          <div
            className="flex items-center gap-2 pt-2"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-[9px] font-black"
              style={{ background: `${mgrCol}20`, color: mgrCol }}
            >
              {mgr.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 10.5,
                  lineHeight: 1.2,
                }}
              >
                {mgr.nama}
              </p>
              <p style={{ color: mgrCol, fontSize: 8.5, fontWeight: 700 }}>
                {mgr.level}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p style={{ color: T.textFaint, fontSize: 8 }}>Last visited</p>
              <p
                style={{
                  color: vPernah(v) ? T.textSub : RED,
                  fontWeight: 800,
                  fontSize: 9,
                }}
              >
                {vLastLabel(v)}
              </p>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ── Visited project card ──
  function SudahCard({ v }: { v: VisitEntry }) {
    const vTypeCol = v.visitType ? VISIT_TYPE_COLOR[v.visitType] : TEAL
    return (
      <div
        className="rounded-2xl p-3 flex flex-col gap-2"
        style={{ background: T.card, border: `1px solid ${GREEN}28` }}
      >
        <div className="flex items-start gap-2">
          {v.visitType && (
            <span
              className="flex-shrink-0 px-2 py-0.5 rounded-full text-[8px] font-black mt-0.5"
              style={{ background: `${vTypeCol}18`, color: vTypeCol }}
            >
              {v.visitType}
            </span>
          )}
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 11.5,
                lineHeight: 1.3,
              }}
            >
              {v.project}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{v.cabang}</p>
          </div>
          <CheckCircleRoundedIcon
            sx={{ fontSize: 16, color: GREEN, flexShrink: 0 }}
          />
        </div>
        <div
          className="flex items-center gap-2 pt-2"
          style={{ borderTop: `1px solid ${T.divider}` }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: `${GREEN}18` }}
          >
            <CheckRoundedIcon sx={{ fontSize: 14, color: GREEN }} />
          </div>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 10.5,
                lineHeight: 1.2,
              }}
            >
              {v.visitor}
            </p>
            <p style={{ color: T.textFaint, fontSize: 8.5 }}>
              Visited {v.lastVisit ? vFmtDate(v.lastVisit) : "-"}
            </p>
          </div>
        </div>
      </div>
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
      {/* Header */}
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-2 flex items-center gap-3">
          <button
            onClick={goBack}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
          </button>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
              }}
            >
              Projects Not Yet Visited
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{breadcrumb}</p>
          </div>
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full flex-shrink-0"
            style={{ background: `${RED}12`, border: `1px solid ${RED}25` }}
          >
            <ReportProblemRoundedIcon sx={{ fontSize: 11, color: RED }} />
            <span style={{ color: RED, fontWeight: 800, fontSize: 9 }}>
              {allBelumBulan.length} unvisited
            </span>
          </div>
        </div>
        {/* View tabs */}
        <div className="flex gap-1.5 px-4 pb-2">
          {[
            { key: "project" as const, label: "Per Project" },
            { key: "manager" as const, label: "Per Manager" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setView(t.key)
                setSelManager(null)
                setLevel("nasional")
                setStatFilter("all")
                setSearchQ("")
              }}
              className="flex-1 py-1.5 rounded-xl text-[10px] font-black transition-all"
              style={
                view === t.key
                  ? {
                      background: RED,
                      color: "white",
                      boxShadow: `0 2px 8px ${RED}40`,
                    }
                  : {
                      background: T.inputBg,
                      color: T.textFaint,
                      border: `1px solid ${T.cardBorder}`,
                    }
              }
            >
              {t.label}
            </button>
          ))}
        </div>
        {/* Search bar */}
        <div
          className="mx-4 mb-3 flex items-center gap-2 rounded-xl px-3 py-2"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
          <input
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search project name..."
            style={
              {
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: T.text,
                fontSize: 11,
              } as React.CSSProperties
            }
          />
          {searchQ && (
            <button onClick={() => setSearchQ("")}>
              <span style={{ color: T.textFaint, fontSize: 14 }}>×</span>
            </button>
          )}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ══ PER PROJECT — NASIONAL ══ */}
        {view === "project" && level === "nasional" && (
          <>
            {/* Tappable stat cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  key: "bulan" as BelumStatFilter,
                  label: "Not This\nMonth",
                  val: allBelumBulan.length,
                  color: ORANGE,
                },
                {
                  key: "tahun" as BelumStatFilter,
                  label: "Not This\nYear",
                  val: allBelumTahun.length,
                  color: PURPLE,
                },
                {
                  key: "pernah" as BelumStatFilter,
                  label: "Never\nVisited",
                  val: allBelumPernah.length,
                  color: RED,
                },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => {
                    setStatFilter(s.key)
                    setLevel("filtered")
                  }}
                  className="rounded-2xl p-3 text-center transition-all active:scale-95"
                  style={{
                    ...cs,
                    boxShadow:
                      statFilter === s.key ? `0 4px 12px ${s.color}30` : "none",
                  }}
                >
                  <p
                    style={{
                      color: s.color,
                      fontWeight: 900,
                      fontSize: 22,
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
                      marginTop: 3,
                      whiteSpace: "pre-line",
                      lineHeight: 1.4,
                    }}
                  >
                    {s.label}
                  </p>
                  <p
                    style={{
                      color: s.color,
                      fontSize: 7,
                      marginTop: 2,
                      fontWeight: 700,
                    }}
                  >
                    Tap to view →
                  </p>
                </button>
              ))}
            </div>

            {/* Per-cabang with % visited bar */}
            <div className="rounded-2xl overflow-hidden" style={cs}>
              <div
                className="px-4 py-3"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                  By Branch
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}>
                  % visited this month
                </p>
              </div>
              {cabangSummary.map((c, i) => {
                const pct =
                  c.total > 0 ? Math.round((c.sudah / c.total) * 100) : 0
                const pctCol = pct >= 80 ? GREEN : pct >= 50 ? ORANGE : RED
                return (
                  <button
                    key={c.cabang}
                    onClick={() => {
                      setSelCabang(c.cabang)
                      setLevel("cabang")
                    }}
                    className="w-full text-left flex flex-col px-4 py-3 transition-all active:opacity-70"
                    style={{
                      borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ background: c.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          style={{
                            color: T.text,
                            fontWeight: 800,
                            fontSize: 11,
                          }}
                        >
                          {c.cabang}
                        </p>
                      </div>
                      <span
                        style={{
                          color: pctCol,
                          fontWeight: 900,
                          fontSize: 12,
                          fontFamily: FPOP,
                        }}
                      >
                        {pct}%
                      </span>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {c.belumP > 0 && (
                          <span
                            className="px-1.5 py-0.5 rounded-full text-[7px] font-black"
                            style={{ background: `${RED}18`, color: RED }}
                          >
                            {c.belumP}✗
                          </span>
                        )}
                        {c.belumB > 0 && (
                          <span
                            className="px-1.5 py-0.5 rounded-full text-[7px] font-black"
                            style={{ background: `${ORANGE}18`, color: ORANGE }}
                          >
                            {c.belumB} unvisited
                          </span>
                        )}
                      </div>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 13, color: T.textFaint }}
                      />
                    </div>
                    {/* % bar: green = sudah, red = belum */}
                    <div
                      className="rounded-full overflow-hidden flex gap-px ml-5"
                      style={{ height: 5, background: T.trackColor }}
                    >
                      <div
                        style={{
                          width: `${pct}%`,
                          height: "100%",
                          background: pctCol,
                          borderRadius: 9999,
                          transition: "width 0.4s",
                        }}
                      />
                    </div>
                    <div className="flex justify-between ml-5 mt-0.5">
                      <p
                        style={{ color: GREEN, fontSize: 7.5, fontWeight: 700 }}
                      >
                        {c.sudah} visited
                      </p>
                      <p style={{ color: RED, fontSize: 7.5, fontWeight: 700 }}>
                        {c.belumB} unvisited
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {/* ══ PER PROJECT — FILTERED (from stat card tap) ══ */}
        {view === "project" &&
          level === "filtered" &&
          (() => {
            const list =
              statFilter === "pernah"
                ? searched(allBelumPernah)
                : statFilter === "tahun"
                  ? searched(allBelumTahun)
                  : searched(allBelumBulan)
            const label =
              statFilter === "pernah"
                ? "NEVER VISITED"
                : statFilter === "tahun"
                  ? "NOT VISITED THIS YEAR"
                  : "NOT VISITED THIS MONTH"
            const col =
              statFilter === "pernah"
                ? RED
                : statFilter === "tahun"
                  ? PURPLE
                  : ORANGE
            return (
              <>
                <p style={{ color: col, fontSize: 9, fontWeight: 800 }}>
                  {label} — {list.length} PROJECT
                </p>
                {list.length === 0 ? (
                  <div className="py-10 text-center">
                    <p style={{ color: T.textFaint, fontSize: 12 }}>
                      No project found for "{searchQ}"
                    </p>
                  </div>
                ) : (
                  list.map((v, i) => <BelumCard key={i} v={v} />)
                )}
              </>
            )
          })()}

        {/* ══ PER PROJECT — CABANG ══ */}
        {view === "project" &&
          level === "cabang" &&
          (() => {
            const belum = searched(
              VISIT_LOG.filter((v) => v.cabang === selCabang && !vBulan(v)),
            )
            const sudah = searched(
              VISIT_LOG.filter((v) => v.cabang === selCabang && vBulan(v)),
            )
            const total = VISIT_LOG.filter((v) => v.cabang === selCabang).length
            const pct = total > 0 ? Math.round((sudah.length / total) * 100) : 0
            const pctCol = pct >= 80 ? GREEN : pct >= 50 ? ORANGE : RED
            return (
              <>
                {/* Summary bar */}
                <div className="rounded-2xl p-4" style={cs}>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      marginBottom: 6,
                    }}
                  >
                    {selCabang.toUpperCase()} — AUGUST 2026 VISIT STATUS
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${pctCol}15`,
                        border: `2px solid ${pctCol}35`,
                      }}
                    >
                      <span
                        style={{
                          color: pctCol,
                          fontWeight: 900,
                          fontSize: 16,
                          fontFamily: FPOP,
                        }}
                      >
                        {pct}%
                      </span>
                    </div>
                    <div className="flex-1">
                      <p
                        style={{ color: T.text, fontWeight: 800, fontSize: 12 }}
                      >
                        Already visited:{" "}
                        <span style={{ color: GREEN }}>{sudah.length}</span>
                      </p>
                      <p
                        style={{ color: T.text, fontWeight: 800, fontSize: 12 }}
                      >
                        Not yet visited:{" "}
                        <span style={{ color: RED }}>{belum.length}</span>
                      </p>
                    </div>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ height: 6, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        background: pctCol,
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                </div>

                {/* Belum section */}
                {belum.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                      <span
                        style={{ color: RED, fontSize: 9, fontWeight: 800 }}
                      >
                        NOT YET VISITED ({belum.length})
                      </span>
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                    </div>
                    {belum.map((v, i) => (
                      <BelumCard key={i} v={v} />
                    ))}
                  </div>
                )}

                {/* Sudah section */}
                {sudah.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                      <span
                        style={{ color: GREEN, fontSize: 9, fontWeight: 800 }}
                      >
                        VISITED ({sudah.length})
                      </span>
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                    </div>
                    {sudah.map((v, i) => (
                      <SudahCard key={i} v={v} />
                    ))}
                  </div>
                )}

                {belum.length === 0 && sudah.length === 0 && (
                  <div className="py-10 text-center">
                    <p style={{ color: T.textFaint, fontSize: 12 }}>
                      No project found for "{searchQ}"
                    </p>
                  </div>
                )}
              </>
            )
          })()}

        {/* ══ PER MANAGER — LIST (grouped by cabang, most unvisited first) ══ */}
        {view === "manager" && !selManager && (
          <>
            <p style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
              {mgrWithBelum.length} MANAGERS · {mgrCabangGroups.length} BRANCHES
              WITH UNVISITED PROJECTS
            </p>
            {mgrCabangGroups.map(({ cabang, totalBelum, mgrs }) => (
              <div key={cabang} className="flex flex-col gap-2">
                {/* Cabang header */}
                <div className="flex items-center gap-2 px-1 pt-1">
                  <div
                    className="h-px flex-1"
                    style={{ background: T.divider }}
                  />
                  <div className="flex items-center gap-1.5">
                    <span
                      style={{
                        color: CABANG_COLOR[cabang] ?? ORANGE,
                        fontSize: 9,
                        fontWeight: 900,
                      }}
                    >
                      {cabang.toUpperCase()}
                    </span>
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-black"
                      style={{ background: `${RED}15`, color: RED }}
                    >
                      {totalBelum} unvisited
                    </span>
                  </div>
                  <div
                    className="h-px flex-1"
                    style={{ background: T.divider }}
                  />
                </div>
                {/* Manager cards in this cabang */}
                {mgrs.map((mgr) => {
                  const mgrCol = MGMT_LEVEL_COLOR[mgr.level]
                  const allMgrP = VISIT_LOG.filter(
                    (v) => v.picManagerId === mgr.id,
                  )
                  const sudahB = allMgrP.filter((v) => vBulan(v)).length
                  const totalP = allMgrP.length
                  const pct =
                    totalP > 0 ? Math.round((sudahB / totalP) * 100) : 0
                  const myProj = allMgrP.filter((v) => !vBulan(v))
                  const cntP = myProj.filter((v) => !vPernah(v)).length
                  return (
                    <button
                      key={mgr.id}
                      onClick={() => setSelManager(mgr)}
                      className="w-full text-left rounded-2xl p-3 flex flex-col gap-2 transition-all active:scale-[0.98]"
                      style={cs}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 font-black text-sm"
                          style={{ background: `${mgrCol}22`, color: mgrCol }}
                        >
                          {mgr.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 800,
                              fontSize: 12,
                              lineHeight: 1.2,
                            }}
                          >
                            {mgr.nama}
                          </p>
                          <p
                            style={{
                              color: mgrCol,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {mgr.level}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          <span
                            className="px-2 py-0.5 rounded-full text-[8px] font-black"
                            style={{ background: `${ORANGE}18`, color: ORANGE }}
                          >
                            {myProj.length} not visited this month
                          </span>
                          {cntP > 0 && (
                            <span
                              className="px-2 py-0.5 rounded-full text-[8px] font-black"
                              style={{ background: `${RED}15`, color: RED }}
                            >
                              {cntP} never visited
                            </span>
                          )}
                        </div>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 14, color: T.textFaint }}
                        />
                      </div>
                      {totalP > 0 && (
                        <div className="flex flex-col gap-1 px-1">
                          <div className="flex items-center justify-between">
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 8,
                                fontWeight: 600,
                              }}
                            >
                              Visited this month
                            </span>
                            <span
                              style={{
                                color:
                                  pct === 100
                                    ? GREEN
                                    : pct >= 50
                                      ? ORANGE
                                      : RED,
                                fontSize: 9,
                                fontWeight: 800,
                              }}
                            >
                              {sudahB}/{totalP} ({pct}%)
                            </span>
                          </div>
                          <div
                            className="rounded-full overflow-hidden"
                            style={
                              {
                                height: 4,
                                background: `${T.textFaint}25`,
                              } as React.CSSProperties
                            }
                          >
                            <div
                              className="h-full rounded-full transition-all"
                              style={
                                {
                                  width: `${pct}%`,
                                  background:
                                    pct === 100
                                      ? GREEN
                                      : pct >= 50
                                        ? ORANGE
                                        : RED,
                                } as React.CSSProperties
                              }
                            />
                          </div>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </>
        )}

        {/* ══ PER MANAGER — DETAIL ══ */}
        {view === "manager" &&
          selManager &&
          (() => {
            const mgrCol = MGMT_LEVEL_COLOR[selManager.level]
            const allMgrAll = VISIT_LOG.filter(
              (v) => v.picManagerId === selManager.id,
            )
            const sudahBAll = allMgrAll.filter((v) => vBulan(v)).length
            const totalAll = allMgrAll.length
            const pctAll =
              totalAll > 0 ? Math.round((sudahBAll / totalAll) * 100) : 0
            const pctColor =
              pctAll === 100 ? GREEN : pctAll >= 50 ? ORANGE : RED
            const allMgr = searched(allMgrAll)
            const belumList = allMgr.filter((v) => !vBulan(v))
            const sudahList = allMgr.filter((v) => vBulan(v))
            const bulanOnly = belumList.filter((v) => vTahun(v))
            const tahunOnly = belumList.filter((v) => !vTahun(v) && vPernah(v))
            const neverSeen = belumList.filter((v) => !vPernah(v))
            // Histori = all entries with any visit record, sorted newest first
            const historiList = [...allMgr]
              .filter((v) => vPernah(v))
              .sort((a, b) => {
                const da = a.lastVisit || a.lastVisitYear || ""
                const db = b.lastVisit || b.lastVisitYear || ""
                return db.localeCompare(da)
              })
            return (
              <>
                {/* Header card */}
                <div className="rounded-2xl p-4 flex flex-col gap-3" style={cs}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 font-black text-base"
                      style={{ background: `${mgrCol}22`, color: mgrCol }}
                    >
                      {selManager.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 900,
                          fontSize: 14,
                          lineHeight: 1.2,
                        }}
                      >
                        {selManager.nama}
                      </p>
                      <p
                        style={{ color: mgrCol, fontSize: 10, fontWeight: 700 }}
                      >
                        {selManager.level}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        {selManager.cabang} · {totalAll} projects monitored
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                      <span
                        style={{
                          color: pctColor,
                          fontSize: 22,
                          fontWeight: 900,
                          lineHeight: 1,
                        }}
                      >
                        {pctAll}%
                      </span>
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 600,
                        }}
                      >
                        this month
                      </span>
                    </div>
                  </div>
                  {totalAll > 0 && (
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 8,
                            fontWeight: 600,
                          }}
                        >
                          Visited this month
                        </span>
                        <span
                          style={{
                            color: pctColor,
                            fontSize: 9,
                            fontWeight: 800,
                          }}
                        >
                          {sudahBAll} of {totalAll} projects
                        </span>
                      </div>
                      <div
                        className="rounded-full overflow-hidden"
                        style={
                          {
                            height: 5,
                            background: `${T.textFaint}25`,
                          } as React.CSSProperties
                        }
                      >
                        <div
                          className="h-full rounded-full"
                          style={
                            {
                              width: `${pctAll}%`,
                              background: pctColor,
                            } as React.CSSProperties
                          }
                        />
                      </div>
                    </div>
                  )}
                  {/* Histori toggle */}
                  {historiList.length > 0 && (
                    <button
                      onClick={() => setShowHistori((h) => !h)}
                      className="rounded-xl px-3 py-2 flex items-center justify-between"
                      style={{
                        background: `${BLUE}12`,
                        border: `1px solid ${BLUE}30`,
                      }}
                    >
                      <span
                        style={{ color: BLUE, fontSize: 10, fontWeight: 700 }}
                      >
                        Visit History ({historiList.length} projects)
                      </span>
                      <span style={{ color: BLUE, fontSize: 12 }}>
                        {showHistori ? "▲" : "▼"}
                      </span>
                    </button>
                  )}
                </div>

                {/* Histori section (collapsible) */}
                {showHistori && historiList.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                      <span
                        style={{ color: BLUE, fontSize: 9, fontWeight: 800 }}
                      >
                        VISIT HISTORY ({historiList.length})
                      </span>
                      <div
                        className="h-px flex-1"
                        style={{ background: T.divider }}
                      />
                    </div>
                    {historiList.map((v, i) => {
                      const visitDate = v.lastVisit || v.lastVisitYear
                      const isBulan = vBulan(v)
                      const vTypeCol = v.visitType
                        ? VISIT_TYPE_COLOR[v.visitType]
                        : TEAL
                      return (
                        <div
                          key={i}
                          className="rounded-2xl p-3 flex flex-col gap-2"
                          style={{
                            background: T.card,
                            border: `1px solid ${
                              isBulan ? GREEN + "30" : T.cardBorder
                            }`,
                          }}
                        >
                          <div className="flex items-start gap-2">
                            {v.visitType ? (
                              <span
                                className="flex-shrink-0 px-2 py-0.5 rounded-full text-[8px] font-black mt-0.5"
                                style={{
                                  background: `${vTypeCol}18`,
                                  color: vTypeCol,
                                }}
                              >
                                {v.visitType}
                              </span>
                            ) : (
                              <span
                                className="flex-shrink-0 px-2 py-0.5 rounded-full text-[8px] font-black mt-0.5"
                                style={{ background: `${TEAL}15`, color: TEAL }}
                              >
                                Regular
                              </span>
                            )}
                            <div className="flex-1 min-w-0">
                              <p
                                style={{
                                  color: T.text,
                                  fontWeight: 800,
                                  fontSize: 11.5,
                                  lineHeight: 1.3,
                                }}
                              >
                                {v.project}
                              </p>
                              <p style={{ color: T.textFaint, fontSize: 9 }}>
                                {v.cabang}
                              </p>
                            </div>
                            {isBulan && (
                              <CheckCircleRoundedIcon
                                sx={{
                                  fontSize: 14,
                                  color: GREEN,
                                  flexShrink: 0,
                                }}
                              />
                            )}
                          </div>
                          <div
                            className="flex items-center gap-2 pt-1.5"
                            style={{ borderTop: `1px solid ${T.divider}` }}
                          >
                            <div className="flex-1 min-w-0">
                              <p
                                style={{
                                  color: T.textSub,
                                  fontWeight: 700,
                                  fontSize: 9.5,
                                }}
                              >
                                {v.visitor || selManager.nama}
                              </p>
                            </div>
                            <span
                              style={{
                                color: isBulan ? GREEN : T.textFaint,
                                fontSize: 9,
                                fontWeight: 700,
                              }}
                            >
                              {visitDate ? vFmtDate(visitDate) : "–"}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                {!showHistori && (
                  <>
                    {bulanOnly.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5">
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                          <span
                            style={{
                              color: ORANGE,
                              fontSize: 9,
                              fontWeight: 800,
                            }}
                          >
                            NOT THIS MONTH ({bulanOnly.length})
                          </span>
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                        </div>
                        {bulanOnly.map((v, i) => (
                          <BelumCard key={i} v={v} />
                        ))}
                      </div>
                    )}

                    {tahunOnly.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5">
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                          <span
                            style={{
                              color: PURPLE,
                              fontSize: 9,
                              fontWeight: 800,
                            }}
                          >
                            NOT THIS YEAR ({tahunOnly.length})
                          </span>
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                        </div>
                        {tahunOnly.map((v, i) => (
                          <BelumCard key={i} v={v} />
                        ))}
                      </div>
                    )}

                    {neverSeen.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5">
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                          <span
                            style={{ color: RED, fontSize: 9, fontWeight: 800 }}
                          >
                            NEVER VISITED ({neverSeen.length})
                          </span>
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                        </div>
                        {neverSeen.map((v, i) => (
                          <BelumCard key={i} v={v} />
                        ))}
                      </div>
                    )}

                    {sudahList.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1.5">
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 9,
                              fontWeight: 800,
                            }}
                          >
                            VISITED THIS MONTH ({sudahList.length})
                          </span>
                          <div
                            className="h-px flex-1"
                            style={{ background: T.divider }}
                          />
                        </div>
                        {sudahList.map((v, i) => (
                          <SudahCard key={i} v={v} />
                        ))}
                      </div>
                    )}

                    {allMgr.length === 0 && (
                      <div className="py-10 text-center">
                        <p style={{ color: T.textFaint, fontSize: 12 }}>
                          No project found for "{searchQ}"
                        </p>
                      </div>
                    )}
                  </>
                )}
              </>
            )
          })()}
      </div>
    </div>
  )
}

const HV_CABANG_LIST = [
  "All",
  ...Array.from(new Set(VISIT_LOG.map((v) => v.cabang))).sort(),
]
const HV_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]
function hvFmtDate(iso: string) {
  const [, m, d] = iso.split("-")
  return `${parseInt(d)} ${HV_MONTHS[parseInt(m) - 1]}`
}

function HvKunjungan({
  T,
  cabangFilter,
  setCabangFilter,
}: {
  T: any
  cabangFilter: string
  setCabangFilter: (c: string) => void
}) {
  const [searchQ, setSearchQ] = useState("")
  const [showMore, setShowMore] = useState(false)
  const LIMIT = 5

  const filtered = VISIT_LOG.filter(
    (v) =>
      (cabangFilter === "All" || v.cabang === cabangFilter) &&
      (searchQ === "" ||
        v.project.toLowerCase().includes(searchQ.toLowerCase())),
  )
  const belumBulanIni = filtered.filter((v) => !v.lastVisit && v.scheduledDate)
  const belumTahunIni = filtered.filter((v) => !v.lastVisit && !v.scheduledDate)
  const sudahVisit = filtered.filter((v) => v.lastVisit)
  const showBelumTahun = showMore
    ? belumTahunIni
    : belumTahunIni.slice(0, LIMIT)

  return (
    <>
      {/* Search */}
      <div
        className="flex items-center gap-2 rounded-xl px-3 py-2"
        style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
      >
        <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
        <input
          value={searchQ}
          onChange={(e) => setSearchQ(e.target.value)}
          placeholder="Search project name..."
          className="flex-1 bg-transparent outline-none text-[11px]"
          style={{ color: T.text }}
        />
      </div>

      {/* Cabang filter */}
      <div
        className="flex gap-1.5 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {HV_CABANG_LIST.map((c) => (
          <button
            key={c}
            onClick={() => setCabangFilter(c)}
            className="flex-shrink-0 px-2.5 py-1 rounded-full text-[9px] font-black transition-all"
            style={
              cabangFilter === c
                ? { background: TEAL, color: "white" }
                : {
                    background: T.inputBg,
                    color: T.textFaint,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            {c.replace("Jawa ", "J.")}
          </button>
        ))}
      </div>

      {/* Section: Belum bulan ini — ada jadwal */}
      {belumBulanIni.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-px flex-1" style={{ background: T.divider }} />
            <span style={{ color: ORANGE, fontSize: 9, fontWeight: 800 }}>
              NOT VISITED — SCHEDULED
            </span>
            <div className="h-px flex-1" style={{ background: T.divider }} />
          </div>
          {belumBulanIni.map((v) => (
            <div
              key={v.project}
              className="rounded-xl px-3 py-3 flex items-start gap-2"
              style={{
                background: `${ORANGE}0C`,
                border: `1px solid ${ORANGE}35`,
              }}
            >
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 11,
                    lineHeight: 1.3,
                  }}
                >
                  {v.project}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}>
                  {v.cabang}
                </p>
              </div>
              <div className="flex flex-col items-end flex-shrink-0 gap-1">
                <span
                  className="px-2 py-0.5 rounded-full text-[9px] font-black"
                  style={{ background: `${ORANGE}20`, color: ORANGE }}
                >
                  Scheduled {hvFmtDate(v.scheduledDate!)}
                </span>
                {v.lastVisitYear && (
                  <p style={{ color: T.textFaint, fontSize: 9 }}>
                    Last {hvFmtDate(v.lastVisitYear)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section: Belum dikunjungi tahun ini */}
      {belumTahunIni.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-px flex-1" style={{ background: T.divider }} />
            <span style={{ color: RED, fontSize: 9, fontWeight: 800 }}>
              NOT VISITED THIS YEAR
            </span>
            <div className="h-px flex-1" style={{ background: T.divider }} />
          </div>
          {showBelumTahun.map((v) => (
            <div
              key={v.project}
              className="rounded-xl px-3 py-3 flex items-start gap-2"
              style={{ background: `${RED}0A`, border: `1px solid ${RED}28` }}
            >
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 11,
                    lineHeight: 1.3,
                  }}
                >
                  {v.project}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}>
                  {v.cabang}
                </p>
              </div>
              {v.lastVisitYear && (
                <div className="flex flex-col items-end flex-shrink-0">
                  <p style={{ color: T.textFaint, fontSize: 9 }}>
                    Last visited
                  </p>
                  <p style={{ color: RED, fontWeight: 900, fontSize: 10 }}>
                    {hvFmtDate(v.lastVisitYear)}
                  </p>
                </div>
              )}
            </div>
          ))}
          {belumTahunIni.length > LIMIT && (
            <button
              onClick={() => setShowMore(!showMore)}
              className="py-2.5 rounded-xl text-[10px] font-black transition-all active:scale-95"
              style={{
                background: T.inputBg,
                color: T.textSub,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {showMore
                ? "Hide"
                : `Show ${belumTahunIni.length - LIMIT} more...`}
            </button>
          )}
        </div>
      )}

      {/* Section: Sudah dikunjungi */}
      {sudahVisit.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-px flex-1" style={{ background: T.divider }} />
            <span style={{ color: GREEN, fontSize: 9, fontWeight: 800 }}>
              VISITED
            </span>
            <div className="h-px flex-1" style={{ background: T.divider }} />
          </div>
          {sudahVisit.map((v) => {
            const daysAgo = v.lastVisit
              ? Math.round(
                  (Date.now() - new Date(v.lastVisit).getTime()) / 86400000,
                )
              : 999
            const overdue = daysAgo >= v.freq
            return (
              <div
                key={v.project}
                className="rounded-xl px-3 py-2.5 flex items-center gap-2"
                style={{
                  background: T.card,
                  border: `1px solid ${overdue ? RED + "35" : T.cardBorder}`,
                }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 800,
                      fontSize: 11,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {v.project}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>
                    {v.cabang} · by {v.visitor}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p
                    style={{
                      color: overdue ? RED : GREEN,
                      fontWeight: 900,
                      fontSize: 11,
                    }}
                  >
                    {v.lastVisit ? hvFmtDate(v.lastVisit) : "-"}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>
                    {daysAgo}d ago
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 gap-2">
          <SearchRoundedIcon sx={{ fontSize: 36, color: T.textFaint }} />
          <p style={{ color: T.textFaint, fontSize: 12 }}>Project not found</p>
        </div>
      )}
    </>
  )
}

function HelicopterView({ T, card }: { T: any; card: object }) {
  const [hvTab, setHvTab] = useState<"today" | "visits" | "activities">("today")
  const [cabangFilter, setCabangFilter] = useState("All")
  const [selAktCabang, setSelAktCabang] = useState<string | null>(null)
  const [selLevelDrill, setSelLevelDrill] = useState<MgmtLevel | null>(null)

  const hadirMgmt = MGMT_TEAM.filter((m) => m.checkIn)
  const belumMgmt = MGMT_TEAM.filter((m) => !m.checkIn)
  const todayTotal = MGMT_TEAM.reduce((s, m) => s + m.todayVisits, 0)
  const todayTarget = MGMT_TEAM.reduce(
    (s, m) => s + MGMT_LEVEL_TARGET[m.level],
    0,
  )

  const tabs = [
    { key: "today" as const, label: "Today", Icon: WbSunnyRoundedIcon },
    { key: "visits" as const, label: "Visits", Icon: WorkRoundedIcon },
    {
      key: "activities" as const,
      label: "Activities",
      Icon: BarChartRoundedIcon,
    },
  ]

  const ACTIVITY_DATA = [
    { bulan: "May", kunjungan: 142, target: 160, cur: false },
    { bulan: "Jun", kunjungan: 156, target: 160, cur: false },
    { bulan: "Jul", kunjungan: 148, target: 160, cur: false },
    { bulan: "Aug", kunjungan: 70, target: 160, cur: true },
  ]

  return (
    <div className="px-4 pt-3 pb-8 flex flex-col gap-4">
      {/* Sub-tabs */}
      <div className="flex gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setHvTab(t.key)}
            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl transition-all active:scale-95"
            style={
              hvTab === t.key
                ? {
                    background: TEAL,
                    color: "white",
                    boxShadow: `0 2px 8px ${TEAL}40`,
                  }
                : {
                    background: T.inputBg,
                    color: T.textFaint,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            <t.Icon sx={{ fontSize: 12 }} />
            <span style={{ fontSize: 10, fontWeight: 800, fontFamily: FPOP }}>
              {t.label}
            </span>
          </button>
        ))}
      </div>

      {/* ── Hari Ini ── */}
      {hvTab === "today" && (
        <>
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                label: "Checked In",
                val: hadirMgmt.length,
                total: MGMT_TEAM.length,
                color: GREEN,
              },
              {
                label: "Today's Visits",
                val: todayTotal,
                total: todayTarget,
                color: ORANGE,
              },
              {
                label: "Not Checked In",
                val: belumMgmt.length,
                total: MGMT_TEAM.length,
                color: RED,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-3 flex flex-col items-center gap-1"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <span
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 20,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </span>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 700,
                    textAlign: "center",
                    lineHeight: 1.3,
                  }}
                >
                  {s.label}
                </span>
                <div
                  className="w-full rounded-full overflow-hidden"
                  style={{ height: 3, background: T.trackColor }}
                >
                  <div
                    style={{
                      width: `${Math.round((s.val / s.total) * 100)}%`,
                      height: "100%",
                      background: s.color,
                      borderRadius: 9999,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {belumMgmt.length > 0 && (
            <div
              className="rounded-2xl px-4 py-3 flex items-start gap-2"
              style={{ background: `${RED}12`, border: `1px solid ${RED}30` }}
            >
              <WarningAmberRoundedIcon
                sx={{ fontSize: 18, color: RED, flexShrink: 0, marginTop: 1 }}
              />
              <div>
                <p
                  style={{
                    color: RED,
                    fontWeight: 900,
                    fontSize: 12,
                    fontFamily: FPOP,
                  }}
                >
                  {belumMgmt.length} Managers Not Checked In
                </p>
                <p
                  style={{
                    color: RED,
                    fontSize: 10,
                    opacity: 0.8,
                    marginTop: 2,
                  }}
                >
                  {belumMgmt.map((m) => m.nama).join(", ")}
                </p>
              </div>
            </div>
          )}

          {/* Per-level summary — tap to drill */}
          {selLevelDrill ? (
            /* ── Level drill-down: worst first ── */
            <div className="flex flex-col gap-3">
              {/* Back header */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelLevelDrill(null)}
                  className="flex items-center gap-0.5 px-2.5 py-1.5 rounded-xl active:opacity-70"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <ChevronRightRoundedIcon
                    sx={{
                      fontSize: 13,
                      color: T.textFaint,
                      transform: "rotate(180deg)",
                    }}
                  />
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    Back
                  </span>
                </button>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-[9px]"
                    style={{
                      background: `${MGMT_LEVEL_COLOR[selLevelDrill]}18`,
                      color: MGMT_LEVEL_COLOR[selLevelDrill],
                      fontFamily: FPOP,
                    }}
                  >
                    {MGMT_LEVEL_SHORT[selLevelDrill]}
                  </div>
                  <span
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 13,
                      fontFamily: FPOP,
                    }}
                  >
                    {selLevelDrill}
                  </span>
                </div>
              </div>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                THIS MONTH'S ACHIEVEMENT — WORST FIRST
              </p>
              {MGMT_TEAM.filter(
                (m) => m.level === selLevelDrill && m.monthTarget > 0,
              )
                .map((m) => ({
                  ...m,
                  expected: Math.max(
                    1,
                    Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                  ),
                  pacePct: Math.round(
                    (m.monthVisits /
                      Math.max(
                        1,
                        Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                      )) *
                      100,
                  ),
                }))
                .sort((a, b) => a.pacePct - b.pacePct)
                .map((m, i) => {
                  const col = MGMT_LEVEL_COLOR[m.level]
                  const pctColor =
                    m.pacePct >= 100 ? GREEN : m.pacePct >= 70 ? ORANGE : RED
                  const rank = i + 1
                  return (
                    <div
                      key={m.id}
                      className="rounded-2xl overflow-hidden"
                      style={{
                        background: T.card,
                        border: `1px solid ${
                          m.pacePct < 100 ? RED + "30" : GREEN + "30"
                        }`,
                      }}
                    >
                      <div className="px-4 py-3 flex items-center gap-3">
                        {/* Rank badge */}
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-[10px]"
                          style={{
                            background: rank <= 3 ? `${RED}18` : `${T.inputBg}`,
                            color: rank <= 3 ? RED : T.textFaint,
                            fontFamily: FPOP,
                          }}
                        >
                          {rank}
                        </div>
                        {/* Profile photo */}
                        <div
                          className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0"
                          style={{ border: `2px solid ${col}40` }}
                        >
                          <img
                            src={`https://i.pravatar.cc/80?u=${m.id}`}
                            alt={m.nama}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              const t = e.currentTarget
                              t.style.display = "none"
                              ;(t.parentElement as HTMLElement).style.background = `${col}20`
                              ;(t.parentElement as HTMLElement).style.display =
                                "flex"
                              ;(t.parentElement as HTMLElement).style.alignItems =
                                "center"
                              ;(t.parentElement as HTMLElement).style.justifyContent =
                                "center"
                              ;(t.parentElement as HTMLElement).innerHTML = `<span style="color:${col};font-weight:900;font-size:10px">${m.initials}</span>`
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 900,
                              fontSize: 12,
                              fontFamily: FPOP,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {m.nama}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              {m.monthVisits}/{m.expected} visits to date{" "}
                              {TODAY_DAY}
                            </span>
                            <span
                              style={{
                                color: "white",
                                fontWeight: 800,
                                fontSize: 7,
                                background: CABANG_COLOR[m.cabang] ?? ORANGE,
                                paddingLeft: 5,
                                paddingRight: 5,
                                paddingTop: 1,
                                paddingBottom: 1,
                                borderRadius: 4,
                              }}
                            >
                              {m.cabang
                                .replace("Cabang ", "")
                                .replace("Jawa ", "J.")}
                            </span>
                          </div>
                        </div>
                        {/* Pct badge */}
                        <div
                          className="flex-shrink-0 px-2.5 py-1 rounded-xl"
                          style={{
                            background: `${pctColor}18`,
                            border: `1px solid ${pctColor}30`,
                          }}
                        >
                          <span
                            style={{
                              color: pctColor,
                              fontWeight: 900,
                              fontSize: 14,
                              fontFamily: FPOP,
                            }}
                          >
                            {m.pacePct}%
                          </span>
                        </div>
                      </div>
                      {/* Progress bar */}
                      <div
                        className="mx-4 mb-3 rounded-full overflow-hidden"
                        style={{ height: 3, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${Math.min(100, m.pacePct)}%`,
                            height: "100%",
                            borderRadius: 9999,
                            background: pctColor,
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
            </div>
          ) : (
            ([
              "Field Manager",
              "Operation Manager",
              "General Manager",
              "Vice President",
            ] as MgmtLevel[]).map((lvl) => {
              const members = MGMT_TEAM.filter((m) => m.level === lvl)
              if (members.length === 0) return null
              const withTarget = members.filter((m) => m.monthTarget > 0)
              const hadir = members.filter((m) => m.checkIn).length
              const visits = members.reduce((s, m) => s + m.todayVisits, 0)
              const target = members.length * MGMT_LEVEL_TARGET[lvl]
              // Average monthly achievement % — same metric shown in drill-down
              const avgPacePct =
                withTarget.length > 0
                  ? Math.round(
                      withTarget.reduce((s, m) => {
                        const exp = Math.max(
                          1,
                          Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                        )
                        return s + Math.round((m.monthVisits / exp) * 100)
                      }, 0) / withTarget.length,
                    )
                  : 0
              const pctCol =
                avgPacePct >= 100 ? GREEN : avgPacePct >= 70 ? ORANGE : RED
              const col = MGMT_LEVEL_COLOR[lvl]
              return (
                <button
                  key={lvl}
                  onClick={() => setSelLevelDrill(lvl)}
                  className="w-full rounded-xl px-3 py-2.5 flex items-center gap-3 active:scale-[0.98] transition-all"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-[10px]"
                    style={{
                      background: `${col}18`,
                      color: col,
                      fontFamily: FPOP,
                    }}
                  >
                    {MGMT_LEVEL_SHORT[lvl]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
                      {lvl}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      {hadir}/{members.length} present · {visits}/{target}{" "}
                      visits
                    </p>
                  </div>
                  {/* Avg monthly achievement % — consistent with drill-down */}
                  <span
                    style={{
                      color: pctCol,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                      flexShrink: 0,
                    }}
                  >
                    {withTarget.length > 0 ? `${avgPacePct}%` : "–"}
                  </span>
                  <div
                    className="rounded-full overflow-hidden flex-shrink-0"
                    style={{ width: 36, height: 5, background: T.trackColor }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, avgPacePct)}%`,
                        height: "100%",
                        background: pctCol,
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 16, color: T.textFaint, flexShrink: 0 }}
                  />
                </button>
              )
            })
          )}
        </>
      )}

      {/* ── Kunjungan ── */}
      {hvTab === "visits" && (
        <HvKunjungan
          T={T}
          cabangFilter={cabangFilter}
          setCabangFilter={setCabangFilter}
        />
      )}

      {/* ── Aktivitas ── */}
      {hvTab === "activities" && (
        <div className="flex flex-col gap-3">
          {/* ── Cabang drill-down ── */}
          {selAktCabang ? (
            <>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelAktCabang(null)}
                  className="flex items-center gap-0.5 px-2.5 py-1.5 rounded-xl active:opacity-70"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <ChevronRightRoundedIcon
                    sx={{
                      fontSize: 13,
                      color: T.textFaint,
                      transform: "rotate(180deg)",
                    }}
                  />
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    Back
                  </span>
                </button>
                <span
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                  }}
                >
                  {selAktCabang}
                </span>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-2">
                <div
                  className="rounded-xl px-3 py-2 text-center"
                  style={{
                    background: `${TEAL}12`,
                    border: `1px solid ${TEAL}25`,
                  }}
                >
                  <p style={{ color: TEAL, fontSize: 9, fontWeight: 800 }}>
                    THIS MONTH (to date {TODAY_DAY})
                  </p>
                </div>
                <div
                  className="rounded-xl px-3 py-2 text-center"
                  style={{
                    background: `${PURPLE}12`,
                    border: `1px solid ${PURPLE}25`,
                  }}
                >
                  <p style={{ color: PURPLE, fontSize: 9, fontWeight: 800 }}>
                    LAST MONTH (Jul)
                  </p>
                </div>
              </div>

              {MGMT_TEAM.filter(
                (m) => m.cabang === selAktCabang && m.monthTarget > 0,
              )
                .sort(
                  (a, b) =>
                    calcPacePct(a, TODAY_MONTH) - calcPacePct(b, TODAY_MONTH),
                )
                .map((m) => {
                  const col = MGMT_LEVEL_COLOR[m.level]
                  const expected = Math.max(
                    1,
                    Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                  )
                  const pctNow = Math.round((m.monthVisits / expected) * 100)
                  const pctPrev =
                    m.prevMonthTarget > 0
                      ? Math.min(
                          100,
                          Math.round(
                            (m.prevMonthVisits / m.prevMonthTarget) * 100,
                          ),
                        )
                      : 0
                  const colNow =
                    pctNow >= 100 ? GREEN : pctNow >= 70 ? ORANGE : RED
                  const colPrev =
                    pctPrev >= 100 ? GREEN : pctPrev >= 70 ? ORANGE : RED
                  return (
                    <div
                      key={m.id}
                      className="rounded-2xl p-3.5"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                          style={{
                            background: `${col}20`,
                            color: col,
                            fontFamily: FPOP,
                          }}
                        >
                          {m.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 800,
                              fontSize: 12,
                              lineHeight: 1.2,
                            }}
                          >
                            {m.nama}
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 9 }}>
                            {m.level}
                          </p>
                        </div>
                        {!m.checkIn && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[9px] font-black"
                            style={{ background: `${RED}15`, color: RED }}
                          >
                            Not Checked In
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div
                          className="rounded-xl p-2.5"
                          style={{
                            background: `${TEAL}08`,
                            border: `1px solid ${TEAL}20`,
                          }}
                        >
                          <div className="flex items-baseline justify-between mb-1.5">
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              {m.monthVisits}/{expected}
                            </span>
                            <span
                              style={{
                                color: colNow,
                                fontWeight: 900,
                                fontSize: 14,
                                fontFamily: FPOP,
                              }}
                            >
                              {pctNow}%
                            </span>
                          </div>
                          <div
                            className="rounded-full overflow-hidden"
                            style={{ height: 4, background: T.trackColor }}
                          >
                            <div
                              style={{
                                width: `${Math.min(pctNow, 100)}%`,
                                height: "100%",
                                borderRadius: 9999,
                                background: colNow,
                              }}
                            />
                          </div>
                        </div>
                        <div
                          className="rounded-xl p-2.5"
                          style={{
                            background: `${PURPLE}08`,
                            border: `1px solid ${PURPLE}20`,
                          }}
                        >
                          <div className="flex items-baseline justify-between mb-1.5">
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              {m.prevMonthVisits}/{m.prevMonthTarget}
                            </span>
                            <span
                              style={{
                                color: colPrev,
                                fontWeight: 900,
                                fontSize: 14,
                                fontFamily: FPOP,
                              }}
                            >
                              {pctPrev}%
                            </span>
                          </div>
                          <div
                            className="rounded-full overflow-hidden"
                            style={{ height: 4, background: T.trackColor }}
                          >
                            <div
                              style={{
                                width: `${pctPrev}%`,
                                height: "100%",
                                borderRadius: 9999,
                                background: colPrev,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </>
          ) : (
            <>
              {/* Monthly bar chart */}
              <div
                className="rounded-2xl p-4"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                    marginBottom: 12,
                  }}
                >
                  Monthly Visit Achievement
                </p>
                {ACTIVITY_DATA.map((d) => {
                  const denom = d.cur
                    ? Math.max(
                        1,
                        Math.ceil((d.target * TODAY_MAINDAY) / MAINDAYS),
                      )
                    : d.target
                  const pct = Math.round((d.kunjungan / denom) * 100)
                  const col = pct >= 100 ? GREEN : pct >= 70 ? ORANGE : RED
                  return (
                    <div key={d.bulan} className="mb-3 last:mb-0">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          style={{
                            color: T.textSub,
                            fontSize: 10,
                            fontWeight: 700,
                            width: 28,
                          }}
                        >
                          {d.bulan}
                        </span>
                        <span
                          style={{
                            color: col,
                            fontWeight: 900,
                            fontSize: 10,
                            fontFamily: FPOP,
                          }}
                        >
                          {d.kunjungan}/{d.cur ? `${denom} exp` : d.target}
                        </span>
                        <span
                          style={{
                            color: col,
                            fontWeight: 800,
                            fontSize: 10,
                            width: 40,
                            textAlign: "right",
                          }}
                        >
                          {pct >= 100 ? "✓ " : ""}
                          {pct}%
                        </span>
                      </div>
                      <div
                        className="rounded-full overflow-hidden"
                        style={{ height: 8, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${Math.min(pct, 100)}%`,
                            height: "100%",
                            borderRadius: 9999,
                            background: `linear-gradient(90deg,${col}CC,${col})`,
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <p style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}>
                Tap branch to see manager details →
              </p>

              {/* Per-cabang rows — tappable */}
              {[
                "Jakarta",
                "Jawa Barat",
                "Jawa Timur",
                "Jawa Tengah",
                "Sumatera",
                "Bali",
              ].map((c) => {
                const members = MGMT_TEAM.filter(
                  (m) => m.cabang === c && m.monthTarget > 0,
                )
                if (members.length === 0) return null
                const expTotal = members.reduce(
                  (s, m) =>
                    s +
                    Math.max(
                      1,
                      Math.ceil((m.monthTarget * TODAY_MAINDAY) / MAINDAYS),
                    ),
                  0,
                )
                const visTotal = members.reduce((s, m) => s + m.monthVisits, 0)
                const pct = Math.round((visTotal / expTotal) * 100)
                const col = pct >= 100 ? GREEN : pct >= 70 ? ORANGE : RED
                return (
                  <button
                    key={c}
                    onClick={() => setSelAktCabang(c)}
                    className="w-full text-left rounded-xl px-3 py-2.5 flex items-center gap-2 transition-all active:scale-[0.98]"
                    style={{
                      background: T.card,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p
                        style={{ color: T.text, fontWeight: 800, fontSize: 11 }}
                      >
                        {c}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        {members.length} active managers
                      </p>
                    </div>
                    <div
                      className="rounded-full overflow-hidden mx-2"
                      style={{
                        width: 56,
                        height: 5,
                        background: T.trackColor,
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(pct, 100)}%`,
                          height: "100%",
                          background: col,
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        color: col,
                        fontWeight: 900,
                        fontSize: 11,
                        width: 40,
                        textAlign: "right",
                        flexShrink: 0,
                      }}
                    >
                      {pct >= 100 ? "✓" : ""}
                      {pct}%
                    </span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </button>
                )
              })}
            </>
          )}
        </div>
      )}
    </div>
  )
}
