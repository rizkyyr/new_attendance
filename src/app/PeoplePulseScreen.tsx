import { useState, useMemo } from "react"
import {
  AppTheme,
  ORANGE,
  GREEN,
  BLUE,
  RED,
  PURPLE,
  TEAL,
  FPOP,
  useTheme,
} from "./theme"
import { BatikBand } from "./shared"
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded"
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded"
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded"
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded"
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded"
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded"
import GroupAddRoundedIcon from "@mui/icons-material/GroupAddRounded"

// ── Types ─────────────────────────────────────────────────────────────────────
export type Jabatan = "Cleaner" | "Gondola" | "Team Leader" | "SPV" | "Chief SPV" | "Operator" | "CS Senior Cleaner"
export type MPStatus = "aktif" | "newcomer" | "resign"
export interface MPData {
  nuc: string
  nama: string
  jabatan: Jabatan
  project: string
  cabang: string
  status: MPStatus
  joinDate: string
  resignDate?: string
  shift?: "pagi" | "siang" | "malam"
  absenStatus?: "hadir" | "terlambat" | "belum"
  checkInTime?: string
  checkOutTime?: string
}

// ── Synthetic career history ──────────────────────────────────────────────────
interface CareerEvent {
  date: string
  type: "join" | "promosi" | "mutasi"
  fromJab?: Jabatan
  toJab?: Jabatan
  fromProject?: string
  toProject?: string
  note?: string
}

const JAB_ORDER: Jabatan[] = [
  "Cleaner",
  "CS Senior Cleaner",
  "Gondola",
  "Team Leader",
  "SPV",
  "Chief SPV",
  "Operator",
]

function genCareerHistory(m: MPData): CareerEvent[] {
  const events: CareerEvent[] = []
  const joinY = parseInt(m.joinDate.slice(0, 4))
  const joinM = parseInt(m.joinDate.slice(5, 7))
  events.push({
    date: m.joinDate,
    type: "join",
    toJab: "Cleaner",
    toProject: m.project,
  })
  const seed = m.nuc.charCodeAt(m.nuc.length - 1) + m.nuc.charCodeAt(0)
  const hasPromosi = seed % 3 !== 0
  const hasMutasi = seed % 4 === 0
  if (hasPromosi && joinY <= 2024) {
    const promoAfter = 12 + (seed % 24)
    const promoDate = new Date(joinY, joinM - 1 + promoAfter, 15)
    if (promoDate < new Date("2026-08-01")) {
      const fromIdx = JAB_ORDER.indexOf("Cleaner")
      const toJab =
        fromIdx + 1 < JAB_ORDER.length ? JAB_ORDER[fromIdx + 1] : m.jabatan
      events.push({
        date: promoDate.toISOString().slice(0, 10),
        type: "promosi",
        fromJab: "Cleaner",
        toJab,
        note: "Penilaian kinerja triwulan",
      })
      if (m.jabatan !== toJab && joinY <= 2022 && seed % 2 === 0) {
        const promoDate2 = new Date(promoDate.getTime())
        promoDate2.setMonth(promoDate2.getMonth() + 18 + (seed % 12))
        if (promoDate2 < new Date("2026-08-01")) {
          events.push({
            date: promoDate2.toISOString().slice(0, 10),
            type: "promosi",
            fromJab: toJab,
            toJab: m.jabatan,
            note: "Promosi kinerja tahunan",
          })
        }
      }
    }
  }
  if (hasMutasi && joinY <= 2025) {
    const mutAfter = 6 + (seed % 18)
    const mutDate = new Date(joinY, joinM - 1 + mutAfter, 10)
    if (mutDate < new Date("2026-08-01")) {
      const projs: Record<string, string[]> = {
        Jakarta: [
          "Jakarta Premium Outlets",
          "RS Siloam Semanggi",
          "Gedung Menara BCA",
          "Grand Indonesia",
        ],
        "Jawa Barat": [
          "Mall Summarecon Bekasi",
          "Trans Studio Bandung",
          "BTC Bandung",
          "RS Hermina Bekasi",
        ],
        "Jawa Tengah": [
          "Ciputra Mall Semarang",
          "DP Mall Semarang",
          "Java Mall",
          "Simpang Lima Plaza",
        ],
        "Jawa Timur": [
          "Tunjungan Plaza",
          "Galaxy Mall Surabaya",
          "Pakuwon Mall",
          "Royal Plaza",
        ],
        Sumatera: [
          "Sun Plaza Medan",
          "Transmart Medan",
          "Focal Point Mall",
          "Centre Point Mall",
        ],
        Bali: [
          "Hotel Apurva Kempinski",
          "Discovery Mall",
          "Bali Collection",
          "Lippo Mall Kuta",
        ],
      }
      const cabProjs = projs[m.cabang] || ["Project A", "Project B"]
      const fromProject = cabProjs[seed % cabProjs.length]
      const toProject =
        m.project !== fromProject
          ? m.project
          : cabProjs[(seed + 1) % cabProjs.length]
      if (fromProject !== toProject) {
        events.push({
          date: mutDate.toISOString().slice(0, 10),
          type: "mutasi",
          fromProject,
          toProject,
          note: "Kebutuhan operasional cabang",
        })
      }
    }
  }
  return events.sort((a, b) => a.date.localeCompare(b.date))
}

function genPromosiHistory(
  m: MPData,
  seed: number,
): { date: string; fromJab: Jabatan; toJab: Jabatan; note: string } | null {
  const joinY = parseInt(m.joinDate.slice(0, 4))
  const joinM = parseInt(m.joinDate.slice(5, 7))
  if (joinY > 2024) return null
  const promoAfter = 12 + (seed % 24)
  const promoDate = new Date(joinY, joinM - 1 + promoAfter, 15)
  if (promoDate >= new Date("2026-08-01")) return null
  const fromJab: Jabatan = "Cleaner"
  const toJab = JAB_ORDER[1] as Jabatan
  return {
    date: promoDate.toISOString().slice(0, 10),
    fromJab,
    toJab,
    note: "Penilaian kinerja triwulan",
  }
}

// ── Colors ────────────────────────────────────────────────────────────────────
const JAB_CFG: Record<Jabatan, { short: string; color: string; bg: string }> = {
  Cleaner: { short: "C", color: "#FFFFFF", bg: ORANGE },
  Gondola: { short: "G", color: "#FFFFFF", bg: BLUE },
  "Team Leader": { short: "TL", color: "#FFFFFF", bg: PURPLE },
  SPV: { short: "S", color: "#FFFFFF", bg: TEAL },
  "Chief SPV": { short: "CS", color: "#FFFFFF", bg: RED },
  Operator: { short: "O", color: "#FFFFFF", bg: GREEN },
  "CS Senior Cleaner": { short: "CSS", color: "#FFFFFF", bg: "#F59E0B" },
}
const PHOTO_POOL = [
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=80&auto=format&fit=crop&crop=face",
]
function photoFromNuc(nuc: string) {
  const n = parseInt(nuc.replace(/\D+/g, "")) || 0
  return PHOTO_POOL[n % PHOTO_POOL.length]
}

const CABANG_COLOR: Record<string, string> = {
  Jakarta: "#F97316",
  "Jawa Barat": "#3B82F6",
  "Jawa Tengah": "#14B8A6",
  "Jawa Timur": "#8B5CF6",
  Sumatera: "#22C55E",
  Bali: "#EF4444",
}
const HC_CABANG = [
  "Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Sumatera",
  "Bali",
]

// ── Avatar ────────────────────────────────────────────────────────────────────
function MPAvatar({
  jabatan,
  nuc,
  size = 40,
}: {
  jabatan: Jabatan
  nuc: string
  size?: number
}) {
  const cfg = JAB_CFG[jabatan]
  const photo = photoFromNuc(nuc)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        overflow: "hidden",
        border: `2px solid ${cfg.bg}40`,
        flexShrink: 0,
      }}
    >
      <img
        src={photo}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        onError={(e) => {
          ;(e.target as HTMLImageElement).style.display = "none"
          ;(e.target as HTMLImageElement).parentElement!.style.background =
            cfg.bg
          ;(e.target as HTMLImageElement).parentElement!.innerHTML =
            `<span style="color:white;font-size:${size * 0.36}px;font-weight:900;display:flex;align-items:center;justify-content:center;height:100%">${cfg.short}</span>`
        }}
      />
    </div>
  )
}

// ── JabTag ────────────────────────────────────────────────────────────────────
function JabTag({ jabatan }: { jabatan: Jabatan }) {
  const cfg = JAB_CFG[jabatan]
  return (
    <span
      style={{
        background: `${cfg.bg}22`,
        color: cfg.bg,
        fontSize: 8,
        fontWeight: 900,
        padding: "1px 5px",
        borderRadius: 4,
      }}
    >
      {jabatan}
    </span>
  )
}

// ── MPRow ─────────────────────────────────────────────────────────────────────
function MPRow({
  m,
  onTap,
  T,
  accentColor,
}: {
  m: MPData
  onTap: () => void
  T: AppTheme
  accentColor?: string
}) {
  return (
    <button
      onClick={onTap}
      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left active:opacity-70 transition-all"
      style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
    >
      <MPAvatar jabatan={m.jabatan} nuc={m.nuc} size={38} />
      <div className="flex-1 min-w-0">
        <p
          style={{
            color: T.text,
            fontWeight: 800,
            fontSize: 12,
            fontFamily: FPOP,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {m.nama}
        </p>
        <div className="flex items-center gap-1 mt-0.5 flex-wrap">
          <JabTag jabatan={m.jabatan} />
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: 120,
            }}
          >
            {m.project}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
        <span style={{ color: T.textFaint, fontSize: 8 }}>
          {m.cabang.replace("Jawa ", "J.")}
        </span>
        {accentColor && (
          <span
            style={{
              color: accentColor,
              fontSize: 8,
              fontWeight: 800,
              background: `${accentColor}15`,
              padding: "1px 5px",
              borderRadius: 4,
            }}
          >
            {m.joinDate?.slice(0, 7)}
          </span>
        )}
        <ChevronRightRoundedIcon sx={{ fontSize: 12, color: T.textFaint }} />
      </div>
    </button>
  )
}

// ── Deterministic helpers ─────────────────────────────────────────────────────
function nucHash(nuc: string) {
  return nuc.split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) & 0xffff, 0)
}

const EC_NAMES = [
  "Siti Rahma",
  "Dewi Lestari",
  "Budi Santoso",
  "Ahmad Fauzi",
  "Rina Wati",
  "Hendra Gunawan",
  "Nur Aini",
  "Wahyu Pratama",
  "Sri Mulyani",
  "Dian Permata",
  "Agus Salim",
  "Yuli Astuti",
  "Rudi Hartono",
  "Nisa Amelia",
  "Bambang Susilo",
  "Eka Putri",
  "Fajar Ramadhan",
  "Lina Susanti",
  "Dodi Setiawan",
  "Ani Rahayu",
]
const EC_REL = ["Spouse", "Parent", "Sibling", "Relative"]

function genEmergencyContact(nuc: string) {
  const h = nucHash(nuc)
  const name = EC_NAMES[h % EC_NAMES.length]
  const rel = EC_REL[(h >> 4) % EC_REL.length]
  // Generate a realistic Indonesian mobile number: 08xx-xxxx-xxxx
  const prefix = [
    "811",
    "812",
    "813",
    "821",
    "822",
    "823",
    "851",
    "852",
    "853",
    "878",
    "881",
    "882",
  ][h % 12]
  const mid = String(10000000 + ((h * 7919 + 1234) % 90000000)).slice(0, 4)
  const end = String(10000000 + ((h * 3571 + 5678) % 90000000)).slice(0, 4)
  const phone = `0${prefix}-${mid}-${end}`
  // WhatsApp link: replace leading 0 with 62
  const waNum = `62${prefix}${mid}${end}`
  return { name, rel, phone, waNum }
}
function genMPAttendance(m: MPData) {
  const h = nucHash(m.nuc)
  // Year stats (Jan–Sep 2026, 197 working days)
  const totalWorkDays = 197
  const absentDays = (h % 8) + (m.status === "newcomer" ? 5 : 0) // 0-7 absent
  const leaveDays = (h >> 2) % 6 // 0-5 leave
  const sickDays = (h >> 4) % 4 // 0-3 sick
  const lateTimes = (h >> 3) % 10 // 0-9 late
  const lateMinutes = lateTimes === 0 ? 0 : lateTimes * (7 + ((h >> 11) % 22)) // avg 7-28 min per incident
  const doneDays = Math.max(
    totalWorkDays - absentDays - leaveDays - sickDays,
    160,
  )
  const holidayDays = 13 // same for all (national)
  // Month stats (Sep 2026, 20 working days)
  const mDone = Math.max(20 - ((h >> 5) % 4), 15)
  const mLate = (h >> 6) % 3
  const mLeave = (h >> 7) % 2
  const mSick = (h >> 8) % 2
  const mAbsent = Math.max(20 - mDone - mLeave - mSick, 0)
  const mLateMinutes = mLate === 0 ? 0 : mLate * (5 + ((h >> 13) % 15))
  const permitDays = (h >> 9) % 5
  const mPermit = (h >> 10) % 2
  const mHoliday = 1
  return {
    year: {
      workDays: totalWorkDays,
      done: doneDays,
      late: lateTimes,
      lateMinutes,
      leave: leaveDays,
      sick: sickDays,
      absent: absentDays,
      permit: permitDays,
      holiday: holidayDays,
    },
    month: {
      workDays: 20,
      done: mDone,
      late: mLate,
      lateMinutes: mLateMinutes,
      leave: mLeave,
      sick: mSick,
      absent: mAbsent,
      permit: mPermit,
      holiday: mHoliday,
    },
  }
}

// ── Rating data generator ─────────────────────────────────────────────────────
const RATER_NAMES = [
  "Budi Santoso",
  "Rina Wati",
  "Hendra Gunawan",
  "Ahmad Fauzi",
  "Wahyu Pratama",
  "Nur Aini",
  "Dian Permata",
  "Agus Salim",
  "Rudi Hartono",
  "Siti Rahma",
  "Fajar Ramadhan",
  "Eka Putri",
  "Lina Susanti",
  "Sri Mulyani",
  "Bambang Susilo",
]
const RATER_TYPES = ["SPV", "Client", "FM", "OM"]
const RATING_COMMENTS = [
  "Work completed on time and to standard. Keep up the good work.",
  "Cleaning was thorough. All areas were spotless after the shift.",
  "Good attitude and professional conduct. Highly reliable.",
  "Some areas near the entrance were missed. Please pay more attention to detail.",
  "Exceptional performance! All areas were completed ahead of schedule.",
  "Consistent and reliable worker. Recommend for promotion consideration.",
  "Work was satisfactory. Minor issue with restocking supplies.",
  "Outstanding cleanliness maintained throughout the facility.",
  "Adequate performance. Communication with team could be improved.",
  "Very satisfied with the service quality. Please maintain this standard.",
  "Great effort. Chemical usage was correct and safety protocols followed.",
  "Routine maintenance completed as per schedule.",
]

interface RatingEntry {
  stars: number
  rater: string
  raterType: string
  comment: string
  date: string
}

const DATES = [
  "Today, 14:02",
  "Today, 09:30",
  "Yesterday, 16:45",
  "Yesterday, 11:20",
  "25 Sep, 14:00",
  "23 Sep, 10:30",
  "20 Sep, 16:00",
  "15 Sep, 09:15",
  "10 Sep, 14:30",
  "05 Sep, 11:00",
  "28 Aug, 15:20",
  "20 Aug, 09:45",
  "10 Aug, 14:00",
  "01 Aug, 10:30",
]

function genRatings(
  nuc: string,
): { avg: number; total: number; entries: RatingEntry[] } {
  const h = nucHash(nuc)
  const total = 6 + (h % 9) // 6–14 ratings
  const entries: RatingEntry[] = []
  for (let i = 0; i < total; i++) {
    const seed = (h * (i + 7) * 31 + i * 1337) & 0xffff
    // Bias toward 3–5 stars (realistic distribution)
    const roll = seed % 10
    const stars = roll < 2 ? 3 : roll < 5 ? 4 : 5
    entries.push({
      stars,
      rater: RATER_NAMES[seed % RATER_NAMES.length],
      raterType: RATER_TYPES[(seed >> 3) % RATER_TYPES.length],
      comment: RATING_COMMENTS[(seed >> 2) % RATING_COMMENTS.length],
      date: DATES[i % DATES.length],
    })
  }
  const sum = entries.reduce((s, e) => s + e.stars, 0)
  const avg = Math.round((sum / total) * 10) / 10
  return { avg, total, entries }
}

// ── Star row renderer ─────────────────────────────────────────────────────────
function StarRow({ stars, size = 12 }: { stars: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24">
          <path
            fill={i <= stars ? "#EAB308" : "#E5E7EB"}
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          />
        </svg>
      ))}
    </div>
  )
}

// ── Rating history modal (bottom sheet) ───────────────────────────────────────
function RatingModal({
  nuc,
  name,
  onClose,
  T,
}: {
  nuc: string
  name: string
  onClose: () => void
  T: AppTheme
}) {
  const { avg, total, entries } = useMemo(() => genRatings(nuc), [nuc])
  // Star distribution
  const dist = [5, 4, 3, 2, 1].map((s) => ({
    s,
    count: entries.filter((e) => e.stars === s).length,
  }))
  const maxCount = Math.max(...dist.map((d) => d.count), 1)

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(3px)" }}
      onClick={onClose}
    >
      <div
        className="rounded-t-3xl overflow-hidden flex flex-col"
        style={{ background: T.card, maxHeight: "82%" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 9999,
              background: T.divider,
            }}
          />
        </div>

        {/* Header */}
        <div
          className="flex items-center justify-between px-5 pt-1 pb-3 flex-shrink-0"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
              }}
            >
              Carefast Stars
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>{name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
          </button>
        </div>

        {/* Summary */}
        <div
          className="flex items-center gap-4 px-5 py-4 flex-shrink-0"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          {/* Big score */}
          <div className="text-center">
            <p
              style={{
                color: "#EAB308",
                fontWeight: 900,
                fontSize: 40,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {avg.toFixed(1)}
            </p>
            <StarRow stars={Math.round(avg)} size={14} />
            <p style={{ color: T.textFaint, fontSize: 9, marginTop: 4 }}>
              {total} ratings
            </p>
          </div>
          {/* Distribution bars */}
          <div className="flex-1 flex flex-col gap-1">
            {dist.map(({ s, count }) => (
              <div key={s} className="flex items-center gap-2">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    width: 8,
                  }}
                >
                  {s}
                </span>
                <svg
                  width={9}
                  height={9}
                  viewBox="0 0 24 24"
                  style={{ flexShrink: 0 }}
                >
                  <path
                    fill="#EAB308"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
                <div
                  className="flex-1 rounded-full overflow-hidden"
                  style={{ height: 6, background: `${T.inputBg}` }}
                >
                  <div
                    style={{
                      width: `${(count / maxCount) * 100}%`,
                      height: "100%",
                      background: s >= 4 ? "#EAB308" : s === 3 ? ORANGE : RED,
                      borderRadius: 9999,
                      transition: "width 0.4s",
                    }}
                  />
                </div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    width: 14,
                    textAlign: "right",
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rating entries */}
        <div
          className="flex-1 overflow-y-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {entries.map((e, i) => (
            <div
              key={i}
              className="px-5 py-3.5"
              style={{
                borderBottom:
                  i < entries.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${ORANGE}18` }}
                  >
                    <span
                      style={{ fontSize: 9, fontWeight: 900, color: ORANGE }}
                    >
                      {e.rater
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                      {e.rater}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          background: T.inputBg,
                          borderRadius: 6,
                          padding: "1px 6px",
                        }}
                      >
                        {e.raterType}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {e.date}
                      </span>
                    </div>
                  </div>
                </div>
                <StarRow stars={e.stars} size={11} />
              </div>
              {e.comment && (
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    lineHeight: 1.5,
                    paddingLeft: 36,
                  }}
                >
                  {e.comment}
                </p>
              )}
            </div>
          ))}
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  )
}

// ── Mini arc for attendance tab ───────────────────────────────────────────────
function MiniArc({
  done,
  total,
  color,
  size = 72,
}: {
  done: number
  total: number
  color: string
  size?: number
}) {
  const r = (size - 8) / 2,
    cx = size / 2,
    cy = size / 2
  const circ = 2 * Math.PI * r,
    dash = Math.min(done / total, 1) * circ
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={`${color}22`}
        strokeWidth={7}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={7}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
      />
    </svg>
  )
}

// ── MPDetail ──────────────────────────────────────────────────────────────────
const DOCS = [
  { key: "ktp", label: "ID Card (KTP)", icon: "🪪", seed: "ktp" },
  { key: "kk", label: "Family Card", icon: "👨‍👩‍👧", seed: "family" },
]

function DocPopup({
  doc,
  nuc,
  onClose,
  T,
}: {
  doc: typeof DOCS[0]
  nuc: string
  onClose: () => void
  T: AppTheme
}) {
  const seed = `${doc.seed}-${nuc}`
  const imgUrl = `https://picsum.photos/seed/${seed}/480/300`
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-t-3xl overflow-hidden"
        style={{ background: T.card }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 9999,
              background: T.divider,
            }}
          />
        </div>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 18 }}>{doc.icon}</span>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
              }}
            >
              {doc.label}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 17, color: T.textFaint }} />
          </button>
        </div>
        {/* Image area */}
        <div
          className="mx-4 mb-4 rounded-2xl overflow-hidden"
          style={{ border: `1px solid ${T.cardBorder}`, minHeight: 190 }}
        >
          <img
            src={imgUrl}
            alt={doc.label}
            style={{ width: "100%", objectFit: "cover", display: "block" }}
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.display = "none"
            }}
          />
        </div>
        {/* Meta */}
        <div
          className="mx-4 mb-6 rounded-xl px-3 py-2.5 flex items-center gap-2"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: GREEN }}
          />
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            Uploaded · 20 Jul 2026 · Verified
          </p>
        </div>
      </div>
    </div>
  )
}

export function MPDetail({
  m,
  onBack,
  T,
  allMP,
}: {
  m: MPData
  onBack: () => void
  T: AppTheme
  allMP: MPData[]
}) {
  const [tab, setTab] = useState<"info" | "history" | "attendance">("info")
  const [viewDoc, setViewDoc] = useState<typeof DOCS[0] | null>(null)
  const [ratingOpen, setRatingOpen] = useState(false)
  const [latePopup, setLatePopup] = useState(false)
  const [projAttendOpen, setProjAttendOpen] = useState(false)
  const [projFilter, setProjFilter] =
    useState<"semua" | "hadir" | "terlambat" | "belum">("semua")
  const history = useMemo(() => genCareerHistory(m), [m.nuc])
  const attend = useMemo(() => genMPAttendance(m), [m.nuc])
  const ec = useMemo(() => genEmergencyContact(m.nuc), [m.nuc])
  const rating = useMemo(() => genRatings(m.nuc), [m.nuc])
  const cfg = JAB_CFG[m.jabatan]
  const statusColor =
    m.status === "resign" ? RED : m.status === "newcomer" ? GREEN : cfg.bg

  // ── Project real-time attendance list ─────────────────────────────────────
  if (projAttendOpen) {
    const projMP = allMP.filter(
      (p) =>
        p.project === m.project && p.status !== "resign" && p.shift === m.shift,
    )
    const hadir = projMP.filter((p) => p.absenStatus === "hadir").length
    const terlambat = projMP.filter((p) => p.absenStatus === "terlambat").length
    const belum = projMP.filter((p) => p.absenStatus === "belum").length
    const totalMP = projMP.length
    const pct =
      totalMP > 0 ? Math.round(((hadir + terlambat) / totalMP) * 100) : 0
    const shiftLabel =
      m.shift === "pagi"
        ? "Morning"
        : m.shift === "siang"
          ? "Afternoon"
          : "Night"
    const shiftIcon =
      m.shift === "pagi" ? "☀️" : m.shift === "siang" ? "🌤" : "🌙"
    const displayList =
      projFilter === "hadir"
        ? projMP.filter((p) => p.absenStatus === "hadir")
        : projFilter === "terlambat"
          ? projMP.filter((p) => p.absenStatus === "terlambat")
          : projFilter === "belum"
            ? projMP.filter((p) => p.absenStatus === "belum")
            : projMP

    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={14} opacity={0.85} />
          <div className="px-4 pt-3 pb-2 flex items-center gap-3">
            <button
              onClick={() => setProjAttendOpen(false)}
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
                  fontSize: 14,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {m.project}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {shiftIcon} Shift {shiftLabel} · {totalMP} MP
              </p>
            </div>
            {/* % ring badge */}
            <div
              style={{
                position: "relative",
                width: 48,
                height: 48,
                flexShrink: 0,
              }}
            >
              <svg width={48} height={48} viewBox="0 0 48 48">
                <circle
                  cx={24}
                  cy={24}
                  r={20}
                  fill="none"
                  stroke={`${ORANGE}25`}
                  strokeWidth={4}
                />
                <circle
                  cx={24}
                  cy={24}
                  r={20}
                  fill="none"
                  stroke={ORANGE}
                  strokeWidth={4}
                  strokeDasharray={`${(2 * Math.PI * 20 * pct) / 100} ${2 * Math.PI * 20}`}
                  strokeLinecap="round"
                  transform="rotate(-90 24 24)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    color: ORANGE,
                    fontWeight: 900,
                    fontSize: 10,
                    fontFamily: FPOP,
                  }}
                >
                  {pct}%
                </span>
              </div>
            </div>
          </div>
          {/* Filter tabs */}
          <div className="flex gap-1.5 px-4 pb-3">
            {[
              {
                key: "semua" as const,
                label: "Semua",
                count: totalMP,
                color: T.text,
              },
              {
                key: "hadir" as const,
                label: "Present",
                count: hadir,
                color: GREEN,
              },
              {
                key: "terlambat" as const,
                label: "Late",
                count: terlambat,
                color: ORANGE,
              },
              {
                key: "belum" as const,
                label: "Not In",
                count: belum,
                color: RED,
              },
            ].map((f) => {
              const active = projFilter === f.key
              return (
                <button
                  key={f.key}
                  onClick={() => setProjFilter(f.key)}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full active:scale-95 transition-all"
                  style={
                    active
                      ? {
                          background: f.key === "semua" ? T.text : f.color,
                          color: "white",
                        }
                      : {
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  <span
                    style={{
                      color: active ? "white" : f.color,
                      fontWeight: 900,
                      fontSize: 10,
                      fontFamily: FPOP,
                    }}
                  >
                    {f.count}
                  </span>
                  <span
                    style={{
                      color: active ? "white" : T.textFaint,
                      fontSize: 9,
                    }}
                  >
                    {f.label}
                  </span>
                </button>
              )
            })}
          </div>
          <div style={{ height: 1, background: T.divider }} />
        </div>

        {/* Worker list */}
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {displayList.map((w, idx) => {
              const isBelum = w.absenStatus === "belum"
              const isTelat = w.absenStatus === "terlambat"
              const rowColor = isBelum ? RED : isTelat ? ORANGE : GREEN
              return (
                <div
                  key={w.nuc}
                  className="flex items-center gap-3 px-3"
                  style={{
                    paddingTop: 10,
                    paddingBottom: 10,
                    borderBottom:
                      idx < displayList.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                    background: isBelum ? `${RED}06` : "transparent",
                  }}
                >
                  {/* Photo */}
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      overflow: "hidden",
                      flexShrink: 0,
                      border: `2px solid ${rowColor}30`,
                    }}
                  >
                    <img
                      src={photoFromNuc(w.nuc)}
                      alt={w.nama}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center top",
                        display: "block",
                      }}
                    />
                  </div>
                  {/* Name + tag */}
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 12.5,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {w.nama}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <JabTag jabatan={w.jabatan} />
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {w.nuc}
                      </span>
                    </div>
                  </div>
                  {/* Times */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {isBelum ? (
                      <span
                        style={{
                          color: RED,
                          fontSize: 9,
                          fontWeight: 800,
                          background: `${RED}12`,
                          padding: "3px 8px",
                          borderRadius: 20,
                        }}
                      >
                        Not In
                      </span>
                    ) : (
                      <>
                        <div
                          className="flex items-center gap-0.5 px-2 py-1 rounded-full"
                          style={{ background: `${rowColor}15` }}
                        >
                          <svg
                            width={9}
                            height={9}
                            viewBox="0 0 24 24"
                            fill={rowColor}
                          >
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                          </svg>
                          <span
                            style={{
                              color: rowColor,
                              fontSize: 9,
                              fontWeight: 900,
                            }}
                          >
                            {w.checkInTime}
                          </span>
                        </div>
                        {w.checkOutTime && (
                          <div
                            className="flex items-center gap-0.5 px-2 py-1 rounded-full"
                            style={{ background: `${RED}12` }}
                          >
                            <svg
                              width={9}
                              height={9}
                              viewBox="0 0 24 24"
                              fill={RED}
                            >
                              <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 00-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                            </svg>
                            <span
                              style={{
                                color: RED,
                                fontSize: 9,
                                fontWeight: 900,
                              }}
                            >
                              {w.checkOutTime}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 14, color: T.textFaint }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-4">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
          </button>

          {/* Identity row */}
          <div className="flex items-center gap-3">
            <MPAvatar jabatan={m.jabatan} nuc={m.nuc} size={54} />
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                  lineHeight: 1.2,
                }}
              >
                {m.nama}
              </p>
              {/* Compact one-liner: NUC · Position */}
              <p style={{ color: T.textFaint, fontSize: 10.5, marginTop: 2 }}>
                <span style={{ color: PURPLE, fontWeight: 800 }}>{m.nuc}</span>
                <span style={{ color: T.textFaint }}> · {m.jabatan}</span>
              </p>
              {/* Branch · Project */}
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9.5,
                  marginTop: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {m.cabang} · {m.project}
              </p>
            </div>
            {/* Star rating badge — tap to open history */}
            <button
              onClick={() => setRatingOpen(true)}
              className="flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1.5 flex-shrink-0 active:scale-95 transition-all"
              style={{ background: "#EAB30815", border: "1px solid #EAB30835" }}
            >
              <div className="flex items-center gap-1">
                <svg width={12} height={12} viewBox="0 0 24 24">
                  <path
                    fill="#EAB308"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
                <span
                  style={{
                    color: "#EAB308",
                    fontWeight: 900,
                    fontSize: 12,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {rating.avg.toFixed(1)}
                </span>
              </div>
              <span
                style={{ color: "#EAB30899", fontSize: 8, fontWeight: 700 }}
              >
                {rating.total} ratings
              </span>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1.5 mt-3">
            {([
              { key: "info", label: "Info & Docs" },
              { key: "attendance", label: "Attendance" },
              { key: "history", label: "Career" },
            ] as const).map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="flex-1 py-1.5 rounded-full text-center transition-all"
                style={
                  tab === t.key
                    ? { background: PURPLE, color: "white" }
                    : { background: T.inputBg, color: T.textSub }
                }
              >
                <span style={{ fontSize: 10, fontWeight: 800 }}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {tab === "attendance" ? (
          // ── Attendance Tab ──────────────────────────────────────────────────
          <div className="flex flex-col gap-3">
            {/* Today's shift info */}
            {m.shift && (
              <div
                className="rounded-2xl px-4 py-3"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                {[
                  {
                    label: "Today Shift",
                    value:
                      m.shift === "pagi"
                        ? "Morning"
                        : m.shift === "siang"
                          ? "Afternoon"
                          : "Night",
                  },
                  {
                    label: "Shift Hours",
                    value:
                      m.shift === "pagi"
                        ? "08:00 – 17:00"
                        : m.shift === "siang"
                          ? "14:00 – 23:00"
                          : "22:00 – 06:00",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center gap-2 mb-1.5"
                  >
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 10,
                        fontWeight: 700,
                        width: 76,
                        flexShrink: 0,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{ color: T.text, fontSize: 11, fontWeight: 800 }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
                {m.checkInTime &&
                  (() => {
                    const [hh, mm] = m.checkInTime!.split(":").map(Number)
                    const startH =
                      m.shift === "pagi" ? 8 : m.shift === "siang" ? 14 : 22
                    const delta = startH * 60 - (hh * 60 + mm)
                    const tag =
                      delta > 0
                        ? `+${delta} min early`
                        : delta < 0
                          ? `${Math.abs(delta)} min late`
                          : "On time"
                    const col = delta >= 0 ? GREEN : RED
                    return (
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 10,
                            fontWeight: 700,
                            width: 76,
                            flexShrink: 0,
                          }}
                        >
                          Check-in Time
                        </span>
                        <span
                          style={{
                            color: T.text,
                            fontSize: 11,
                            fontWeight: 800,
                          }}
                        >
                          {m.checkInTime}
                        </span>
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 700,
                            color: col,
                            background: `${col}15`,
                            padding: "1px 6px",
                            borderRadius: 8,
                          }}
                        >
                          {tag}
                        </span>
                      </div>
                    )
                  })()}
              </div>
            )}

            {/* Year vs Month hero */}
            <div
              className="rounded-2xl p-4"
              style={{
                background: `linear-gradient(135deg,${ORANGE} 0%,#FB923C 100%)`,
                boxShadow: `0 8px 24px ${ORANGE}35`,
              }}
            >
              <p
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 9,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 10,
                }}
              >
                Work Day Attendance · 2026
              </p>
              <div className="flex items-center justify-around">
                {/* Year — tap to open project attendance */}
                <button
                  className="flex flex-col items-center gap-1.5 active:opacity-70 transition-all"
                  onClick={() => {
                    setProjAttendOpen(true)
                    setProjFilter("semua")
                  }}
                >
                  <div className="relative" style={{ width: 72, height: 72 }}>
                    <MiniArc
                      done={attend.year.done}
                      total={attend.year.workDays}
                      color="white"
                      size={72}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        style={{
                          color: "white",
                          fontWeight: 900,
                          fontSize: 15,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {Math.round(
                          (attend.year.done / attend.year.workDays) * 100,
                        )}
                        %
                      </span>
                      <span
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: 7,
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
                        fontSize: 18,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {attend.year.done}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 8 }}>
                      of {attend.year.workDays} days
                    </p>
                  </div>
                </button>
                <div
                  style={{
                    width: 1,
                    height: 68,
                    background: "rgba(255,255,255,0.2)",
                  }}
                />
                {/* Month — tap to open project attendance */}
                <button
                  className="flex flex-col items-center gap-1.5 active:opacity-70 transition-all"
                  onClick={() => {
                    setProjAttendOpen(true)
                    setProjFilter("semua")
                  }}
                >
                  <div className="relative" style={{ width: 72, height: 72 }}>
                    <MiniArc
                      done={attend.month.done}
                      total={attend.month.workDays}
                      color="white"
                      size={72}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        style={{
                          color: "white",
                          fontWeight: 900,
                          fontSize: 15,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {Math.round(
                          (attend.month.done / attend.month.workDays) * 100,
                        )}
                        %
                      </span>
                      <span
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: 7,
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
                        fontSize: 18,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {attend.month.done}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 8 }}>
                      of {attend.month.workDays} · Sep
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Stat rows: label / year / month */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {/* Column headers */}
              <div
                className="flex items-center px-4 pt-2 pb-1 gap-3"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <div className="w-8 flex-shrink-0" />
                <span style={{ flex: 1 }} />
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    minWidth: 36,
                    textAlign: "center",
                  }}
                >
                  Year
                </span>
                <div style={{ width: 1 }} />
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    minWidth: 36,
                    textAlign: "center",
                  }}
                >
                  Month
                </span>
              </div>
              {[
                {
                  label: "Total Absent",
                  icon: "🚫",
                  yr: attend.year.absent,
                  mo: attend.month.absent,
                  color: RED,
                },
                {
                  label: "Times Late",
                  icon: "⏰",
                  yr: attend.year.late,
                  mo: attend.month.late,
                  color: ORANGE,
                },
                {
                  label: "Permitted Absence",
                  icon: "📋",
                  yr: attend.year.permit,
                  mo: attend.month.permit,
                  color: TEAL,
                },
                {
                  label: "Annual Leave",
                  icon: "🏖",
                  yr: attend.year.leave,
                  mo: attend.month.leave,
                  color: BLUE,
                },
                {
                  label: "Sick Days",
                  icon: "🏥",
                  yr: attend.year.sick,
                  mo: attend.month.sick,
                  color: PURPLE,
                },
              ].map((row, i, arr) => (
                <div
                  key={row.label}
                  className="flex items-center px-3 py-2 gap-2.5"
                  style={{
                    borderBottom:
                      i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${row.color}12` }}
                  >
                    <span style={{ fontSize: 13 }}>{row.icon}</span>
                  </div>
                  <span
                    style={{
                      flex: 1,
                      color: T.textSub,
                      fontWeight: 700,
                      fontSize: 10.5,
                    }}
                  >
                    {row.label}
                  </span>
                  {/* Year col — Times Late gets a ? button */}
                  <div
                    className="flex flex-col items-center"
                    style={{ minWidth: 32 }}
                  >
                    <div
                      style={{ position: "relative", display: "inline-flex" }}
                    >
                      <span
                        style={{
                          color: T.text,
                          fontWeight: 900,
                          fontSize: 15,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {row.yr}
                      </span>
                      {row.label === "Times Late" && (
                        <button
                          onClick={() => setLatePopup(true)}
                          className="flex items-center justify-center rounded-full active:scale-90 transition-all"
                          style={{
                            width: 7,
                            height: 7,
                            background: ORANGE,
                            position: "absolute",
                            top: -1,
                            right: -4,
                            flexShrink: 0,
                          }}
                        >
                          <span
                            style={{
                              color: "white",
                              fontSize: 5,
                              fontWeight: 900,
                              lineHeight: 1,
                            }}
                          >
                            ?
                          </span>
                        </button>
                      )}
                    </div>
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 7.5,
                        fontWeight: 600,
                      }}
                    >
                      year
                    </span>
                  </div>
                  <div
                    style={{ width: 1, height: 24, background: T.divider }}
                  />
                  <div
                    className="flex flex-col items-center"
                    style={{ minWidth: 32 }}
                  >
                    <div
                      style={{ position: "relative", display: "inline-flex" }}
                    >
                      <span
                        style={{
                          color: row.color,
                          fontWeight: 900,
                          fontSize: 15,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {row.mo}
                      </span>
                      {row.label === "Times Late" && (
                        <button
                          onClick={() => setLatePopup(true)}
                          className="flex items-center justify-center rounded-full active:scale-90 transition-all"
                          style={{
                            width: 7,
                            height: 7,
                            background: ORANGE,
                            position: "absolute",
                            top: -1,
                            right: -4,
                            flexShrink: 0,
                          }}
                        >
                          <span
                            style={{
                              color: "white",
                              fontSize: 5,
                              fontWeight: 900,
                              lineHeight: 1,
                            }}
                          >
                            ?
                          </span>
                        </button>
                      )}
                    </div>
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 7.5,
                        fontWeight: 600,
                      }}
                    >
                      month
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Status note */}
            {(() => {
              const rate = Math.round(
                (attend.year.done / attend.year.workDays) * 100,
              )
              const good = rate >= 92
              return (
                <div
                  className="rounded-xl px-3 py-2.5 flex items-center gap-2"
                  style={{
                    background: `${good ? GREEN : RED}10`,
                    border: `1px solid ${good ? GREEN : RED}25`,
                  }}
                >
                  <span style={{ fontSize: 14 }}>{good ? "✅" : "⚠️"}</span>
                  <div>
                    <p
                      style={{
                        color: good ? GREEN : RED,
                        fontWeight: 800,
                        fontSize: 10,
                      }}
                    >
                      {good ? "Attendance On Track" : "Attendance Below Target"}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      {rate}% this year · Company target: 92%
                    </p>
                  </div>
                </div>
              )
            })()}
          </div>
        ) : tab === "info" ? (
          <div className="flex flex-col gap-3">
            {/* ── Compact info card ── */}
            <div
              className="rounded-2xl px-4 py-3.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {/* Row 1: NUC · Position */}
              <div className="flex items-center gap-1.5 mb-1.5">
                <BadgeRoundedIcon sx={{ fontSize: 14, color: PURPLE }} />
                <span style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                  {m.nuc}
                </span>
                <span style={{ color: T.textFaint, fontSize: 11 }}>·</span>
                <span style={{ color: T.text, fontWeight: 700, fontSize: 12 }}>
                  {m.jabatan}
                </span>
              </div>
              {/* Row 2: Branch · Project */}
              <div className="flex items-start gap-1.5 mb-1.5">
                <WorkRoundedIcon
                  sx={{
                    fontSize: 14,
                    color: PURPLE,
                    marginTop: "1px",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.4 }}
                >
                  {m.cabang} · {m.project}
                </span>
              </div>
              {/* Row 3: Joined */}
              <div className="flex items-center gap-1.5 mb-1">
                <span style={{ fontSize: 12 }}>📅</span>
                <span style={{ color: T.textFaint, fontSize: 10.5 }}>
                  Joined {m.joinDate}
                  {m.resignDate ? `  ·  Left ${m.resignDate}` : ""}
                </span>
              </div>
              {/* Row 4: Email */}
              {(() => {
                const parts = m.nama
                  .toLowerCase()
                  .replace(/[^a-z\s]/g, "")
                  .trim()
                  .split(/\s+/)
                const email =
                  parts.length >= 2
                    ? `${parts[0]}.${parts[parts.length - 1]}@carefast.id`
                    : `${m.nuc.toLowerCase().replace(/[^a-z0-9]/g, "")}@carefast.id`
                return (
                  <div className="flex items-center gap-1.5">
                    <span style={{ fontSize: 12 }}>✉️</span>
                    <span style={{ color: T.textFaint, fontSize: 10.5 }}>
                      {email}
                    </span>
                  </div>
                )
              })()}
              {/* Row 5: Personal WhatsApp */}
              {(() => {
                const h2 = nucHash(m.nuc)
                const PFXS = [
                  "811",
                  "812",
                  "813",
                  "821",
                  "822",
                  "823",
                  "851",
                  "852",
                  "853",
                  "878",
                  "881",
                  "882",
                ]
                const pfx = PFXS[(h2 * 5) % 12]
                const mid = String(
                  10000000 + ((h2 * 1013 + 2468) % 90000000),
                ).slice(0, 4)
                const end = String(
                  10000000 + ((h2 * 8191 + 1357) % 90000000),
                ).slice(0, 4)
                const phone = `0${pfx}-${mid}-${end}`
                const waNum = `62${pfx}${mid}${end}`
                return (
                  <div
                    className="flex items-center gap-1.5"
                    style={{
                      borderTop: `1px solid ${T.divider}`,
                      marginTop: 6,
                      paddingTop: 6,
                    }}
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="#25D366"
                      style={{ flexShrink: 0 }}
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span
                      style={{ color: T.textFaint, fontSize: 10.5, flex: 1 }}
                    >
                      {phone}
                    </span>
                    <a
                      href={`https://wa.me/${waNum}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-2 py-0.5 rounded-full active:scale-95 transition-all"
                      style={{
                        background: "#25D366",
                        textDecoration: "none",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{ color: "white", fontWeight: 800, fontSize: 9 }}
                      >
                        Chat
                      </span>
                    </a>
                  </div>
                )
              })()}
            </div>

            {/* ── Documents ── */}
            <p
              style={{
                color: T.textSub,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Documents
            </p>

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {DOCS.map((doc, i) => (
                <div
                  key={doc.key}
                  className="flex items-center gap-3 px-4 py-3 active:opacity-70"
                  style={{
                    borderBottom:
                      i < DOCS.length - 1 ? `1px solid ${T.divider}` : "none",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${PURPLE}12` }}
                  >
                    <span style={{ fontSize: 17 }}>{doc.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ color: T.text, fontWeight: 700, fontSize: 12 }}>
                      {doc.label}
                    </p>
                    <p style={{ color: GREEN, fontSize: 9, fontWeight: 700 }}>
                      ✓ Uploaded
                    </p>
                  </div>
                  <button
                    onClick={() => setViewDoc(doc)}
                    className="px-3 py-1.5 rounded-lg active:scale-95 transition-all"
                    style={{
                      background: `${PURPLE}12`,
                      border: `1px solid ${PURPLE}25`,
                    }}
                  >
                    <span
                      style={{ color: PURPLE, fontWeight: 800, fontSize: 10 }}
                    >
                      View
                    </span>
                  </button>
                </div>
              ))}
            </div>

            {/* ── Emergency Contact ── */}
            <p
              style={{
                color: T.textSub,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Emergency Contact
            </p>

            <div
              className="rounded-2xl px-4 py-3.5"
              style={{ background: T.card, border: `1.5px solid ${RED}22` }}
            >
              <div className="flex items-center gap-3">
                {/* Avatar initial */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${RED}15` }}
                >
                  <span style={{ fontSize: 18 }}>🚨</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                      {ec.name}
                    </p>
                    <span
                      style={{
                        fontSize: 8,
                        fontWeight: 700,
                        color: RED,
                        background: `${RED}15`,
                        padding: "1px 6px",
                        borderRadius: 10,
                      }}
                    >
                      {ec.rel}
                    </span>
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>{ec.phone}</p>
                </div>
                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${ec.waNum}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl active:scale-95 transition-all"
                  style={{
                    background: "#25D366",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                >
                  {/* WhatsApp icon (SVG) */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span
                    style={{ color: "white", fontWeight: 800, fontSize: 10 }}
                  >
                    Chat
                  </span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          // ── Career History ──
          <div className="flex flex-col">
            {history.length === 0 ? (
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 12,
                  textAlign: "center",
                  marginTop: 32,
                }}
              >
                No career history
              </p>
            ) : (
              history.map((ev, i) => {
                const isLast = i === history.length - 1
                const color =
                  ev.type === "join"
                    ? GREEN
                    : ev.type === "promosi"
                      ? ORANGE
                      : BLUE
                const evLabel =
                  ev.type === "join"
                    ? "Joined"
                    : ev.type === "promosi"
                      ? "Promoted"
                      : "Transfer"
                return (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          background: color,
                          flexShrink: 0,
                          marginTop: 4,
                        }}
                      />
                      {!isLast && (
                        <div
                          style={{
                            width: 2,
                            flex: 1,
                            background: `${color}30`,
                            minHeight: 32,
                          }}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div
                        className="rounded-xl p-2.5"
                        style={{
                          background: T.card,
                          border: `1px solid ${color}25`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            style={{
                              fontSize: 8,
                              fontWeight: 800,
                              color,
                              textTransform: "uppercase",
                              background: `${color}18`,
                              padding: "1px 6px",
                              borderRadius: 4,
                            }}
                          >
                            {evLabel}
                          </span>
                          <span style={{ color: T.textFaint, fontSize: 9 }}>
                            {ev.date}
                          </span>
                        </div>
                        {ev.type === "join" && (
                          <p
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            Joined as <strong>{ev.toJab}</strong> at{" "}
                            {ev.toProject}
                          </p>
                        )}
                        {ev.type === "promosi" && (
                          <p
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            {ev.fromJab} →{" "}
                            <strong style={{ color: ORANGE }}>
                              {ev.toJab}
                            </strong>
                          </p>
                        )}
                        {ev.type === "mutasi" && (
                          <p
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            {ev.fromProject} →{" "}
                            <strong style={{ color: BLUE }}>
                              {ev.toProject}
                            </strong>
                          </p>
                        )}
                        {ev.note && (
                          <p
                            style={{
                              color: T.textFaint,
                              fontSize: 9,
                              marginTop: 2,
                            }}
                          >
                            {ev.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        )}
      </div>

      {/* Document popup */}
      {viewDoc && (
        <DocPopup
          doc={viewDoc}
          nuc={m.nuc}
          onClose={() => setViewDoc(null)}
          T={T}
        />
      )}

      {/* Rating history modal */}
      {ratingOpen && (
        <RatingModal
          nuc={m.nuc}
          name={m.nama}
          onClose={() => setRatingOpen(false)}
          T={T}
        />
      )}

      {/* Late minutes popup */}
      {latePopup && (
        <div
          className="absolute inset-0 flex items-end justify-center pb-8"
          style={{ background: "rgba(0,0,0,0.35)", zIndex: 50 }}
          onClick={() => setLatePopup(false)}
        >
          <div
            className="rounded-2xl p-4 mx-4 w-full"
            style={{
              background: T.card,
              border: `1px solid ${T.cardBorder}`,
              maxWidth: 340,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 16 }}>⏰</span>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  Late Time Summary
                </p>
              </div>
              <button
                onClick={() => setLatePopup(false)}
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: T.inputBg }}
              >
                <span style={{ fontSize: 12, color: T.textFaint }}>✕</span>
              </button>
            </div>
            {[
              {
                label: "This Year",
                times: attend.year.late,
                mins: attend.year.lateMinutes,
              },
              {
                label: "This Month",
                times: attend.month.late,
                mins: attend.month.lateMinutes,
              },
            ].map((s) => (
              <div key={s.label} className="mb-2.5">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: 6,
                  }}
                >
                  {s.label}
                </p>
                <div className="flex gap-2">
                  {[
                    { val: s.times, sub: "occurrences" },
                    { val: s.mins, sub: "total min" },
                    {
                      val: s.times > 0 ? Math.round(s.mins / s.times) : 0,
                      sub: "avg min/late",
                    },
                  ].map((c) => (
                    <div
                      key={c.sub}
                      className="flex-1 rounded-xl py-2 flex flex-col items-center"
                      style={{ background: `${ORANGE}12` }}
                    >
                      <span
                        style={{
                          color: ORANGE,
                          fontWeight: 900,
                          fontSize: 18,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {c.val}
                      </span>
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          marginTop: 1,
                        }}
                      >
                        {c.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Period filter ─────────────────────────────────────────────────────────────
type Period = "bulan" | "3bulan" | "tahun"
const PERIOD_LABELS: Record<Period, string> = {
  bulan: "This Month",
  "3bulan": "3 Months",
  tahun: "This Year",
}
function filterByPeriod(
  items: MPData[],
  period: Period,
  dateField: "joinDate" | "resignDate",
) {
  const now = new Date("2026-08-04")
  const cutoff = new Date(now)
  if (period === "bulan") cutoff.setMonth(now.getMonth() - 1)
  if (period === "3bulan") cutoff.setMonth(now.getMonth() - 3)
  if (period === "tahun") cutoff.setFullYear(now.getFullYear() - 1)
  return items.filter((m) => {
    const d = m[dateField]
    return d && new Date(d) >= cutoff
  })
}
function filterByPeriodDate(date: string, period: Period) {
  const now = new Date("2026-08-04")
  const cutoff = new Date(now)
  if (period === "bulan") cutoff.setMonth(now.getMonth() - 1)
  if (period === "3bulan") cutoff.setMonth(now.getMonth() - 3)
  if (period === "tahun") cutoff.setFullYear(now.getFullYear() - 1)
  return new Date(date) >= cutoff
}

// ── Vacancy Request Data ──────────────────────────────────────────────────────
interface VacancyReq {
  id: string
  project: string
  cabang: string
  jabatan: string
  jumlah: number
  urgency: "urgent" | "normal"
  requestedBy: string
  requestDate: string
  reason: string
  status: "open" | "proses" | "terpenuhi"
}

const VACANCY_REQUESTS: VacancyReq[] = [
  {
    id: "rq1",
    project: "Jakarta Integrated Terminal",
    cabang: "Jakarta",
    jabatan: "Cleaner",
    jumlah: 8,
    urgency: "urgent",
    requestedBy: "Manajer Area DKI",
    requestDate: "2026-07-26",
    reason: "New terminal area expansion",
    status: "open",
  },
  {
    id: "rq2",
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    jabatan: "CS Senior Cleaner",
    jumlah: 3,
    urgency: "normal",
    requestedBy: "SPV Site Jakarta",
    requestDate: "2026-07-25",
    reason: "Replacement for resigned staff",
    status: "proses",
  },
  {
    id: "rq3",
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    jabatan: "Team Leader",
    jumlah: 2,
    urgency: "urgent",
    requestedBy: "FM Jabar",
    requestDate: "2026-07-26",
    reason: "New attraction opening October",
    status: "open",
  },
  {
    id: "rq4",
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    jabatan: "Gondola",
    jumlah: 4,
    urgency: "normal",
    requestedBy: "Site Manager Jatim",
    requestDate: "2026-07-24",
    reason: "Building facade work Q3",
    status: "open",
  },
  {
    id: "rq5",
    project: "Transmart Setiabudi Semarang",
    cabang: "Jawa Tengah",
    jabatan: "Cleaner",
    jumlah: 5,
    urgency: "urgent",
    requestedBy: "Site Manager",
    requestDate: "2026-07-26",
    reason: "Floor 3 area expansion",
    status: "open",
  },
  {
    id: "rq6",
    project: "Transmart Sidoarjo",
    cabang: "Jawa Timur",
    jabatan: "Operator",
    jumlah: 2,
    urgency: "normal",
    requestedBy: "FM Jatim",
    requestDate: "2026-07-25",
    reason: "Replacement for resigned officer",
    status: "terpenuhi",
  },
  {
    id: "rq7",
    project: "Cibinong City Mall 2",
    cabang: "Jawa Barat",
    jabatan: "Cleaner",
    jumlah: 8,
    urgency: "urgent",
    requestedBy: "GM Operasional",
    requestDate: "2026-07-26",
    reason: "New wing operational Sept",
    status: "open",
  },
  {
    id: "rq8",
    project: "Hotel Apurva Kempinski",
    cabang: "Bali",
    jabatan: "CS Senior Cleaner",
    jumlah: 3,
    urgency: "normal",
    requestedBy: "SPV Bali",
    requestDate: "2026-07-24",
    reason: "MICE event August",
    status: "proses",
  },
  {
    id: "rq9",
    project: "Transmart Pekanbaru",
    cabang: "Sumatera",
    jabatan: "Cleaner",
    jumlah: 4,
    urgency: "normal",
    requestedBy: "FM Sumatera",
    requestDate: "2026-07-25",
    reason: "New Food Court area contract",
    status: "open",
  },
  {
    id: "rq10",
    project: "Transmart Pangkal Pinang",
    cabang: "Sumatera",
    jabatan: "Team Leader",
    jumlah: 1,
    urgency: "normal",
    requestedBy: "SPV TL Area",
    requestDate: "2026-07-23",
    reason: "Existing TL transferred to project",
    status: "open",
  },
]

// ── Project MP Snapshot ───────────────────────────────────────────────────────
interface ProjectMPData {
  mpAktif: number
  mutasiYear: number
  mutasiMonth: number
  requestedYear: number
  requestedMonth: number
}
const PROJECT_MP: Record<string, ProjectMPData> = {
  "Jakarta Integrated Terminal": {
    mpAktif: 108,
    mutasiYear: 6,
    mutasiMonth: 2,
    requestedYear: 8,
    requestedMonth: 8,
  },
  "Ciputra World Jakarta Estate": {
    mpAktif: 55,
    mutasiYear: 3,
    mutasiMonth: 1,
    requestedYear: 5,
    requestedMonth: 3,
  },
  "Waterpark Lippo Cikarang": {
    mpAktif: 58,
    mutasiYear: 4,
    mutasiMonth: 1,
    requestedYear: 6,
    requestedMonth: 2,
  },
  "Transmart Rungkut Surabaya": {
    mpAktif: 42,
    mutasiYear: 3,
    mutasiMonth: 1,
    requestedYear: 4,
    requestedMonth: 4,
  },
  "Transmart Setiabudi Semarang": {
    mpAktif: 40,
    mutasiYear: 2,
    mutasiMonth: 0,
    requestedYear: 5,
    requestedMonth: 5,
  },
  "Transmart Sidoarjo": {
    mpAktif: 34,
    mutasiYear: 1,
    mutasiMonth: 1,
    requestedYear: 2,
    requestedMonth: 0,
  },
  "Cibinong City Mall 2": {
    mpAktif: 86,
    mutasiYear: 5,
    mutasiMonth: 2,
    requestedYear: 8,
    requestedMonth: 8,
  },
  "Hotel Apurva Kempinski": {
    mpAktif: 41,
    mutasiYear: 3,
    mutasiMonth: 1,
    requestedYear: 3,
    requestedMonth: 3,
  },
  "Transmart Pekanbaru": {
    mpAktif: 35,
    mutasiYear: 2,
    mutasiMonth: 1,
    requestedYear: 4,
    requestedMonth: 4,
  },
  "Transmart Pangkal Pinang": {
    mpAktif: 27,
    mutasiYear: 1,
    mutasiMonth: 0,
    requestedYear: 1,
    requestedMonth: 1,
  },
}

type VacancyLevel = "nasional" | "cabang" | "project"
type VacancyPeriod = "bulanan" | "tahunan"

// ── VacancyTab Component ──────────────────────────────────────────────────────
function VacancyTab({ T }: { T: AppTheme }) {
  const [level, setLevel] = useState<VacancyLevel>("nasional")
  const [selCabang, setSelCabang] = useState<string>("")
  const [selProject, setSelProject] = useState<VacancyReq | null>(null)
  const [period, setPeriod] = useState<VacancyPeriod>("bulanan")

  const fmtDate = (iso: string) => {
    const [, m, d] = iso.split("-")
    return `${parseInt(d)} ${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"][parseInt(m) - 1]}`
  }

  const statusCfg = {
    open: { label: "Open", color: RED, bg: `${RED}15` },
    proses: { label: "In Progress", color: ORANGE, bg: `${ORANGE}15` },
    terpenuhi: { label: "Fulfilled", color: GREEN, bg: `${GREEN}15` },
  }

  const byCabang = useMemo(() => {
    const map: Record<string, VacancyReq[]> = {}
    VACANCY_REQUESTS.forEach((r) => {
      if (!map[r.cabang]) map[r.cabang] = []
      map[r.cabang].push(r)
    })
    return map
  }, [])

  const cabangList = Object.keys(byCabang).sort()
  const totalReqs = VACANCY_REQUESTS.reduce((s, r) => s + r.jumlah, 0)
  const openCount = VACANCY_REQUESTS.filter((r) => r.status === "open").length
  const urgentCount = VACANCY_REQUESTS.filter(
    (r) => r.urgency === "urgent",
  ).length

  // ── National ──
  if (level === "nasional") {
    const maxReqs = Math.max(
      ...cabangList.map((c) => byCabang[c].reduce((s, r) => s + r.jumlah, 0)),
      1,
    )
    return (
      <div className="px-4 pt-3 pb-8 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Total Request", val: totalReqs, color: BLUE },
            { label: "Open", val: openCount, color: RED },
            { label: "Urgent", val: urgentCount, color: ORANGE },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-3 flex flex-col items-center gap-0.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <span
                style={{
                  color: s.color,
                  fontWeight: 900,
                  fontSize: 22,
                  fontFamily: FPOP,
                }}
              >
                {s.val}
              </span>
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <p style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}>
          Tap cabang untuk detail project →
        </p>

        {cabangList.map((c) => {
          const reqs = byCabang[c]
          const total = reqs.reduce((s, r) => s + r.jumlah, 0)
          const urgent = reqs.filter((r) => r.urgency === "urgent").length
          const pct = Math.round((total / maxReqs) * 100)
          return (
            <button
              key={c}
              onClick={() => {
                setSelCabang(c)
                setLevel("cabang")
              }}
              className="w-full text-left rounded-2xl p-3.5 flex flex-col gap-2 transition-all active:scale-[0.98]"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                    {c}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    {reqs.length} posisi · {total} orang dibutuhkan
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {urgent > 0 && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] font-black"
                      style={{ background: `${RED}18`, color: RED }}
                    >
                      {urgent} urgent
                    </span>
                  )}
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 16, color: T.textFaint }}
                  />
                </div>
              </div>
              <div
                className="rounded-full overflow-hidden"
                style={{ height: 5, background: T.trackColor }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: "100%",
                    borderRadius: 9999,
                    background: `linear-gradient(90deg,${ORANGE}CC,${ORANGE})`,
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  // ── Cabang ──
  if (level === "cabang") {
    const cabangReqs = byCabang[selCabang] || []
    return (
      <div className="flex flex-col gap-3 pb-8">
        <div className="flex items-center gap-2 px-4 pt-3">
          <button
            onClick={() => setLevel("nasional")}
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
            <span style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}>
              National
            </span>
          </button>
          <ChevronRightRoundedIcon sx={{ fontSize: 13, color: T.textFaint }} />
          <span style={{ color: T.text, fontWeight: 900, fontSize: 13 }}>
            {selCabang}
          </span>
        </div>
        <div className="px-4 flex flex-col gap-2">
          {cabangReqs.map((r) => {
            const cfg = statusCfg[r.status]
            const mp = PROJECT_MP[r.project]
            const aktif = mp?.mpAktif ?? 0
            const req =
              period === "bulanan"
                ? (mp?.requestedMonth ?? r.jumlah)
                : (mp?.requestedYear ?? r.jumlah)
            const pct =
              aktif + req > 0 ? Math.round((req / (aktif + req)) * 100) : 0
            return (
              <button
                key={r.id}
                onClick={() => {
                  setSelProject(r)
                  setLevel("project")
                }}
                className="w-full text-left rounded-2xl p-3.5 flex flex-col gap-2 transition-all active:scale-[0.98]"
                style={{
                  background: T.card,
                  border: `1px solid ${
                    r.urgency === "urgent" ? RED + "40" : T.cardBorder
                  }`,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 12,
                        lineHeight: 1.3,
                      }}
                    >
                      {r.project}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 10 }}>
                      {r.jabatan} · {fmtDate(r.requestDate)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    {r.urgency === "urgent" && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[9px] font-black"
                        style={{ background: `${RED}18`, color: RED }}
                      >
                        URGENT
                      </span>
                    )}
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] font-black"
                      style={{ background: cfg.bg, color: cfg.color }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div
                    className="flex items-center gap-1 px-2 py-1 rounded-lg"
                    style={{ background: T.inputBg }}
                  >
                    <GroupAddRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
                    <span
                      style={{ color: ORANGE, fontWeight: 900, fontSize: 10 }}
                    >
                      {r.jumlah} orang
                    </span>
                  </div>
                  {aktif > 0 && (
                    <div
                      className="flex items-center gap-1 px-2 py-1 rounded-lg"
                      style={{ background: T.inputBg }}
                    >
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        Aktif:
                      </span>
                      <span
                        style={{ color: BLUE, fontWeight: 900, fontSize: 10 }}
                      >
                        {aktif}
                      </span>
                    </div>
                  )}
                  {pct > 0 && (
                    <span
                      className="px-2 py-1 rounded-lg text-[10px] font-black"
                      style={{ background: `${ORANGE}15`, color: ORANGE }}
                    >
                      {pct}%
                    </span>
                  )}
                  <ChevronRightRoundedIcon
                    sx={{
                      fontSize: 14,
                      color: T.textFaint,
                      marginLeft: "auto",
                    }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // ── Project Detail ──
  if (level === "project" && selProject) {
    const r = selProject
    const mp = PROJECT_MP[r.project]
    const aktif = mp?.mpAktif ?? 0
    const reqCount =
      period === "bulanan"
        ? (mp?.requestedMonth ?? r.jumlah)
        : (mp?.requestedYear ?? r.jumlah)
    const mutCount =
      period === "bulanan" ? (mp?.mutasiMonth ?? 0) : (mp?.mutasiYear ?? 0)
    const reqPct = aktif > 0 ? Math.round((reqCount / aktif) * 100) : 0
    const mutPct = aktif > 0 ? Math.round((mutCount / aktif) * 100) : 0
    const cfg = statusCfg[r.status]
    return (
      <div className="flex flex-col gap-3 pb-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 px-4 pt-3 flex-wrap">
          <button
            onClick={() => setLevel("nasional")}
            className="active:opacity-70"
            style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
          >
            National
          </button>
          <ChevronRightRoundedIcon sx={{ fontSize: 10, color: T.textFaint }} />
          <button
            onClick={() => setLevel("cabang")}
            className="active:opacity-70"
            style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
          >
            {r.cabang}
          </button>
          <ChevronRightRoundedIcon sx={{ fontSize: 10, color: T.textFaint }} />
          <span style={{ color: T.text, fontSize: 9, fontWeight: 800 }}>
            {r.project.split(" ").slice(0, 3).join(" ")}
          </span>
        </div>

        {/* Project card */}
        <div
          className="mx-4 rounded-2xl p-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
                lineHeight: 1.3,
                flex: 1,
              }}
            >
              {r.project}
            </p>
            <span
              className="px-2 py-1 rounded-lg text-[9px] font-black flex-shrink-0"
              style={{ background: cfg.bg, color: cfg.color }}
            >
              {cfg.label}
            </span>
          </div>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            {r.jabatan} · {r.requestedBy} · {fmtDate(r.requestDate)}
          </p>
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontStyle: "italic",
              marginTop: 3,
            }}
          >
            "{r.reason}"
          </p>
        </div>

        {/* Period filter */}
        <div className="flex gap-2 px-4">
          {(["bulanan", "tahunan"] as VacancyPeriod[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="flex-1 py-2 rounded-xl text-[11px] font-black transition-all active:scale-95"
              style={
                period === p
                  ? {
                      background: ORANGE,
                      color: "white",
                      boxShadow: `0 2px 8px ${ORANGE}40`,
                    }
                  : {
                      background: T.inputBg,
                      color: T.textFaint,
                      border: `1px solid ${T.cardBorder}`,
                    }
              }
            >
              {p === "bulanan" ? "This Month" : "This Year"}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="px-4 grid grid-cols-2 gap-2">
          <div
            className="rounded-2xl p-3.5"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <p
              style={{
                color: T.textFaint,
                fontSize: 9,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              MP AKTIF
            </p>
            <p
              style={{
                color: BLUE,
                fontSize: 28,
                fontWeight: 900,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {aktif}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
              orang aktif
            </p>
          </div>

          <div
            className="rounded-2xl p-3.5"
            style={{
              background: `${ORANGE}08`,
              border: `1px solid ${ORANGE}30`,
            }}
          >
            <p
              style={{
                color: ORANGE,
                fontSize: 9,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              REQUEST MP
            </p>
            <div className="flex items-end gap-1">
              <p
                style={{
                  color: ORANGE,
                  fontSize: 26,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                {reqCount}
              </p>
              <p
                style={{
                  color: ORANGE,
                  fontSize: 12,
                  fontWeight: 700,
                  lineHeight: 1.6,
                  opacity: 0.6,
                }}
              >
                /{aktif}
              </p>
            </div>
            <p style={{ color: ORANGE, fontSize: 9, marginTop: 2 }}>
              diminta · <span style={{ fontWeight: 900 }}>{reqPct}%</span> dari
              total
            </p>
            <div
              className="rounded-full overflow-hidden mt-2"
              style={{ height: 4, background: T.trackColor }}
            >
              <div
                style={{
                  width: `${reqPct}%`,
                  height: "100%",
                  borderRadius: 9999,
                  background: ORANGE,
                }}
              />
            </div>
          </div>

          <div
            className="rounded-2xl p-3.5 col-span-2 flex items-center justify-between gap-4"
            style={{
              background: `${PURPLE}08`,
              border: `1px solid ${PURPLE}30`,
            }}
          >
            <div>
              <p
                style={{
                  color: PURPLE,
                  fontSize: 9,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                MUTASI
              </p>
              <div className="flex items-end gap-1">
                <p
                  style={{
                    color: PURPLE,
                    fontSize: 26,
                    fontWeight: 900,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {mutCount}
                </p>
                <p
                  style={{
                    color: PURPLE,
                    fontSize: 11,
                    fontWeight: 700,
                    lineHeight: 1.8,
                  }}
                >
                  orang
                </p>
              </div>
              <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                dari {aktif} MP aktif
              </p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p
                style={{
                  color: PURPLE,
                  fontSize: 30,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                {mutPct}%
              </p>
              <div
                className="rounded-full overflow-hidden mt-2"
                style={{ width: 80, height: 4, background: T.trackColor }}
              >
                <div
                  style={{
                    width: `${Math.min(mutPct, 100)}%`,
                    height: "100%",
                    borderRadius: 9999,
                    background: PURPLE,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className="mx-4 rounded-xl px-3 py-2.5 flex items-center gap-2"
          style={{ background: T.inputBg }}
        >
          <GroupAddRoundedIcon sx={{ fontSize: 15, color: ORANGE }} />
          <div>
            <p style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
              DIAJUKAN OLEH
            </p>
            <p style={{ color: T.text, fontSize: 11, fontWeight: 800 }}>
              {r.requestedBy}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return null
}

// ── Main Screen ───────────────────────────────────────────────────────────────
type SectionTab = "overview" | "newcomer" | "resign" | "promosi" | "mutasi" | "turnover" | "vacancy"
type TurnoverLevel = "nasional" | "cabang" | "proyek"

export default function PeoplePulseScreen({
  onClose,
  HC_DATA,
}: {
  onClose: () => void
  HC_DATA: MPData[]
}) {
  const { T } = useTheme()
  const [tab, setTab] = useState<SectionTab>("overview")
  const [selCabang, setSelCabang] = useState<string>("All")
  const [period, setPeriod] = useState<Period>("tahun")
  const [searchQ, setSearchQ] = useState<string>("")
  const [detailMP, setDetailMP] = useState<MPData | null>(null)
  const [mutasiSelCabang, setMutasiSelCabang] = useState<string>("All")
  const [turnoverLevel, setTurnoverLevel] = useState<TurnoverLevel>("nasional")
  const [turnoverSelCabang, setTurnoverSelCabang] = useState<string | null>(
    null,
  )

  // ── Derived data ─────────────────────────────────────────────────────────────
  const aktifAll = useMemo(
    () => HC_DATA.filter((m) => m.status !== "resign"),
    [HC_DATA],
  )
  const newcAll = useMemo(
    () => HC_DATA.filter((m) => m.status === "newcomer"),
    [HC_DATA],
  )
  const resignAll = useMemo(
    () => HC_DATA.filter((m) => m.status === "resign"),
    [HC_DATA],
  )

  const promotedAll = useMemo(() => {
    const result: MPData & {
      promoDate: string
      fromJab: Jabatan
      toJab: Jabatan
    }[] = []
    HC_DATA.filter((m) => m.status !== "resign").forEach((m) => {
      const seed = m.nuc.charCodeAt(m.nuc.length - 1) + m.nuc.charCodeAt(0)
      const ev = genPromosiHistory(m, seed)
      if (ev)
        result.push({
          ...m,
          promoDate: ev.date,
          fromJab: ev.fromJab,
          toJab: ev.toJab,
        })
    })
    return result.sort((a, b) => b.promoDate.localeCompare(a.promoDate))
  }, [HC_DATA])

  const mutasiAll = useMemo(() => {
    const result: {
      m: MPData
      fromProject: string
      toProject: string
      date: string
    }[] = []
    HC_DATA.filter((_, i) => i % 4 === 0).forEach((m) => {
      const seed = m.nuc.charCodeAt(m.nuc.length - 1) + m.nuc.charCodeAt(0)
      if (seed % 4 !== 0) return
      const projs: Record<string, string[]> = {
        Jakarta: [
          "Jakarta Premium Outlets",
          "RS Siloam Semanggi",
          "Gedung Menara BCA",
          "Grand Indonesia",
        ],
        "Jawa Barat": [
          "Mall Summarecon Bekasi",
          "Trans Studio Bandung",
          "BTC Bandung",
          "RS Hermina Bekasi",
        ],
        "Jawa Tengah": [
          "Ciputra Mall Semarang",
          "DP Mall Semarang",
          "Java Mall",
          "Simpang Lima Plaza",
        ],
        "Jawa Timur": [
          "Tunjungan Plaza",
          "Galaxy Mall Surabaya",
          "Pakuwon Mall",
          "Royal Plaza",
        ],
        Sumatera: [
          "Sun Plaza Medan",
          "Transmart Medan",
          "Focal Point Mall",
          "Centre Point Mall",
        ],
        Bali: [
          "Hotel Apurva Kempinski",
          "Discovery Mall",
          "Bali Collection",
          "Lippo Mall Kuta",
        ],
      }
      const cabProjs = projs[m.cabang] || ["Project A", "Project B"]
      const fromProject = cabProjs[seed % cabProjs.length]
      const toProject =
        m.project !== fromProject
          ? m.project
          : cabProjs[(seed + 1) % cabProjs.length]
      if (fromProject === toProject) return
      const joinY = parseInt(m.joinDate.slice(0, 4))
      const joinM = parseInt(m.joinDate.slice(5, 7))
      const mutAfter = 6 + (seed % 18)
      const mutDate = new Date(joinY, joinM - 1 + mutAfter, 10)
      if (mutDate >= new Date("2026-08-05")) return
      result.push({
        m,
        fromProject,
        toProject,
        date: mutDate.toISOString().slice(0, 10),
      })
    })
    return result.sort((a, b) => b.date.localeCompare(a.date))
  }, [HC_DATA])

  const cabFilter = (list: MPData[]) =>
    selCabang === "All" ? list : list.filter((m) => m.cabang === selCabang)

  const searchResults = useMemo(() => {
    if (searchQ.length < 2) return []
    const q = searchQ.toLowerCase()
    return HC_DATA.filter(
      (m) =>
        m.nama.toLowerCase().includes(q) ||
        m.nuc.toLowerCase().includes(q) ||
        m.project.toLowerCase().includes(q),
    ).slice(0, 40)
  }, [searchQ, HC_DATA])

  const showSearch = searchQ.length >= 2

  const jabCounts = useMemo(() => {
    const base =
      selCabang === "All"
        ? aktifAll
        : aktifAll.filter((m) => m.cabang === selCabang)
    const map: Partial<Record<Jabatan, number>> = {}
    base.forEach((m) => {
      map[m.jabatan] = (map[m.jabatan] || 0) + 1
    })
    return (Object.entries(map) as [Jabatan, number][]).sort(
      (a, b) => b[1] - a[1],
    )
  }, [aktifAll, selCabang])

  const totalAktif = useMemo(
    () =>
      selCabang === "All"
        ? aktifAll.length
        : aktifAll.filter((m) => m.cabang === selCabang).length,
    [aktifAll, selCabang],
  )

  // Turnover calculations — must be before any early return (Rules of Hooks)
  const turnoverData = useMemo(() => {
    return HC_CABANG.map((cab) => {
      const cabMP = HC_DATA.filter((m) => m.cabang === cab)
      const resignInPeriod = cabMP.filter(
        (m) =>
          m.status === "resign" &&
          m.resignDate &&
          filterByPeriodDate(m.resignDate, period),
      )
      const totalInCab = cabMP.length
      const pct =
        totalInCab > 0 ? (resignInPeriod.length / totalInCab) * 100 : 0
      const projs: Record<string, string[]> = {
        Jakarta: [
          "Jakarta Premium Outlets",
          "RS Siloam Semanggi",
          "Gedung Menara BCA",
          "Grand Indonesia",
        ],
        "Jawa Barat": [
          "Mall Summarecon Bekasi",
          "Trans Studio Bandung",
          "BTC Bandung",
          "RS Hermina Bekasi",
        ],
        "Jawa Tengah": [
          "Ciputra Mall Semarang",
          "DP Mall Semarang",
          "Java Mall",
          "Simpang Lima Plaza",
        ],
        "Jawa Timur": [
          "Tunjungan Plaza",
          "Galaxy Mall Surabaya",
          "Pakuwon Mall",
          "Royal Plaza",
        ],
        Sumatera: [
          "Sun Plaza Medan",
          "Transmart Medan",
          "Focal Point Mall",
          "Centre Point Mall",
        ],
        Bali: [
          "Hotel Apurva Kempinski",
          "Discovery Mall",
          "Bali Collection",
          "Lippo Mall Kuta",
        ],
      }
      const projList = projs[cab] || []
      const projectData = projList.map((proj) => {
        const projMP = cabMP.filter((m) => m.project === proj)
        const projResign = projMP.filter(
          (m) =>
            m.status === "resign" &&
            m.resignDate &&
            filterByPeriodDate(m.resignDate, period),
        )
        const projTotal =
          cabMP.length > 0
            ? Math.max(
                projMP.length,
                Math.round(cabMP.length / projList.length),
              )
            : 0
        const projPct =
          projTotal > 0 ? (projResign.length / projTotal) * 100 : 0
        return {
          proj,
          resignCount: projResign.length,
          total: projTotal,
          pct: projPct,
          resignedMPs: projResign,
        }
      })
      return {
        cab,
        resignCount: resignInPeriod.length,
        total: totalInCab,
        pct,
        color: CABANG_COLOR[cab] ?? ORANGE,
        projectData,
      }
    })
  }, [HC_DATA, period])

  const totalResignNational = turnoverData.reduce(
    (s, r) => s + r.resignCount,
    0,
  )
  const totalMPNational = HC_DATA.length
  const nasionalPct =
    totalMPNational > 0 ? (totalResignNational / totalMPNational) * 100 : 0

  // Early return after all hooks
  if (detailMP)
    return (
      <MPDetail
        m={detailMP}
        onBack={() => setDetailMP(null)}
        T={T}
        allMP={HC_DATA}
      />
    )

  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  const newcomerList = filterByPeriod(
    cabFilter(newcAll),
    period,
    "joinDate",
  ).slice(0, 50)
  const resignList = filterByPeriod(
    cabFilter(resignAll),
    period,
    "resignDate",
  ).slice(0, 50)
  const promosiList = promotedAll
    .filter((m) => selCabang === "All" || m.cabang === selCabang)
    .filter((m) => filterByPeriodDate(m.promoDate, period))
    .slice(0, 50)

  const mutasiFiltered = mutasiAll.filter((x) => {
    const cabMatch = mutasiSelCabang === "All" || x.m.cabang === mutasiSelCabang
    const dateMatch = filterByPeriodDate(x.date, period)
    return cabMatch && dateMatch
  })

  const TABS: {
    key: SectionTab
    label: string
    count: number | string
    color: string
    Icon: any
  }[] = [
    {
      key: "overview",
      label: "Overview",
      count: totalAktif,
      color: PURPLE,
      Icon: PeopleAltRoundedIcon,
    },
    {
      key: "newcomer",
      label: "New Comers",
      count: newcomerList.length,
      color: GREEN,
      Icon: PersonAddRoundedIcon,
    },
    {
      key: "resign",
      label: "Resign",
      count: resignList.length,
      color: RED,
      Icon: PersonOffRoundedIcon,
    },
    {
      key: "promosi",
      label: "Promosi",
      count: promosiList.length,
      color: ORANGE,
      Icon: EmojiEventsRoundedIcon,
    },
    {
      key: "mutasi",
      label: "Mutasi",
      count: mutasiFiltered.length,
      color: BLUE,
      Icon: SwapHorizRoundedIcon,
    },
    {
      key: "turnover",
      label: "Turnover",
      count: `${nasionalPct.toFixed(1)}%`,
      color: RED,
      Icon: TrendingDownRoundedIcon,
    },
    {
      key: "vacancy",
      label: "Vacancy",
      count: VACANCY_REQUESTS.filter((r) => r.status === "open").length,
      color: ORANGE,
      Icon: GroupAddRoundedIcon,
    },
  ]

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
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-0">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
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
                People Pulse
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Human Capital · National
              </p>
            </div>
            <div
              className="rounded-xl px-2.5 py-1"
              style={{ background: `${PURPLE}18` }}
            >
              <span
                style={{
                  color: PURPLE,
                  fontSize: 12,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                {aktifAll.length.toLocaleString()} MP
              </span>
            </div>
          </div>

          {/* Search */}
          <div
            className="flex items-center gap-2 rounded-xl px-3 py-2 mb-3"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
            <input
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Cari nama, NUC, atau project…"
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: T.text,
                fontSize: 12,
                fontFamily: FPOP,
              }}
            />
            {searchQ && (
              <button onClick={() => setSearchQ("")}>
                <CloseRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
              </button>
            )}
          </div>

          {/* Cabang filter chips */}
          {!showSearch && (
            <div
              className="flex gap-1.5 overflow-x-auto pb-2"
              style={{ scrollbarWidth: "none" }}
            >
              {["All", ...HC_CABANG].map((c) => (
                <button
                  key={c}
                  onClick={() => setSelCabang(c)}
                  className="flex-shrink-0 px-2.5 py-1 rounded-full transition-all"
                  style={
                    selCabang === c
                      ? {
                          background:
                            c === "All" ? PURPLE : (CABANG_COLOR[c] ?? PURPLE),
                          color: "white",
                        }
                      : {
                          background: T.inputBg,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  <span style={{ fontSize: 10, fontWeight: 800 }}>
                    {c.replace("Jawa ", "J.")}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Section tabs — scrollable */}
          {!showSearch && (
            <div
              className="flex gap-0 overflow-x-auto border-b"
              style={{ borderColor: T.divider, scrollbarWidth: "none" }}
            >
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className="flex-shrink-0 flex flex-col items-center gap-0.5 py-2 px-3 transition-all"
                  style={{
                    borderBottom:
                      tab === t.key
                        ? `2px solid ${t.color}`
                        : "2px solid transparent",
                    minWidth: 52,
                  }}
                >
                  <span
                    style={{
                      color: tab === t.key ? t.color : T.textFaint,
                      fontSize: 8,
                      fontWeight: 900,
                    }}
                  >
                    {t.label}
                  </span>
                  <span
                    style={{
                      color: tab === t.key ? t.color : T.textFaint,
                      fontSize: 11,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    {typeof t.count === "number"
                      ? t.count.toLocaleString()
                      : t.count}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Search results */}
        {showSearch && (
          <div className="px-4 pt-3 pb-8 flex flex-col gap-1.5">
            <p style={{ color: T.textFaint, fontSize: 11, marginBottom: 4 }}>
              {searchResults.length} hasil untuk "{searchQ}"
            </p>
            {searchResults.map((m) => (
              <MPRow
                key={m.nuc}
                m={m}
                onTap={() => setDetailMP(m)}
                T={T}
                accentColor={
                  m.status === "newcomer"
                    ? GREEN
                    : m.status === "resign"
                      ? RED
                      : undefined
                }
              />
            ))}
          </div>
        )}

        {/* Overview tab */}
        {!showSearch && tab === "overview" && (
          <div className="px-4 pt-3 pb-8 flex flex-col gap-3">
            <div className="rounded-2xl p-3" style={card}>
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 12,
                  marginBottom: 8,
                }}
              >
                By Branch
              </p>
              {(() => {
                const cabRows = HC_CABANG.map((cab) => ({
                  cab,
                  color: CABANG_COLOR[cab] ?? ORANGE,
                  total: (selCabang === "All"
                    ? aktifAll
                    : aktifAll.filter((m) => m.cabang === selCabang)
                  ).filter((m) => m.cabang === cab).length,
                })).filter((r) => selCabang === "All" || r.cab === selCabang)
                const maxT = Math.max(...cabRows.map((r) => r.total), 1)
                return cabRows.map((r) => (
                  <div key={r.cab} className="flex items-center gap-2 mb-1.5">
                    <span
                      style={{
                        color: r.color,
                        fontWeight: 800,
                        fontSize: 9,
                        width: 56,
                        flexShrink: 0,
                      }}
                    >
                      {r.cab.replace("Jawa ", "J.")}
                    </span>
                    <div
                      className="flex-1 rounded-full overflow-hidden"
                      style={{ height: 7, background: T.trackColor }}
                    >
                      <div
                        style={{
                          width: `${Math.round((r.total / maxT) * 100)}%`,
                          height: "100%",
                          background: r.color,
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 11,
                        fontFamily: FPOP,
                        width: 32,
                        textAlign: "right",
                        flexShrink: 0,
                      }}
                    >
                      {r.total}
                    </span>
                  </div>
                ))
              })()}
            </div>

            {/* Jabatan chart */}
            <div className="rounded-2xl p-3" style={card}>
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 12,
                  marginBottom: 8,
                }}
              >
                Komposisi Jabatan
              </p>
              {(() => {
                const maxV = Math.max(...jabCounts.map((j) => j[1]), 1)
                const svgW = 318,
                  svgH = 100,
                  padL = 36,
                  padB = 20,
                  padT = 12,
                  padR = 4
                const chartW = svgW - padL - padR,
                  chartH = svgH - padT - padB
                const bw = Math.floor(chartW / jabCounts.length) - 3
                const yTicks = [0, Math.round(maxV / 2), maxV]
                return (
                  <svg
                    width={svgW}
                    height={svgH}
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    style={{ overflow: "visible" }}
                  >
                    {yTicks.map((v, i) => {
                      const y = padT + chartH - Math.round((v / maxV) * chartH)
                      return (
                        <g key={`yt-${i}`}>
                          <line
                            x1={padL - 2}
                            y1={y}
                            x2={svgW - padR}
                            y2={y}
                            stroke={T.divider}
                            strokeWidth={1}
                            strokeDasharray={i > 0 ? "3,3" : "none"}
                          />
                          <text
                            x={padL - 4}
                            y={y + 3}
                            textAnchor="end"
                            fontSize={7}
                            fill={T.textFaint}
                            fontWeight={600}
                          >
                            {v.toLocaleString()}
                          </text>
                        </g>
                      )
                    })}
                    {jabCounts.map(([jab, val], i) => {
                      const bh = Math.max(2, Math.round((val / maxV) * chartH))
                      const x = padL + i * (chartW / jabCounts.length) + 1,
                        y = padT + chartH - bh
                      const col = JAB_CFG[jab]?.bg ?? ORANGE
                      return (
                        <g key={`jb-${i}`}>
                          <rect
                            x={x}
                            y={y}
                            width={bw}
                            height={bh}
                            rx={3}
                            fill={col}
                            fillOpacity={0.9}
                          />
                          <text
                            x={x + bw / 2}
                            y={y - 3}
                            textAnchor="middle"
                            fontSize={8}
                            fill={T.text}
                            fontWeight={800}
                          >
                            {val}
                          </text>
                          <text
                            x={x + bw / 2}
                            y={svgH - padB + 12}
                            textAnchor="middle"
                            fontSize={7}
                            fill={T.textFaint}
                            fontWeight={700}
                          >
                            {jab === "CS Senior Cleaner"
                              ? "CSS"
                              : jab === "Team Leader"
                                ? "TL"
                                : jab === "Chief SPV"
                                  ? "CSPV"
                                  : jab}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                )
              })()}
            </div>

            {/* Summary stat cards — clickable */}
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  label: "New Comers",
                  val: cabFilter(newcAll).length,
                  color: GREEN,
                  goTab: "newcomer" as SectionTab,
                },
                {
                  label: "Resign",
                  val: cabFilter(resignAll).length,
                  color: RED,
                  goTab: "resign" as SectionTab,
                },
                {
                  label: "Promosi",
                  val: promosiList.length,
                  color: ORANGE,
                  goTab: "promosi" as SectionTab,
                },
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => setTab(s.goTab)}
                  className="rounded-xl p-2.5 text-center transition-all active:opacity-70"
                  style={card}
                >
                  <p
                    style={{
                      color: s.color,
                      fontWeight: 900,
                      fontSize: 18,
                      fontFamily: FPOP,
                    }}
                  >
                    {s.val}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>{s.label}</p>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  label: "Mutasi",
                  val: mutasiAll.length,
                  color: BLUE,
                  goTab: "mutasi" as SectionTab,
                },
                {
                  label: "Turnover",
                  val: `${nasionalPct.toFixed(1)}%`,
                  color: RED,
                  goTab: "turnover" as SectionTab,
                },
                {
                  label: "Vacancy",
                  val: VACANCY_REQUESTS.filter((r) => r.status === "open")
                    .length,
                  color: ORANGE,
                  goTab: "vacancy" as SectionTab,
                },
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => setTab(s.goTab)}
                  className="rounded-xl p-2.5 text-center transition-all active:opacity-70"
                  style={card}
                >
                  <p
                    style={{
                      color: s.color,
                      fontWeight: 900,
                      fontSize: 18,
                      fontFamily: FPOP,
                    }}
                  >
                    {s.val}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>{s.label}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Period filter bar — shown for newcomer/resign/promosi/mutasi/turnover */}
        {!showSearch &&
          (tab === "newcomer" ||
            tab === "resign" ||
            tab === "promosi" ||
            tab === "mutasi" ||
            tab === "turnover") && (
            <div className="flex gap-1.5 px-4 pt-3 pb-0">
              {(["bulan", "3bulan", "tahun"] as Period[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className="px-3 py-1 rounded-full transition-all"
                  style={
                    period === p
                      ? { background: PURPLE, color: "white" }
                      : {
                          background: T.inputBg,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  <span style={{ fontSize: 10, fontWeight: 800 }}>
                    {PERIOD_LABELS[p]}
                  </span>
                </button>
              ))}
            </div>
          )}

        {/* New Comers tab */}
        {!showSearch && tab === "newcomer" && (
          <div className="px-4 pt-2 pb-8 flex flex-col gap-1.5">
            <p style={{ color: T.textFaint, fontSize: 11, marginBottom: 2 }}>
              {newcomerList.length} new comers ·{" "}
              {PERIOD_LABELS[period].toLowerCase()}
            </p>
            {newcomerList.length === 0 && (
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 12,
                  textAlign: "center",
                  marginTop: 32,
                }}
              >
                Tidak ada data
              </p>
            )}
            {newcomerList.map((m) => (
              <MPRow
                key={m.nuc}
                m={m}
                onTap={() => setDetailMP(m)}
                T={T}
                accentColor={GREEN}
              />
            ))}
          </div>
        )}

        {/* Resign tab */}
        {!showSearch && tab === "resign" && (
          <div className="px-4 pt-2 pb-8 flex flex-col gap-1.5">
            <p style={{ color: T.textFaint, fontSize: 11, marginBottom: 2 }}>
              {resignList.length} resign · {PERIOD_LABELS[period].toLowerCase()}
            </p>
            {resignList.length === 0 && (
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 12,
                  textAlign: "center",
                  marginTop: 32,
                }}
              >
                Tidak ada data
              </p>
            )}
            {resignList.map((m) => (
              <MPRow
                key={m.nuc}
                m={m}
                onTap={() => setDetailMP(m)}
                T={T}
                accentColor={RED}
              />
            ))}
          </div>
        )}

        {/* Promosi tab */}
        {!showSearch && tab === "promosi" && (
          <div className="px-4 pt-2 pb-8 flex flex-col gap-1.5">
            <p style={{ color: T.textFaint, fontSize: 11, marginBottom: 2 }}>
              {promosiList.length} promosi ·{" "}
              {PERIOD_LABELS[period].toLowerCase()}
            </p>
            {promosiList.length === 0 && (
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 12,
                  textAlign: "center",
                  marginTop: 32,
                }}
              >
                Tidak ada data
              </p>
            )}
            {promosiList.map((m, i) => (
              <button
                key={m.nuc + i}
                onClick={() => setDetailMP(m)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left active:opacity-70 transition-all"
                style={{ background: T.card, border: `1px solid ${ORANGE}25` }}
              >
                <MPAvatar jabatan={m.jabatan} nuc={m.nuc} size={38} />
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 800,
                      fontSize: 12,
                      fontFamily: FPOP,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {m.nama}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span
                      style={{ color: ORANGE, fontSize: 9, fontWeight: 800 }}
                    >
                      {m.fromJab} → {m.toJab}
                    </span>
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>{m.project}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                  <span
                    style={{
                      color: ORANGE,
                      fontSize: 9,
                      fontWeight: 800,
                      background: `${ORANGE}15`,
                      padding: "1px 5px",
                      borderRadius: 4,
                    }}
                  >
                    {m.promoDate}
                  </span>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 12, color: T.textFaint }}
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Mutasi tab */}
        {!showSearch && tab === "mutasi" && (
          <div className="px-4 pt-2 pb-8 flex flex-col gap-2">
            {/* Cabang filter for mutasi */}
            <div
              className="flex gap-1.5 overflow-x-auto pb-1"
              style={{ scrollbarWidth: "none" }}
            >
              {["All", ...HC_CABANG].map((c) => (
                <button
                  key={c}
                  onClick={() => setMutasiSelCabang(c)}
                  className="flex-shrink-0 px-2.5 py-1 rounded-full transition-all"
                  style={
                    mutasiSelCabang === c
                      ? {
                          background:
                            c === "All" ? BLUE : (CABANG_COLOR[c] ?? BLUE),
                          color: "white",
                        }
                      : {
                          background: T.inputBg,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  <span style={{ fontSize: 10, fontWeight: 800 }}>
                    {c.replace("Jawa ", "J.")}
                  </span>
                </button>
              ))}
            </div>
            <p style={{ color: T.textFaint, fontSize: 11 }}>
              {mutasiFiltered.length} mutasi ·{" "}
              {PERIOD_LABELS[period].toLowerCase()}
            </p>
            {mutasiFiltered.length === 0 && (
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 12,
                  textAlign: "center",
                  marginTop: 24,
                }}
              >
                Tidak ada data
              </p>
            )}
            {mutasiFiltered.slice(0, 60).map((x, i) => (
              <button
                key={x.m.nuc + i}
                onClick={() => setDetailMP(x.m)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left active:opacity-70 transition-all"
                style={{ background: T.card, border: `1px solid ${BLUE}20` }}
              >
                <MPAvatar jabatan={x.m.jabatan} nuc={x.m.nuc} size={38} />
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 800,
                      fontSize: 12,
                      fontFamily: FPOP,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {x.m.nama}
                  </p>
                  <JabTag jabatan={x.m.jabatan} />
                  <div className="flex items-center gap-1 mt-0.5">
                    <span
                      style={{
                        color: BLUE,
                        fontSize: 9,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {x.fromProject} → {x.toProject}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                  <span style={{ color: T.textFaint, fontSize: 8 }}>
                    {x.m.cabang.replace("Jawa ", "J.")}
                  </span>
                  <span
                    style={{
                      color: BLUE,
                      fontSize: 8,
                      fontWeight: 800,
                      background: `${BLUE}15`,
                      padding: "1px 5px",
                      borderRadius: 4,
                    }}
                  >
                    {x.date}
                  </span>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 12, color: T.textFaint }}
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Vacancy Requests tab */}
        {!showSearch && tab === "vacancy" && <VacancyTab T={T} />}

        {/* Turnover tab */}
        {!showSearch && tab === "turnover" && (
          <div className="px-4 pt-2 pb-8 flex flex-col gap-3">
            {/* Breadcrumb */}
            {turnoverLevel !== "nasional" && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setTurnoverLevel("nasional")
                    setTurnoverSelCabang(null)
                  }}
                  style={{ color: PURPLE, fontSize: 11, fontWeight: 800 }}
                >
                  National
                </button>
                {turnoverLevel === "proyek" && turnoverSelCabang && (
                  <>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 12, color: T.textFaint }}
                    />
                    <button
                      onClick={() => setTurnoverLevel("cabang")}
                      style={{ color: PURPLE, fontSize: 11, fontWeight: 800 }}
                    >
                      {turnoverSelCabang}
                    </button>
                  </>
                )}
                <ChevronRightRoundedIcon
                  sx={{ fontSize: 12, color: T.textFaint }}
                />
                <span style={{ color: T.text, fontSize: 11, fontWeight: 800 }}>
                  {turnoverLevel === "cabang"
                    ? "By Branch"
                    : turnoverSelCabang || ""}
                </span>
              </div>
            )}

            {/* National view */}
            {turnoverLevel === "nasional" && (
              <>
                <div
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: `${RED}10`,
                    border: `1px solid ${RED}30`,
                  }}
                >
                  <p
                    style={{
                      color: RED,
                      fontWeight: 900,
                      fontSize: 40,
                      fontFamily: FPOP,
                    }}
                  >
                    {nasionalPct.toFixed(1)}%
                  </p>
                  <p
                    style={{ color: T.textSub, fontSize: 12, fontWeight: 700 }}
                  >
                    Turnover Rate · {PERIOD_LABELS[period]}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 11, marginTop: 4 }}>
                    {totalResignNational} resign / {totalMPNational} total MP
                  </p>
                </div>
                <button
                  onClick={() => setTurnoverLevel("cabang")}
                  className="rounded-xl px-4 py-2.5 flex items-center justify-between transition-all"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <span
                    style={{ color: T.text, fontSize: 12, fontWeight: 800 }}
                  >
                    View By Branch
                  </span>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 18, color: T.textFaint }}
                  />
                </button>
                {/* Cabang summary mini */}
                {turnoverData.map((r) => (
                  <div
                    key={r.cab}
                    className="flex items-center gap-2 rounded-xl px-3 py-2"
                    style={{
                      background: T.card,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: r.color }}
                    />
                    <span
                      style={{
                        color: T.text,
                        fontSize: 11,
                        fontWeight: 700,
                        flex: 1,
                      }}
                    >
                      {r.cab.replace("Jawa ", "J.")}
                    </span>
                    <span
                      style={{
                        color: r.pct > 10 ? RED : r.pct > 5 ? ORANGE : GREEN,
                        fontSize: 11,
                        fontWeight: 900,
                      }}
                    >
                      {r.pct.toFixed(1)}%
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 9 }}>
                      {r.resignCount}/{r.total}
                    </span>
                  </div>
                ))}
              </>
            )}

            {/* By Branch view */}
            {turnoverLevel === "cabang" && (
              <div className="flex flex-col gap-2">
                {turnoverData.map((r) => {
                  const maxCount = Math.max(
                    ...turnoverData.map((x) => x.resignCount),
                    1,
                  )
                  return (
                    <button
                      key={r.cab}
                      onClick={() => {
                        setTurnoverSelCabang(r.cab)
                        setTurnoverLevel("proyek")
                      }}
                      className="w-full rounded-xl px-3 py-3 text-left active:opacity-70 transition-all"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: r.color }}
                          />
                          <span
                            style={{
                              color: T.text,
                              fontSize: 12,
                              fontWeight: 800,
                            }}
                          >
                            {r.cab}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span style={{ color: T.textFaint, fontSize: 10 }}>
                            {r.resignCount}/{r.total}
                          </span>
                          <span
                            style={{
                              color:
                                r.pct > 10 ? RED : r.pct > 5 ? ORANGE : GREEN,
                              fontSize: 13,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {r.pct.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <div
                        className="rounded-full overflow-hidden"
                        style={{ height: 6, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${Math.round((r.resignCount / maxCount) * 100)}%`,
                            height: "100%",
                            background:
                              r.pct > 10 ? RED : r.pct > 5 ? ORANGE : GREEN,
                            borderRadius: 9999,
                          }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            )}

            {/* Per Project view */}
            {turnoverLevel === "proyek" && turnoverSelCabang && (
              <div className="flex flex-col gap-2">
                {(
                  turnoverData.find((r) => r.cab === turnoverSelCabang)
                    ?.projectData || []
                ).map((pd) => {
                  const pctColor =
                    pd.pct > 10 ? RED : pd.pct > 5 ? ORANGE : GREEN
                  return (
                    <button
                      key={pd.proj}
                      onClick={() => setDetailMP(pd.resignedMPs[0] || null)}
                      className="w-full rounded-xl px-3 py-2.5 text-left active:opacity-70 transition-all"
                      style={{
                        background: T.card,
                        border: `1px solid ${pctColor}25`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          style={{
                            color: T.text,
                            fontSize: 11,
                            fontWeight: 800,
                            flex: 1,
                            marginRight: 8,
                          }}
                        >
                          {pd.proj}
                        </span>
                        <span
                          style={{
                            color: pctColor,
                            fontSize: 13,
                            fontWeight: 900,
                            fontFamily: FPOP,
                            flexShrink: 0,
                          }}
                        >
                          {pd.pct.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span style={{ color: T.textFaint, fontSize: 9 }}>
                          {pd.resignCount} resign / {pd.total} total
                        </span>
                        <span
                          style={{
                            color: pctColor,
                            fontSize: 8,
                            fontWeight: 800,
                            background: `${pctColor}15`,
                            padding: "1px 5px",
                            borderRadius: 4,
                          }}
                        >
                          {pd.pct > 10 ? "High" : pd.pct > 5 ? "Medium" : "Low"}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
