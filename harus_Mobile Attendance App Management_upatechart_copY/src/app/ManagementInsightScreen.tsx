import { useState, useMemo, useEffect } from "react"
import { useTheme, ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"
import { HC_DATA, photoFromName, photoFromNuc, type MPData } from "./appData"
import { MPDetail } from "./PeoplePulseScreen"
import {
  MGMT_TEAM,
  MGMT_LEVEL_SHORT,
  CABANG_COLOR,
  MANAGER_PROJECTS,
  genMgmtActivitiesForMember,
  REAL_PROJECT_DIRECTORY,
  projectBranch,
  type MgmtMember,
} from "./MgmtScreen"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded"
import WarningRoundedIcon from "@mui/icons-material/WarningRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded"
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import HourglassEmptyRoundedIcon from "@mui/icons-material/HourglassEmptyRounded"
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded"
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded"
import EmailRoundedIcon from "@mui/icons-material/EmailRounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"
import StarRoundedIcon from "@mui/icons-material/StarRounded"
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded"
import FamilyRestroomRoundedIcon from "@mui/icons-material/FamilyRestroomRounded"
import ContactPhoneRoundedIcon from "@mui/icons-material/ContactPhoneRounded"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded"
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded"
import TrendingDownRoundedIcon from "@mui/icons-material/TrendingDownRounded"
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded"
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded"
import ForumRoundedIcon from "@mui/icons-material/ForumRounded"
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded"
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded"
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded"
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded"

// ── Types ─────────────────────────────────────────────────────────────────────
interface Mgr {
  name: string
  phone: string
}
type PropType = "Mall" | "Office" | "Hotel/Apt" | "Hospital" | "Industry" | "Resort" | "BUMN"

interface Proj {
  id: string
  name: string
  branch: string
  manpower: number
  present: number
  late: number
  notIn: number
  periodicUploaded: number
  periodicTotal: number
  lastVisitDate: string
  fm: Mgr
  om: Mgr
  gm: Mgr
  pt: PropType
}
type Period = "today" | "week" | "month"

// ── Helpers ───────────────────────────────────────────────────────────────────
const BRANCHES = [
  "Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Sumatera",
  "Bali",
  "RRA",
]
const TODAY = "2026-09-30"

function attendPct(p: Proj) {
  return Math.round(((p.present + p.late) / p.manpower) * 100)
}
function attendColor(n: number) {
  return n >= 92 ? GREEN : n >= 85 ? ORANGE : RED
}
function waLink(phone: string) {
  return "62" + phone.replace(/^0/, "").replace(/[-\s]/g, "")
}

function visitCutoff(period: Period): string {
  if (period === "today") return TODAY
  if (period === "week") return "2026-09-24"
  return "2026-09-01"
}
function visitPending(p: Proj, period: Period) {
  return p.lastVisitDate < visitCutoff(period)
}

function formatDate(d: string) {
  const mo = [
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
  const [y, m, day] = d.split("-")
  return `${parseInt(day)} ${mo[parseInt(m) - 1]} ${y}`
}

// ── Projects data ─────────────────────────────────────────────────────────────
const PROJECTS: Proj[] = [
  {
    id: "p01",
    name: "Ciputra World Jakarta Estate",
    branch: "Jakarta",
    pt: "Mall",
    manpower: 400,
    present: 372,
    late: 18,
    notIn: 10,
    periodicUploaded: 48,
    periodicTotal: 48,
    lastVisitDate: "2026-09-22",
    fm: { name: "Ahmad Fauzi", phone: "0811-1001-2001" },
    om: { name: "Budi Santoso", phone: "0821-2001-3001" },
    gm: { name: "Rudi Hartono", phone: "0812-1100-2200" },
  },
  {
    id: "p02",
    name: "Sequis Tower",
    branch: "Jakarta",
    pt: "Office",
    manpower: 180,
    present: 108,
    late: 12,
    notIn: 60,
    periodicUploaded: 42,
    periodicTotal: 45,
    lastVisitDate: "2026-08-15",
    fm: { name: "Hendra Gunawan", phone: "0812-1002-2002" },
    om: { name: "Budi Santoso", phone: "0821-2001-3001" },
    gm: { name: "Rudi Hartono", phone: "0812-1100-2200" },
  },
  {
    id: "p03",
    name: "Jakarta Integrated Terminal",
    branch: "Jakarta",
    pt: "BUMN",
    manpower: 320,
    present: 298,
    late: 14,
    notIn: 8,
    periodicUploaded: 40,
    periodicTotal: 40,
    lastVisitDate: "2026-09-18",
    fm: { name: "Wahyu Pratama", phone: "0813-1003-2003" },
    om: { name: "Andi Permana", phone: "0822-2002-3002" },
    gm: { name: "Rudi Hartono", phone: "0812-1100-2200" },
  },
  {
    id: "p04",
    name: "Unilever Indonesia HO",
    branch: "Jakarta",
    pt: "Office",
    manpower: 220,
    present: 210,
    late: 6,
    notIn: 4,
    periodicUploaded: 32,
    periodicTotal: 32,
    lastVisitDate: "2026-09-25",
    fm: { name: "Nur Aini", phone: "0851-1004-2004" },
    om: { name: "Andi Permana", phone: "0822-2002-3002" },
    gm: { name: "Rudi Hartono", phone: "0812-1100-2200" },
  },
  {
    id: "p05",
    name: "Cibinong City Mall",
    branch: "Jakarta",
    pt: "Mall",
    manpower: 150,
    present: 140,
    late: 6,
    notIn: 4,
    periodicUploaded: 24,
    periodicTotal: 24,
    lastVisitDate: "2026-09-15",
    fm: { name: "Dian Permata", phone: "0812-1005-2005" },
    om: { name: "Andi Permana", phone: "0822-2002-3002" },
    gm: { name: "Rudi Hartono", phone: "0812-1100-2200" },
  },
  {
    id: "p06",
    name: "Waterpark Lippo Cikarang",
    branch: "Jawa Barat",
    pt: "Resort",
    manpower: 200,
    present: 186,
    late: 8,
    notIn: 6,
    periodicUploaded: 28,
    periodicTotal: 32,
    lastVisitDate: "2026-08-28",
    fm: { name: "Fajar Ramadhan", phone: "0813-1006-2006" },
    om: { name: "Wahyu Hidayat", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p07",
    name: "Piazza Grande Summarecon",
    branch: "Jawa Barat",
    pt: "Hotel/Apt",
    manpower: 160,
    present: 152,
    late: 5,
    notIn: 3,
    periodicUploaded: 26,
    periodicTotal: 26,
    lastVisitDate: "2026-09-20",
    fm: { name: "Lina Susanti", phone: "0812-1007-2007" },
    om: { name: "Wahyu Hidayat", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p08",
    name: "Transmart Bekasi",
    branch: "Jawa Barat",
    pt: "Mall",
    manpower: 140,
    present: 128,
    late: 6,
    notIn: 6,
    periodicUploaded: 22,
    periodicTotal: 26,
    lastVisitDate: "2026-08-20",
    fm: { name: "Dodi Setiawan", phone: "0811-1008-2008" },
    om: { name: "Wahyu Hidayat", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p09",
    name: "Transmart Setiabudi Semarang",
    branch: "Jawa Tengah",
    pt: "Mall",
    manpower: 180,
    present: 148,
    late: 8,
    notIn: 24,
    periodicUploaded: 28,
    periodicTotal: 28,
    lastVisitDate: "2026-08-30",
    fm: { name: "Agus Salim", phone: "0822-1009-2009" },
    om: { name: "Agus Prayitno", phone: "0813-2004-3004" },
    gm: { name: "Bambang Priyono", phone: "0813-3300-4400" },
  },
  {
    id: "p10",
    name: "Lippo Plaza Yogyakarta",
    branch: "Jawa Tengah",
    pt: "Mall",
    manpower: 120,
    present: 82,
    late: 6,
    notIn: 32,
    periodicUploaded: 38,
    periodicTotal: 42,
    lastVisitDate: "2026-08-10",
    fm: { name: "Eka Putri", phone: "0812-1010-2010" },
    om: { name: "Agus Prayitno", phone: "0813-2004-3004" },
    gm: { name: "Bambang Priyono", phone: "0813-3300-4400" },
  },
  {
    id: "p11",
    name: "Galaxy Mall Surabaya",
    branch: "Jawa Timur",
    pt: "Mall",
    manpower: 210,
    present: 200,
    late: 6,
    notIn: 4,
    periodicUploaded: 34,
    periodicTotal: 34,
    lastVisitDate: "2026-09-28",
    fm: { name: "Rini Kartika", phone: "0851-1011-2011" },
    om: { name: "Hadi Santoso", phone: "0822-2005-3005" },
    gm: { name: "Dedy Kusuma", phone: "0822-4400-5500" },
  },
  {
    id: "p12",
    name: "Pakuwon Mall Surabaya",
    branch: "Jawa Timur",
    pt: "Mall",
    manpower: 180,
    present: 170,
    late: 6,
    notIn: 4,
    periodicUploaded: 30,
    periodicTotal: 30,
    lastVisitDate: "2026-09-10",
    fm: { name: "Heri Kuswanto", phone: "0878-1012-2012" },
    om: { name: "Hadi Santoso", phone: "0822-2005-3005" },
    gm: { name: "Dedy Kusuma", phone: "0822-4400-5500" },
  },
  {
    id: "p13",
    name: "Transmart Pekanbaru",
    branch: "Sumatera",
    pt: "Mall",
    manpower: 150,
    present: 140,
    late: 6,
    notIn: 4,
    periodicUploaded: 22,
    periodicTotal: 22,
    lastVisitDate: "2026-09-17",
    fm: { name: "Syahril Muda", phone: "0821-1013-2013" },
    om: { name: "Irwan Fadli", phone: "0851-2006-3006" },
    gm: { name: "Ferry Gunawan", phone: "0851-5500-6600" },
  },
  {
    id: "p14",
    name: "Plaza Medan Fair",
    branch: "Sumatera",
    pt: "Mall",
    manpower: 180,
    present: 170,
    late: 6,
    notIn: 4,
    periodicUploaded: 28,
    periodicTotal: 28,
    lastVisitDate: "2026-09-22",
    fm: { name: "Rizky Ananda", phone: "0812-1014-2014" },
    om: { name: "Irwan Fadli", phone: "0851-2006-3006" },
    gm: { name: "Ferry Gunawan", phone: "0851-5500-6600" },
  },
  {
    id: "p15",
    name: "Bali Collection Nusa Dua",
    branch: "Bali",
    pt: "Resort",
    manpower: 120,
    present: 116,
    late: 3,
    notIn: 1,
    periodicUploaded: 20,
    periodicTotal: 20,
    lastVisitDate: "2026-09-30",
    fm: { name: "Komang Ayu", phone: "0878-1015-2015" },
    om: { name: "Wayan Suta", phone: "0878-2007-3007" },
    gm: { name: "I Made Wirawan", phone: "0878-6600-7700" },
  },
  {
    id: "p16",
    name: "Kuta Beach Walk",
    branch: "Bali",
    pt: "Mall",
    manpower: 90,
    present: 86,
    late: 3,
    notIn: 1,
    periodicUploaded: 16,
    periodicTotal: 16,
    lastVisitDate: "2026-09-26",
    fm: { name: "Ni Luh Putu", phone: "0812-1016-2016" },
    om: { name: "Wayan Suta", phone: "0878-2007-3007" },
    gm: { name: "I Made Wirawan", phone: "0878-6600-7700" },
  },
  {
    id: "p17",
    name: "Mandalika Resort Area",
    branch: "RRA",
    pt: "Resort",
    manpower: 100,
    present: 74,
    late: 8,
    notIn: 18,
    periodicUploaded: 18,
    periodicTotal: 22,
    lastVisitDate: "2026-08-05",
    fm: { name: "Bambang Reza", phone: "0822-1017-2017" },
    om: { name: "Zulkifli Hasan", phone: "0813-2008-3008" },
    gm: { name: "Ahmad Taufiq", phone: "0812-7700-8800" },
  },
  {
    id: "p18",
    name: "Lombok City Center",
    branch: "RRA",
    pt: "Mall",
    manpower: 80,
    present: 73,
    late: 5,
    notIn: 2,
    periodicUploaded: 14,
    periodicTotal: 14,
    lastVisitDate: "2026-08-18",
    fm: { name: "Yusuf Malik", phone: "0821-1018-2018" },
    om: { name: "Zulkifli Hasan", phone: "0813-2008-3008" },
    gm: { name: "Ahmad Taufiq", phone: "0812-7700-8800" },
  },
]

// ── WA icon ───────────────────────────────────────────────────────────────────
const WA_ICON = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

// ── Contact sheet ─────────────────────────────────────────────────────────────
function ContactSheet({
  p,
  onClose,
  T,
}: {
  p: Proj
  onClose: () => void
  T: any
}) {
  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="rounded-t-3xl"
        style={{ background: T.card }}
        onClick={(e) => e.stopPropagation()}
      >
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
        <div
          className="flex items-center justify-between px-5 pt-1 pb-3"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              Management Contacts
            </p>
            <p style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}>
              {p.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
          </button>
        </div>
        <div className="px-5 pt-1 pb-8">
          {[
            { role: "Field Manager", mgr: p.fm, c: BLUE },
            { role: "Operations Manager", mgr: p.om, c: PURPLE },
            { role: "General Manager", mgr: p.gm, c: ORANGE },
          ].map((row, i, arr) => (
            <div
              key={row.role}
              className="flex items-center gap-3 py-3"
              style={{
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${row.c}15` }}
              >
                <EngineeringRoundedIcon sx={{ fontSize: 16, color: row.c }} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                  }}
                >
                  {row.role}
                </p>
                <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                  {row.mgr.name}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {row.mgr.phone}
                </p>
              </div>
              <div className="flex gap-1.5">
                <a
                  href={`tel:${row.mgr.phone}`}
                  className="flex items-center gap-1 rounded-xl active:scale-95 transition-all"
                  style={{
                    background: BLUE,
                    textDecoration: "none",
                    padding: "4px 9px",
                  }}
                >
                  <PhoneRoundedIcon sx={{ fontSize: 11, color: "white" }} />
                  <span
                    style={{ color: "white", fontWeight: 800, fontSize: 8 }}
                  >
                    Call
                  </span>
                </a>
                <a
                  href={`https://wa.me/${waLink(row.mgr.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 rounded-xl active:scale-95 transition-all"
                  style={{
                    background: "#25D366",
                    textDecoration: "none",
                    padding: "4px 9px",
                  }}
                >
                  {WA_ICON}
                  <span
                    style={{ color: "white", fontWeight: 800, fontSize: 8 }}
                  >
                    Chat
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Project Detail ─────────────────────────────────────────────────────────────
// ── Worker attendance helpers ─────────────────────────────────────────────────
const SIM_TIME = "10:00"

const WRK_FIRST = [
  "Ahmad",
  "Andi",
  "Agus",
  "Budi",
  "Bambang",
  "Cahyo",
  "Dedi",
  "Doni",
  "Eko",
  "Fajar",
  "Gilang",
  "Hendra",
  "Irwan",
  "Joko",
  "Kukuh",
  "Luki",
  "Maman",
  "Nanda",
  "Odi",
  "Putra",
  "Rahmat",
  "Sandi",
  "Tono",
  "Udin",
  "Wahyu",
  "Yoga",
  "Siti",
  "Rina",
  "Dewi",
  "Ayu",
  "Fitri",
  "Lina",
  "Maya",
  "Nani",
  "Putri",
  "Rini",
  "Ani",
  "Dian",
  "Erni",
  "Gita",
  "Hani",
]
const WRK_LAST = [
  "Santoso",
  "Wijaya",
  "Susanto",
  "Kurniawan",
  "Setiawan",
  "Handoko",
  "Pratama",
  "Wibowo",
  "Nugroho",
  "Purnomo",
  "Rahayu",
  "Hidayat",
  "Saputra",
  "Utomo",
  "Gunawan",
  "Suharto",
  "Lestari",
  "Wahyuni",
  "Kusuma",
  "Permana",
  "Prasetyo",
  "Ardianto",
  "Ramadhan",
  "Prayitno",
  "Mulyono",
  "Riyadi",
]

function wHash(pid: string, idx: number, salt: number): number {
  let h = salt
  for (const c of pid) h = (h * 31 + c.charCodeAt(0)) & 0xffffff
  return ((h * 17 + idx * 13) ^ (idx << 5)) & 0xffffff
}
function workerName(pid: string, idx: number): string {
  const h1 = wHash(pid, idx, 0xa1)
  const h2 = wHash(pid, idx, 0xb2)
  return `${WRK_FIRST[h1 % WRK_FIRST.length]} ${WRK_LAST[h2 % WRK_LAST.length]}`
}

interface ShiftStat {
  label: string
  timeRange: string
  isActive: boolean
  isDone: boolean
  total: number
  hadir: number
  terlambat: number
  alfa: number
  alfaNames: string[]
}
function genShifts(p: Proj): ShiftStat[] {
  const s1Total = Math.round(p.manpower * 0.4)
  const s2Total = Math.round(p.manpower * 0.35)
  const s3Total = p.manpower - s1Total - s2Total

  const s1Hadir = Math.min(s1Total, Math.round(p.present * 0.42))
  const s1Late = Math.min(s1Total - s1Hadir, Math.round(p.late * 0.42))
  const s1Alfa = Math.max(0, s1Total - s1Hadir - s1Late)
  const s3Hadir = Math.round(s3Total * 0.94)
  const s3Late = Math.round(s3Total * 0.03)
  const s3Alfa = Math.max(0, s3Total - s3Hadir - s3Late)

  const alfaNames: string[] = []
  for (let i = 0; i < s1Alfa; i++) alfaNames.push(workerName(p.id + "-alfa", i))

  return [
    {
      label: "Shift 1",
      timeRange: "06:00 – 14:00",
      isActive: true,
      isDone: false,
      total: s1Total,
      hadir: s1Hadir,
      terlambat: s1Late,
      alfa: s1Alfa,
      alfaNames,
    },
    {
      label: "Shift 2",
      timeRange: "14:00 – 22:00",
      isActive: false,
      isDone: false,
      total: s2Total,
      hadir: 0,
      terlambat: 0,
      alfa: 0,
      alfaNames: [],
    },
    {
      label: "Shift 3",
      timeRange: "22:00 – 06:00",
      isActive: false,
      isDone: true,
      total: s3Total,
      hadir: s3Hadir,
      terlambat: s3Late,
      alfa: s3Alfa,
      alfaNames: [],
    },
  ]
}

// ── Visit log helper ─────────────────────────────────────────────────────────
function genVisitLog(p: Proj) {
  const h = wHash(p.id, 0, 0xab1)
  const role1 = h % 3
  const mgr1 = role1 === 0 ? p.fm : role1 === 1 ? p.om : p.gm
  const lbl1 = role1 === 0 ? "FM" : role1 === 1 ? "OM" : "GM"
  const ci1h = 8 + (h % 4)
  const ci1m = (wHash(p.id, 1, 0xab2) % 6) * 10
  const co1h = ci1h + 1 + (wHash(p.id, 2, 0xab3) % 3)
  const co1m = (wHash(p.id, 3, 0xab4) % 6) * 10
  const cat = wHash(p.id, 4, 0xab5) % 3 < 2 ? "Rutin" : "Meeting"
  const pad = (n: number) => String(n).padStart(2, "0")
  return {
    mgr: mgr1,
    role: lbl1,
    cat,
    checkIn: `${pad(ci1h)}:${pad(ci1m)}`,
    checkOut: `${pad(Math.min(co1h, 17))}:${pad(co1m)}`,
  }
}

// ── Periodic Detail ───────────────────────────────────────────────────────────
const PTASK_CATS = [
  "Sweeping",
  "Mopping",
  "Glass Cleaning",
  "Toilet Deep Clean",
  "Carpet Shampooing",
  "Lobby Polishing",
  "High Dusting",
  "AC Filter Clean",
  "Stairwell Clean",
  "Drain Clean",
  "Facade Clean",
  "Escalator Clean",
  "Parking Deep Clean",
  "Window Exterior",
  "Canopy Clean",
]
const PTASK_ZONES = [
  "Basement 1 - Zona A",
  "Basement 1 - Zona B",
  "Basement 2",
  "Lobby Utama",
  "Floor 1-5",
  "Floor 6-10",
  "Tower A",
  "Tower B",
  "Outdoor",
  "Rooftop",
  "Corridor",
]
const CAL_DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]
const SEP_OFFSET = 2 // Sep 1 2026 = Tuesday

function phash(pid: string, n: number) {
  return wHash(pid + "ph", n, 0xd4)
}

function dayDot(pid: string, day: number): string | null {
  if (day > 30) return null
  if (day === 30) return ORANGE
  const r = phash(pid, day) % 10
  return r < 6 ? GREEN : r < 8 ? ORANGE : RED
}

function dayTasks(pid: string, day: number) {
  const count = 2 + (phash(pid, day) % 3)
  return Array.from({ length: count }, (_, i) => {
    const h = phash(pid, day * 100 + i)
    return {
      cat: PTASK_CATS[h % PTASK_CATS.length],
      zone: PTASK_ZONES[(h >> 4) % PTASK_ZONES.length],
      done: day < 30 ? h % 5 < 4 : i === 0,
    }
  })
}

function PeriodicDetail({
  p,
  onBack,
  T,
}: {
  p: Proj
  onBack: () => void
  T: any
}) {
  const [selDay, setSelDay] = useState(30)
  const [tab, setTab] = useState<"monthly" | "weekly">("monthly")
  const [search, setSearch] = useState("")

  const mTotal = Math.round(p.periodicTotal * 0.6)
  const mDone = Math.round(p.periodicUploaded * 0.6)
  const wTotal = p.periodicTotal - mTotal
  const wDone = p.periodicUploaded - mDone
  const oPct = Math.round((p.periodicUploaded / p.periodicTotal) * 100)
  const mPct = Math.round((mDone / mTotal) * 100)
  const wPct = Math.round((wDone / wTotal) * 100)

  const calCells: (number | null)[] = [
    ...Array(SEP_OFFSET).fill(null),
    ...Array.from({ length: 30 }, (_, i) => i + 1),
  ]

  const tasks = dayTasks(p.id, selDay)
  const doneTasks = tasks.filter((t) => t.done).length

  const tabTasks = (() => {
    const count = tab === "monthly" ? Math.min(mTotal, 12) : Math.min(wTotal, 8)
    const done = tab === "monthly" ? mDone : wDone
    return Array.from({ length: count }, (_, i) => {
      const h = phash(p.id, (tab === "monthly" ? 100 : 200) + i)
      return {
        cat: PTASK_CATS[h % PTASK_CATS.length],
        zone: PTASK_ZONES[(h >> 4) % PTASK_ZONES.length],
        done: i < done,
      }
    }).filter(
      (t) => !search || t.cat.toLowerCase().includes(search.toLowerCase()),
    )
  })()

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
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-4 flex items-center gap-3">
          <button
            onClick={onBack}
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
              }}
            >
              Rekap Pekerjaan Periodic
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {p.branch} › {p.name}
            </p>
          </div>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${BLUE}15` }}
          >
            <AssignmentTurnedInRoundedIcon sx={{ fontSize: 18, color: BLUE }} />
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-24"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-2xl mb-4"
          style={{ background: T.card }}
        >
          <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kategori pekerjaan (misal: Sweeping)..."
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: T.text,
              fontSize: 11,
              fontFamily: FPOP,
            }}
          />
        </div>

        {/* Summary */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: T.card }}>
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${ORANGE}15` }}
            >
              <WorkRoundedIcon sx={{ fontSize: 20, color: ORANGE }} />
            </div>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {p.name}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {p.id.toUpperCase()} · {p.branch}
              </p>
            </div>
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `${ORANGE}12`,
                border: `2px solid ${ORANGE}30`,
              }}
            >
              <p
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 18,
                  fontFamily: FPOP,
                }}
              >
                {oPct}%
              </p>
            </div>
          </div>
          <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 5 }}>
            Plan this month: {p.periodicTotal} tasks · Done:{" "}
            {p.periodicUploaded} tasks
          </p>
          <div
            style={{
              height: 5,
              background: T.inputBg,
              borderRadius: 3,
              overflow: "hidden",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: `${oPct}%`,
                height: "100%",
                borderRadius: 3,
                background: oPct >= 90 ? GREEN : ORANGE,
              }}
            />
          </div>
          <div className="flex gap-3">
            {[
              {
                label: "Monthly",
                pct: mPct,
                done: mDone,
                total: mTotal,
                c: PURPLE,
              },
              {
                label: "Weekly",
                pct: wPct,
                done: wDone,
                total: wTotal,
                c: BLUE,
              },
            ].map((r) => (
              <div
                key={r.label}
                className="flex-1 rounded-xl p-3 text-center"
                style={{ background: T.inputBg }}
              >
                <p
                  style={{
                    color: r.c,
                    fontWeight: 900,
                    fontSize: 20,
                    fontFamily: FPOP,
                  }}
                >
                  {r.pct}%
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>{r.label}</p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {r.done}/{r.total}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: T.card }}>
          <div className="flex items-center justify-between mb-3">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              September 2026
            </p>
            <div className="flex items-center gap-3">
              {[
                ["Done", GREEN],
                ["Partial", ORANGE],
                ["Pending", RED],
              ].map(([lbl, c]) => (
                <div key={lbl} className="flex items-center gap-1">
                  <div
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: 9999,
                      background: c as string,
                    }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 7 }}>{lbl}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              marginBottom: 3,
            }}
          >
            {CAL_DAYS.map((d) => (
              <p
                key={d}
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 700,
                  textAlign: "center",
                }}
              >
                {d}
              </p>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 2,
            }}
          >
            {calCells.map((day, idx) => {
              if (!day) return <div key={idx} />
              const dot = dayDot(p.id, day)
              const isSel = day === selDay
              const isToday = day === 30
              return (
                <button
                  key={idx}
                  onClick={() => setSelDay(day)}
                  className="flex flex-col items-center py-1 rounded-lg"
                  style={{
                    background: isSel
                      ? ORANGE
                      : isToday && !isSel
                        ? `${ORANGE}15`
                        : "none",
                    border:
                      isToday && !isSel
                        ? `1.5px solid ${ORANGE}50`
                        : "1.5px solid transparent",
                  }}
                >
                  <span
                    style={{
                      color: isSel ? "white" : T.text,
                      fontSize: 10,
                      fontWeight: isSel || isToday ? 800 : 400,
                    }}
                  >
                    {day}
                  </span>
                  {dot && (
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 9999,
                        background: isSel ? "rgba(255,255,255,0.8)" : dot,
                        marginTop: 1,
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Daily tasks */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: T.card }}>
          <div className="flex items-center justify-between mb-1">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              Pekerjaan Harian — {selDay} September
            </p>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold"
              style={{
                background: `${doneTasks === tasks.length ? GREEN : ORANGE}15`,
                color: doneTasks === tasks.length ? GREEN : ORANGE,
                fontSize: 9,
                fontWeight: 700,
              }}
            >
              {doneTasks}/{tasks.length} done
            </span>
          </div>
          {doneTasks < tasks.length && (
            <p style={{ color: ORANGE, fontSize: 9, marginBottom: 8 }}>
              ⚠ {tasks.length - doneTasks} tasks not yet done
            </p>
          )}
          {tasks.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-3 py-2.5"
              style={{
                borderBottom:
                  i < tasks.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: t.done ? `${GREEN}15` : `${RED}10` }}
              >
                {t.done ? (
                  <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                ) : (
                  <HourglassEmptyRoundedIcon
                    sx={{ fontSize: 16, color: RED }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: t.done ? T.text : RED,
                    fontWeight: 800,
                    fontSize: 12,
                  }}
                >
                  {t.cat.toUpperCase()}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {t.zone.toUpperCase()}
                </p>
              </div>
              <span
                className="rounded-full px-2 py-0.5 flex-shrink-0"
                style={{
                  background: t.done ? `${GREEN}15` : `${RED}10`,
                  color: t.done ? GREEN : RED,
                  fontSize: 9,
                  fontWeight: 700,
                }}
              >
                {t.done ? "Done" : "Pending"}
              </span>
            </div>
          ))}
        </div>

        {/* Monthly/Weekly task list (tab-driven) */}
        {tabTasks.length > 0 && (
          <div className="rounded-2xl p-4 mb-4" style={{ background: T.card }}>
            <p
              style={{
                color: T.textSub,
                fontSize: 10,
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: 10,
              }}
            >
              {tab === "monthly" ? "Monthly Tasks" : "Weekly Tasks"}
            </p>
            {tabTasks.map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2"
                style={{
                  borderBottom:
                    i < tabTasks.length - 1 ? `1px solid ${T.divider}` : "none",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 9999,
                    flexShrink: 0,
                    background: t.done ? GREEN : RED,
                    marginTop: 1,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p style={{ color: T.text, fontWeight: 700, fontSize: 11 }}>
                    {t.cat}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>{t.zone}</p>
                </div>
                <span
                  style={{
                    color: t.done ? GREEN : RED,
                    fontSize: 9,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {t.done ? "✓ Done" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom tabs */}
      <div
        className="flex-shrink-0 flex gap-2 px-4 py-3"
        style={{ background: T.card, borderTop: `1px solid ${T.divider}` }}
      >
        {(["monthly", "weekly"] as const).map((t) => {
          const active = tab === t
          const cnt =
            t === "monthly" ? `${mDone}/${mTotal}` : `${wDone}/${wTotal}`
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 rounded-2xl py-2.5"
              style={{ background: active ? PURPLE : T.inputBg }}
            >
              <p
                style={{
                  color: active ? "white" : T.textFaint,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                  textTransform: "capitalize",
                }}
              >
                {t === "monthly" ? "Monthly" : "Weekly"}
              </p>
              <p
                style={{
                  color: active ? "rgba(255,255,255,0.65)" : T.textFaint,
                  fontSize: 10,
                }}
              >
                {cnt}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

function ProjectDetail({
  p,
  period,
  onBack,
  T,
}: {
  p: Proj
  period: Period
  onBack: () => void
  T: any
}) {
  const [contactOpen, setContactOpen] = useState(false)
  const [showAllAlfa, setShowAllAlfa] = useState(false)
  const [showPeriodic, setShowPeriodic] = useState(false)

  if (showPeriodic)
    return <PeriodicDetail p={p} onBack={() => setShowPeriodic(false)} T={T} />

  const aScore = attendPct(p)
  const ac = attendColor(aScore)
  const shifts = genShifts(p)
  const perPct = Math.round((p.periodicUploaded / p.periodicTotal) * 100)
  const perPend = p.periodicTotal - p.periodicUploaded
  const isPending = visitPending(p, period)
  const periodLabel =
    period === "today"
      ? "today"
      : period === "week"
        ? "this week"
        : "this month"
  const visitLog = genVisitLog(p)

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
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-4 flex items-center gap-3">
          <button
            onClick={onBack}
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
              {p.name}
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>{p.branch}</p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Attendance */}
        <p
          style={{
            color: T.textSub,
            fontSize: 10,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            marginBottom: 8,
          }}
        >
          Attendance
        </p>
        <div
          className="rounded-2xl p-4 mb-5"
          style={{ background: T.card, border: `1.5px solid ${ac}30` }}
        >
          <p
            style={{
              color: ac,
              fontWeight: 900,
              fontSize: 40,
              fontFamily: FPOP,
              lineHeight: 1,
            }}
          >
            {aScore}%
          </p>
          <div className="flex gap-5 mt-3">
            <div>
              <p style={{ color: T.textFaint, fontSize: 9 }}>Present</p>
              <p
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                {p.present}
              </p>
            </div>
            <div>
              <p style={{ color: T.textFaint, fontSize: 9 }}>Late</p>
              <p
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                {p.late}
              </p>
            </div>
            <div>
              <p style={{ color: T.textFaint, fontSize: 9 }}>Not In</p>
              <p
                style={{
                  color: RED,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                {p.notIn}
              </p>
            </div>
          </div>

          {/* Per-shift compact table */}
          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: `1px solid ${T.divider}`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <p
                style={{
                  color: T.textSub,
                  fontSize: 8,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                }}
              >
                Hari Ini
              </p>
              <span style={{ color: ORANGE, fontSize: 8, fontWeight: 700 }}>
                {SIM_TIME} WIB
              </span>
            </div>

            {shifts.map((s, i) => (
              <div
                key={s.label}
                className="flex items-center gap-2 py-1.5"
                style={{
                  borderBottom: i < 2 ? `1px solid ${T.divider}` : "none",
                }}
              >
                <p
                  style={{
                    color: s.isActive ? ORANGE : T.textFaint,
                    fontWeight: 800,
                    fontSize: 9,
                    width: 44,
                    flexShrink: 0,
                  }}
                >
                  {s.label}
                </p>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    width: 68,
                    flexShrink: 0,
                  }}
                >
                  {s.timeRange}
                </p>
                {s.isActive || s.isDone ? (
                  <div className="flex items-center gap-2 flex-1">
                    <span
                      style={{ color: GREEN, fontSize: 8, fontWeight: 700 }}
                    >
                      ✓{s.hadir}
                    </span>
                    {s.terlambat > 0 && (
                      <span
                        style={{ color: ORANGE, fontSize: 8, fontWeight: 700 }}
                      >
                        ⏰{s.terlambat}
                      </span>
                    )}
                    {s.alfa > 0 && (
                      <span
                        style={{ color: RED, fontSize: 8, fontWeight: 800 }}
                      >
                        ✗{s.alfa} alfa
                      </span>
                    )}
                  </div>
                ) : (
                  <span style={{ color: T.textFaint, fontSize: 8, flex: 1 }}>
                    Belum mulai
                  </span>
                )}
                {s.isActive && (
                  <span
                    style={{
                      color: ORANGE,
                      fontSize: 7,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                    }}
                  >
                    LIVE
                  </span>
                )}
              </div>
            ))}

            {/* Alfa names — compact */}
            {shifts[0].alfa > 0 && (
              <div style={{ marginTop: 8 }}>
                <p
                  style={{
                    color: RED,
                    fontSize: 8,
                    fontWeight: 800,
                    marginBottom: 5,
                  }}
                >
                  Alfa S1 ({shifts[0].alfa}):
                </p>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "3px 10px" }}
                >
                  {(showAllAlfa
                    ? shifts[0].alfaNames
                    : shifts[0].alfaNames.slice(0, 10)
                  ).map((name, i) => (
                    <span key={i} style={{ color: T.textSub, fontSize: 9 }}>
                      {name}
                    </span>
                  ))}
                </div>
                {shifts[0].alfaNames.length > 10 && (
                  <button
                    onClick={() => setShowAllAlfa((a) => !a)}
                    style={{
                      color: RED,
                      fontSize: 8,
                      fontWeight: 700,
                      marginTop: 5,
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    {showAllAlfa
                      ? "▲ less"
                      : `▼ +${shifts[0].alfa - 10} lainnya`}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Periodic */}
        <p
          style={{
            color: T.textSub,
            fontSize: 10,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            marginBottom: 8,
          }}
        >
          Periodic Upload
        </p>
        <button
          onClick={() => setShowPeriodic(true)}
          className="w-full rounded-2xl p-4 mb-5 text-left active:scale-98 transition-all"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between mb-2">
            <p style={{ color: T.text, fontWeight: 800, fontSize: 14 }}>
              {p.periodicUploaded} / {p.periodicTotal} Uploaded
            </p>
            <div className="flex items-center gap-2">
              {perPend > 0 ? (
                <span style={{ color: RED, fontWeight: 700, fontSize: 11 }}>
                  {perPend} Pending
                </span>
              ) : (
                <span style={{ color: GREEN, fontWeight: 700, fontSize: 11 }}>
                  ✓ Complete
                </span>
              )}
              <ChevronRightRoundedIcon
                sx={{ fontSize: 16, color: T.textFaint }}
              />
            </div>
          </div>
          <div
            style={{
              height: 6,
              background: T.inputBg,
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${perPct}%`,
                height: "100%",
                borderRadius: 3,
                background:
                  perPct === 100 ? GREEN : perPct >= 90 ? ORANGE : RED,
              }}
            />
          </div>
        </button>

        {/* Management Visit */}
        <p
          style={{
            color: T.textSub,
            fontSize: 10,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            marginBottom: 8,
          }}
        >
          Management Visit
        </p>
        <div
          className="rounded-2xl p-4 mb-5"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          {/* Status badge */}
          {isPending ? (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl mb-4"
              style={{ background: `${RED}10` }}
            >
              <WarningRoundedIcon sx={{ fontSize: 13, color: RED }} />
              <span style={{ color: RED, fontWeight: 700, fontSize: 11 }}>
                Belum ada kunjungan {periodLabel}
              </span>
            </div>
          ) : (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl mb-4"
              style={{ background: `${GREEN}10` }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 13, color: GREEN }} />
              <span style={{ color: GREEN, fontWeight: 700, fontSize: 11 }}>
                Sudah dikunjungi {periodLabel}
              </span>
            </div>
          )}

          {/* Last visit details — visit board style */}
          <p
            style={{
              color: T.textSub,
              fontSize: 9,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            Kunjungan Terakhir
          </p>

          <div className="flex items-start gap-3">
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${BLUE}15` }}
            >
              <EngineeringRoundedIcon sx={{ fontSize: 20, color: BLUE }} />
            </div>
            <div className="flex-1 min-w-0">
              {/* Name + role */}
              <div className="flex items-center gap-2 mb-0.5">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                  }}
                >
                  {visitLog.mgr.name}
                </p>
                <span
                  className="px-1.5 py-0.5 rounded-md"
                  style={{
                    background: `${BLUE}15`,
                    color: BLUE,
                    fontSize: 8,
                    fontWeight: 800,
                  }}
                >
                  {visitLog.role}
                </span>
              </div>
              {/* Date */}
              <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 6 }}>
                📅 {formatDate(p.lastVisitDate)}
              </p>
              {/* Check-in / out */}
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Check-in
                  </p>
                  <p
                    style={{
                      color: GREEN,
                      fontWeight: 900,
                      fontSize: 14,
                      fontFamily: FPOP,
                    }}
                  >
                    {visitLog.checkIn}
                  </p>
                </div>
                <div style={{ width: 1, height: 28, background: T.divider }} />
                <div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Check-out
                  </p>
                  <p
                    style={{
                      color: ORANGE,
                      fontWeight: 900,
                      fontSize: 14,
                      fontFamily: FPOP,
                    }}
                  >
                    {visitLog.checkOut}
                  </p>
                </div>
              </div>
              {/* Category */}
              <div className="flex items-center gap-2">
                <p style={{ color: T.textFaint, fontSize: 9 }}>Kategori:</p>
                <span
                  className="px-2 py-0.5 rounded-full"
                  style={{
                    background:
                      visitLog.cat === "Rutin" ? `${GREEN}15` : `${PURPLE}15`,
                    color: visitLog.cat === "Rutin" ? GREEN : PURPLE,
                    fontSize: 9,
                    fontWeight: 800,
                  }}
                >
                  {visitLog.cat}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Responsible management */}
        <p
          style={{
            color: T.textSub,
            fontSize: 10,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            marginBottom: 8,
          }}
        >
          Responsible Management
        </p>
        <div
          className="rounded-2xl px-4 mb-5"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          {[
            { role: "Field Manager", mgr: p.fm, c: BLUE },
            { role: "Operations Manager", mgr: p.om, c: PURPLE },
            { role: "General Manager", mgr: p.gm, c: ORANGE },
          ].map((row, i, arr) => (
            <div
              key={row.role}
              className="flex items-center gap-3 py-3"
              style={{
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${row.c}15` }}
              >
                <EngineeringRoundedIcon sx={{ fontSize: 16, color: row.c }} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {row.role}
                </p>
                <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                  {row.mgr.name}
                </p>
              </div>
              <a
                href={`https://wa.me/${waLink(row.mgr.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-xl active:scale-95 transition-all"
                style={{
                  background: "#25D366",
                  textDecoration: "none",
                  padding: "5px 10px",
                }}
              >
                {WA_ICON}
                <span style={{ color: "white", fontWeight: 800, fontSize: 9 }}>
                  Chat
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {contactOpen && (
        <ContactSheet p={p} onClose={() => setContactOpen(false)} T={T} />
      )}
    </div>
  )
}

// ── Employee record helpers ───────────────────────────────────────────────────
const EMP_ROLE_LIST = [
  "Supervisor",
  "Staff",
  "Security",
  "Cleaning Service",
  "Operator",
  "Teknisi",
  "Guard",
]
interface EmpRecord {
  name: string
  role: string
  branch: string
  project: string
  pct: number
}

function genEmployeeRecords(projects: Proj[]): EmpRecord[] {
  const out: EmpRecord[] = []
  for (const p of projects) {
    const count = Math.min(10, p.manpower)
    for (let i = 0; i < count; i++) {
      const h = wHash(p.id, i + 10, 0xee1)
      const name = workerName(p.id, (h >> 2) % 120)
      const role = EMP_ROLE_LIST[h % EMP_ROLE_LIST.length]
      const pct = (h % 13) * 8
      out.push({ name, role, branch: p.branch, project: p.name, pct })
    }
  }
  return out.sort((a, b) => a.pct - b.pct)
}

// ── Employee profile helpers ──────────────────────────────────────────────────
interface EmpProfileData extends EmpRecord {
  empId: string
  email: string
  joined: string
  phone: string
  rating: number
  ratingCount: number
  ktpUploaded: boolean
  famCardUploaded: boolean
  emergencyName: string
  emergencyRelation: string
  emergencyPhone: string
}

const BRANCH_PFX: Record<string, string> = {
  Jakarta: "JKT",
  "Jawa Barat": "JBR",
  "Jawa Tengah": "JTH",
  "Jawa Timur": "JTM",
  Sumatera: "SUM",
  Bali: "BAL",
  RRA: "RRA",
}
const RELATIONS = ["Parent", "Spouse", "Sibling", "Relative"]

function genEmpProfile(e: EmpRecord): EmpProfileData {
  const h = (n: number, s: number) => wHash(e.name, n, s)
  const pfx = BRANCH_PFX[e.branch] || "NUC"
  const empId = `${pfx}-${String(1000 + (h(0, 0xaf1) % 9000)).padStart(4, "0")}`
  const nameParts = e.name.toLowerCase().split(" ")
  const email = nameParts.join(".") + "@carefast.id"
  const year = 2022 + (h(1, 0xaf2) % 3)
  const month = String(1 + (h(2, 0xaf3) % 12)).padStart(2, "0")
  const day = String(1 + (h(3, 0xaf4) % 28)).padStart(2, "0")
  const joined = `${year}-${month}-${day}`
  const rating = (35 + (h(4, 0xaf5) % 15)) / 10
  const ratingCount = 5 + (h(5, 0xaf6) % 30)
  const ktpUploaded = h(6, 0xaf7) % 4 < 3
  const famCardUploaded = h(7, 0xaf8) % 3 < 2
  const emergencyName = workerName(e.name, h(8, 0xaf9) % 60)
  const emergencyRelation = RELATIONS[h(9, 0xafa) % RELATIONS.length]
  const p1 = String(1000 + (h(10, 0xafb) % 9000))
  const p2 = String(1000 + (h(11, 0xafc) % 9000))
  const emergencyPhone = `0821-${p1}-${p2}`
  const pa = String(800 + (h(30, 0xdd1) % 200))
  const pb = String(1000 + (h(31, 0xdd2) % 9000))
  const pc = String(1000 + (h(32, 0xdd3) % 9000))
  const phone = `0${pa}-${pb}-${pc}`
  return {
    ...e,
    empId,
    email,
    joined,
    phone,
    rating,
    ratingCount,
    ktpUploaded,
    famCardUploaded,
    emergencyName,
    emergencyRelation,
    emergencyPhone,
  }
}

// ── Employee Profile Screen ───────────────────────────────────────────────────
function EmployeeProfileScreen({
  emp,
  onBack,
  T,
}: {
  emp: EmpRecord
  onBack: () => void
  T: any
}) {
  const [tab, setTab] = useState<"info" | "attendance" | "career">("info")
  const p = useMemo(() => genEmpProfile(emp), [emp])
  const h = (n: number, s: number) => wHash(emp.name, n, s)
  // attendance stats
  const totalDays = 185 + (h(20, 0xcc1) % 32)
  const onTime = Math.round(totalDays * (0.78 + emp.pct / 1000))
  const late = Math.round(totalDays * (0.03 + (h(21, 0xcc2) % 10) / 100))
  const leave = Math.max(0, totalDays - onTime - late)
  const isCheckedIn = h(22, 0xcc3) % 3 > 0
  const shiftLabel = ["Shift Morning", "Shift Afternoon", "Shift Night"][
    h(23, 0xcc4) % 3
  ]
  const stCol = isCheckedIn ? GREEN : RED

  const TAB_ITEMS = [
    { key: "info", label: "Info & Docs" },
    { key: "attendance", label: "Attendance" },
    { key: "career", label: "Career" },
  ] as const

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header strip */}
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-4">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center mb-4"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          {/* Name row */}
          <div className="flex items-start gap-4">
            <div
              className="rounded-2xl overflow-hidden flex-shrink-0"
              style={{
                width: 72,
                height: 72,
                border: `2px solid ${ORANGE}35`,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={photoFromName(emp.name)}
                alt={emp.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 18,
                  fontFamily: FPOP,
                  lineHeight: 1.2,
                }}
              >
                {emp.name}
              </p>
              <p style={{ fontSize: 12, marginTop: 3 }}>
                <span style={{ color: PURPLE, fontWeight: 800 }}>
                  {p.empId}
                </span>
                <span style={{ color: T.textFaint }}> · {emp.role}</span>
              </p>
              <p style={{ color: T.textFaint, fontSize: 11, marginTop: 2 }}>
                {emp.branch} · {emp.project}
              </p>
            </div>
            <div
              className="flex-shrink-0 rounded-2xl px-3 py-2 flex flex-col items-center"
              style={{
                background: T.inputBg,
                border: `1.5px solid ${T.cardBorder}`,
              }}
            >
              <div className="flex items-center gap-1">
                <StarRoundedIcon sx={{ fontSize: 14, color: "#F59E0B" }} />
                <span
                  style={{
                    color: "#F59E0B",
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  {p.rating.toFixed(1)}
                </span>
              </div>
              <span style={{ color: T.textFaint, fontSize: 8 }}>
                {p.ratingCount} ratings
              </span>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-2 mt-4">
            {TAB_ITEMS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="flex-1 py-2 rounded-2xl transition-all"
                style={
                  tab === t.key
                    ? { background: PURPLE, color: "white" }
                    : { background: T.inputBg, color: T.textFaint }
                }
              >
                <span
                  style={{ fontWeight: 800, fontSize: 11, fontFamily: FPOP }}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-4"
        style={{ scrollbarWidth: "none" }}
      >
        {tab === "info" && (
          <>
            {/* Employee info card */}
            <div
              className="rounded-2xl p-4 flex flex-col gap-3"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <div className="flex items-center gap-3">
                <BadgeRoundedIcon sx={{ fontSize: 18, color: PURPLE }} />
                <p style={{ color: T.text, fontSize: 13, fontWeight: 700 }}>
                  {p.empId}{" "}
                  <span style={{ color: T.textFaint, fontWeight: 400 }}>
                    · {emp.role}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <WorkRoundedIcon sx={{ fontSize: 18, color: T.textFaint }} />
                <p style={{ color: T.text, fontSize: 13 }}>
                  {emp.branch} · {emp.project}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <CalendarMonthRoundedIcon
                  sx={{ fontSize: 18, color: T.textFaint }}
                />
                <p style={{ color: T.text, fontSize: 13 }}>Joined {p.joined}</p>
              </div>
              <div className="flex items-center gap-3">
                <EmailRoundedIcon sx={{ fontSize: 18, color: T.textFaint }} />
                <p style={{ color: T.text, fontSize: 13, flex: 1 }}>
                  {p.email}
                </p>
              </div>
              <div
                className="flex items-center gap-3"
                style={{ borderTop: `1px solid ${T.divider}`, paddingTop: 10 }}
              >
                <WhatsAppIcon sx={{ fontSize: 18, color: "#25D366" }} />
                <p style={{ color: T.text, fontSize: 13, flex: 1 }}>
                  {p.phone}
                </p>
                <a
                  href={"https://wa.me/62" + p.phone.slice(1).replace(/-/g, "")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#25D366",
                    textDecoration: "none",
                    borderRadius: 20,
                    padding: "5px 12px",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    flexShrink: 0,
                  }}
                >
                  <WhatsAppIcon sx={{ fontSize: 13, color: "white" }} />
                  <span
                    style={{ color: "white", fontWeight: 800, fontSize: 11 }}
                  >
                    Chat
                  </span>
                </a>
              </div>
            </div>

            {/* Documents */}
            <div>
              <p
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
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
                {[
                  {
                    label: "ID Card (KTP)",
                    icon: (
                      <ArticleRoundedIcon
                        sx={{ fontSize: 22, color: PURPLE }}
                      />
                    ),
                    ok: p.ktpUploaded,
                  },
                  {
                    label: "Family Card",
                    icon: (
                      <FamilyRestroomRoundedIcon
                        sx={{ fontSize: 22, color: PURPLE }}
                      />
                    ),
                    ok: p.famCardUploaded,
                  },
                ].map((doc, i, arr) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-3"
                    style={{
                      borderBottom:
                        i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${PURPLE}12` }}
                    >
                      {doc.icon}
                    </div>
                    <div className="flex-1">
                      <p
                        style={{ color: T.text, fontWeight: 700, fontSize: 13 }}
                      >
                        {doc.label}
                      </p>
                      <p
                        style={{
                          color: doc.ok ? GREEN : ORANGE,
                          fontSize: 11,
                          fontWeight: 600,
                          marginTop: 1,
                        }}
                      >
                        {doc.ok ? "✓ Uploaded" : "⚠ Missing"}
                      </p>
                    </div>
                    {doc.ok && (
                      <button
                        className="px-4 py-1.5 rounded-xl"
                        style={{
                          background: `${PURPLE}15`,
                          border: `1px solid ${PURPLE}30`,
                        }}
                      >
                        <span
                          style={{
                            color: PURPLE,
                            fontWeight: 800,
                            fontSize: 12,
                          }}
                        >
                          View
                        </span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contact */}
            <div>
              <p
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Emergency Contact
              </p>
              <div
                className="rounded-2xl p-4"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${RED}15`,
                      border: `1.5px solid ${RED}30`,
                    }}
                  >
                    <ContactPhoneRoundedIcon
                      sx={{ fontSize: 20, color: RED }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 14,
                          fontFamily: FPOP,
                        }}
                      >
                        {p.emergencyName}
                      </p>
                      <span
                        className="px-2 py-0.5 rounded-full"
                        style={{
                          background: `${GREEN}15`,
                          border: `1px solid ${GREEN}30`,
                        }}
                      >
                        <span
                          style={{
                            color: GREEN,
                            fontSize: 10,
                            fontWeight: 800,
                          }}
                        >
                          {p.emergencyRelation}
                        </span>
                      </span>
                    </div>
                    <p
                      style={{ color: T.textFaint, fontSize: 12, marginTop: 2 }}
                    >
                      {p.emergencyPhone}
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/62${p.emergencyPhone.replace(/^0/, "").replace(/[-\s]/g, "")}`}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl flex-shrink-0"
                    style={{ background: "#25D366", textDecoration: "none" }}
                  >
                    <WhatsAppIcon sx={{ fontSize: 16, color: "white" }} />
                    <span
                      style={{ color: "white", fontWeight: 800, fontSize: 12 }}
                    >
                      Chat
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "attendance" && (
          <div className="flex flex-col gap-3">
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{
                background: `${stCol}10`,
                border: `1px solid ${stCol}22`,
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: `${stCol}18` }}
              >
                <FingerprintRoundedIcon sx={{ fontSize: 28, color: stCol }} />
              </div>
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 15,
                    fontFamily: FPOP,
                  }}
                >
                  {isCheckedIn ? "Checked In" : "Not Checked In"}
                </p>
                <p style={{ color: T.textFaint, fontSize: 11, marginTop: 2 }}>
                  {shiftLabel} · {emp.branch}
                </p>
              </div>
            </div>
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
                  fontSize: 15,
                  fontFamily: FPOP,
                  marginBottom: 14,
                }}
              >
                Statistik 1 Tahun Terakhir
              </p>
              <div className="flex gap-2 mb-4">
                {[
                  { label: "On Time", val: onTime, color: GREEN },
                  { label: "Late", val: late, color: ORANGE },
                  { label: "Leave", val: leave, color: BLUE },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex-1 rounded-2xl py-4 flex flex-col items-center gap-1.5"
                    style={{ background: T.inputBg }}
                  >
                    <span
                      style={{
                        color: s.color,
                        fontWeight: 900,
                        fontSize: 26,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {s.val}
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 10 }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
              <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 8 }}>
                Attendance breakdown · {totalDays} working days
              </p>
              <div
                className="flex rounded-full overflow-hidden mb-3"
                style={{ height: 10 }}
              >
                <div style={{ flex: onTime, background: GREEN }} />
                <div style={{ flex: late, background: ORANGE }} />
                <div style={{ flex: leave, background: BLUE }} />
              </div>
              <div className="flex gap-4">
                {[
                  { c: GREEN, l: "On Time" },
                  { c: ORANGE, l: "Late" },
                  { c: BLUE, l: "Leave" },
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
                    <span style={{ color: T.textFaint, fontSize: 10 }}>
                      {x.l}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "career" && (
          <div className="flex-1 flex flex-col items-center justify-center py-16">
            <WorkRoundedIcon
              sx={{ fontSize: 48, color: T.textFaint, opacity: 0.3 }}
            />
            <p style={{ color: T.textFaint, fontSize: 14, marginTop: 12 }}>
              Career history coming soon
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Employee Attendance Detail ────────────────────────────────────────────────
function EmployeeAttendanceDetail({
  projects,
  onBack,
  onEmployee,
  T,
}: {
  projects: Proj[]
  onBack: () => void
  onEmployee: (e: EmpRecord) => void
  T: any
}) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState("")
  const records = useMemo(() => genEmployeeRecords(projects), [projects])
  const shown = useMemo(
    () =>
      search
        ? records.filter((r) =>
            r.name.toLowerCase().includes(search.toLowerCase()),
          )
        : records,
    [records, search],
  )

  function closeSearch() {
    setSearchOpen(false)
    setSearch("")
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
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <button
                onClick={closeSearch}
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: T.inputBg }}
              >
                <CloseRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
              </button>
              <div
                className="flex-1 flex items-center gap-2 px-3 rounded-xl"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee name..."
                  autoFocus
                  className="flex-1 py-2.5 bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 12, fontFamily: FPOP }}
                />
                {search && (
                  <button onClick={() => setSearch("")}>
                    <CloseRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: T.inputBg }}
              >
                <ChevronLeftRoundedIcon
                  sx={{ fontSize: 22, color: T.textSub }}
                />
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
                  Employee Attendance
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {shown.length} employees
                </p>
              </div>
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: T.inputBg }}
              >
                <SearchRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* List */}
      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {shown.map((e, i) => {
          const ec = e.pct === 0 ? RED : e.pct < 50 ? ORANGE : GREEN
          const proj =
            e.project.length > 24 ? e.project.slice(0, 24) + "…" : e.project
          return (
            <button
              key={i}
              onClick={() => onEmployee(e)}
              className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
              style={{
                borderBottom: `1px solid ${T.divider}`,
                background: i % 2 === 0 ? T.bg : T.card,
              }}
            >
              <span
                style={{
                  color: T.textFaint,
                  fontWeight: 900,
                  fontSize: 10,
                  width: 20,
                  flexShrink: 0,
                  textAlign: "center",
                }}
              >
                {i + 1}
              </span>
              <InitialAvatar name={e.name} size={38} />
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 13,
                    fontFamily: FPOP,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {e.name}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}>
                  <span style={{ color: PURPLE, fontWeight: 800 }}>NUC</span> ·{" "}
                  {e.role}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {e.branch} · {proj}
                </p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span
                  style={{
                    color: ec,
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: FPOP,
                  }}
                >
                  {e.pct}%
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
  )
}

// ── InitialAvatar ─────────────────────────────────────────────────────────────
function InitialAvatar({ name, size = 38 }: { name: string size?: number }) {
  const photo = photoFromName(name)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        overflow: "hidden",
        flexShrink: 0,
        border: `2px solid ${ORANGE}35`,
        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
      }}
    >
      <img
        src={photo}
        alt={name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          display: "block",
        }}
      />
    </div>
  )
}

// ── Manager record helpers ────────────────────────────────────────────────────
interface MgrRecord {
  name: string
  role: string
  branch: string
  lastVisits: number
  thisVisits: number
  total: number
}

function genManagerRecords(projects: Proj[]): MgrRecord[] {
  const seen = new Set<string>()
  const out: MgrRecord[] = []
  for (const p of projects) {
    const mgrs = [
      { name: p.fm.name, role: "Field Manager", branch: p.branch },
      { name: p.om.name, role: "Operational Manager", branch: p.branch },
      { name: p.gm.name, role: "General Manager", branch: p.branch },
    ]
    for (const m of mgrs) {
      const key = `${m.name}|${m.role}`
      if (!seen.has(key)) {
        seen.add(key)
        const h1 = wHash(m.name, 1, 0xda1)
        const h2 = wHash(m.name, 2, 0xda2)
        const total = 24
        out.push({
          ...m,
          total,
          lastVisits: 12 + (h1 % 12),
          thisVisits: h2 % 9,
        })
      }
    }
  }
  return out
}

// ── Management Achievement Detail ─────────────────────────────────────────────
function ManagementAchievementDetail({
  projects,
  onBack,
  T,
}: {
  projects: Proj[]
  onBack: () => void
  T: any
}) {
  const [search, setSearch] = useState("")
  const records = useMemo(() => genManagerRecords(projects), [projects])
  const shown = useMemo(() => {
    const base = search
      ? records.filter((r) =>
          r.name.toLowerCase().includes(search.toLowerCase()),
        )
      : records
    return [...base].sort(
      (a, b) => a.thisVisits / a.total - b.thisVisits / b.total,
    )
  }, [records, search])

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
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-2 flex items-center gap-3">
          <button
            onClick={onBack}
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
              Management Achievement
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {records.length} Active Management
            </p>
          </div>
        </div>
        {/* Search */}
        <div className="px-4 pb-3">
          <div
            className="flex items-center gap-2 px-3 rounded-2xl"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search manager name..."
              className="flex-1 py-2.5 bg-transparent outline-none"
              style={{ color: T.text, fontSize: 12, fontFamily: FPOP }}
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <CloseRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {shown.map((m, i) => {
          const lastPct = Math.round((m.lastVisits / m.total) * 100)
          const thisPct = Math.round((m.thisVisits / m.total) * 100)
          const lc = lastPct >= 80 ? GREEN : lastPct >= 60 ? ORANGE : RED
          const tc = thisPct >= 80 ? GREEN : thisPct >= 60 ? ORANGE : RED
          return (
            <div
              key={i}
              className="rounded-2xl p-4"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {/* Top: avatar + name + role */}
              <div
                className="flex items-center gap-3 pb-3 mb-3"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <InitialAvatar name={m.name} />
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 15,
                      fontFamily: FPOP,
                    }}
                  >
                    {m.name}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                    <span style={{ color: PURPLE, fontWeight: 800 }}>NUC</span>{" "}
                    · {m.role}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>{m.branch}</p>
                </div>
              </div>
              {/* Stats: Last Month | This Month */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 7,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      marginBottom: 3,
                    }}
                  >
                    LAST MONTH
                  </p>
                  <div className="flex items-end justify-between mb-1">
                    <span style={{ color: T.textFaint, fontSize: 10 }}>
                      {m.lastVisits}/{m.total}
                    </span>
                    <span
                      style={{
                        color: lc,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                      }}
                    >
                      {lastPct}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: T.inputBg,
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${lastPct}%`,
                        height: "100%",
                        background: lc,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
                <div style={{ width: 1, background: T.divider }} />
                <div className="flex-1">
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 7,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      marginBottom: 3,
                    }}
                  >
                    THIS MONTH
                  </p>
                  <div className="flex items-end justify-between mb-1">
                    <span style={{ color: T.textFaint, fontSize: 10 }}>
                      {m.thisVisits}/{m.total}
                    </span>
                    <span
                      style={{
                        color: tc,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                      }}
                    >
                      {thisPct}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: T.inputBg,
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${thisPct}%`,
                        height: "100%",
                        background: tc,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Section Detail (Attendance / Periodic / Visit full list) ─────────────────
type SectionType = "attendance" | "periodic" | "visit"

function SectionDetail({
  section,
  period,
  projects,
  onProject,
  onBack,
  T,
}: {
  section: SectionType
  period: Period
  projects: Proj[]
  onProject: (p: Proj) => void
  onBack: () => void
  T: any
}) {
  const [search, setSearch] = useState("")

  const titles: Record<SectionType, string> = {
    attendance: "Attendance — All Projects",
    periodic: "Periodic Upload",
    visit: "Management Visit",
  }

  const proj = search
    ? projects.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      )
    : projects

  // ── Header shared ───────────────────────────────────────────────────────
  const Header = () => (
    <div className="flex-shrink-0" style={{ background: T.card }}>
      <BatikBand height={12} opacity={0.85} />
      <div className="px-4 pt-3 pb-2 flex items-center gap-3">
        <button
          onClick={onBack}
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
            {titles[section]}
          </p>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            {proj.length} of {projects.length} projects
          </p>
        </div>
      </div>
      {/* Search bar */}
      <div className="px-4 pb-3">
        <div
          className="flex items-center gap-2 px-3 rounded-xl"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search project..."
            className="flex-1 py-2 bg-transparent outline-none"
            style={{ color: T.text, fontSize: 12, fontFamily: FPOP }}
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <CloseRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
            </button>
          )}
        </div>
      </div>
    </div>
  )

  // ── ATTENDANCE ──────────────────────────────────────────────────────────
  if (section === "attendance") {
    const sorted = [...proj].sort((a, b) => attendPct(a) - attendPct(b))
    return (
      <div
        style={{
          background: T.bg,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header />
        <div
          className="flex-1 overflow-y-auto pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          {sorted.map((p, i) => {
            const aScore = attendPct(p)
            const ac = attendColor(aScore)
            return (
              <button
                key={p.id}
                onClick={() => onProject(p)}
                className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                style={{
                  borderBottom: `1px solid ${T.divider}`,
                  background:
                    aScore < 85 ? `${RED}05` : i % 2 === 0 ? T.card : T.bg,
                }}
              >
                <div className="w-6 flex-shrink-0 text-center">
                  <span
                    style={{
                      color: aScore < 85 ? RED : T.textFaint,
                      fontWeight: 800,
                      fontSize: 10,
                    }}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 800,
                      fontSize: 13,
                      fontFamily: FPOP,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.name}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                    {p.branch} &nbsp;·&nbsp;
                    <span style={{ color: GREEN }}>✓{p.present}</span>&nbsp;
                    <span style={{ color: ORANGE }}>⏰{p.late}</span>&nbsp;
                    <span style={{ color: RED }}>✗{p.notIn}</span>
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <p
                    style={{
                      color: ac,
                      fontWeight: 900,
                      fontSize: 18,
                      fontFamily: FPOP,
                    }}
                  >
                    {aScore}%
                  </p>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 14, color: T.textFaint }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // ── PERIODIC ────────────────────────────────────────────────────────────
  if (section === "periodic") {
    const pending = [...proj]
      .filter((p) => p.periodicUploaded < p.periodicTotal)
      .sort(
        (a, b) =>
          a.periodicTotal -
          a.periodicUploaded -
          (b.periodicTotal - b.periodicUploaded),
      )
      .reverse()
    const complete = proj.filter((p) => p.periodicUploaded >= p.periodicTotal)

    const Row = ({ p, done }: { p: Proj done: boolean }) => {
      const pct = Math.round((p.periodicUploaded / p.periodicTotal) * 100)
      const pend = p.periodicTotal - p.periodicUploaded
      const pc = done ? GREEN : pct >= 90 ? ORANGE : RED
      return (
        <button
          onClick={() => onProject(p)}
          className="w-full text-left px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 13,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                  marginRight: 8,
                }}
              >
                {p.name}
              </p>
              <span
                style={{
                  color: pc,
                  fontWeight: 800,
                  fontSize: 10,
                  flexShrink: 0,
                }}
              >
                {done ? "✓ Done" : `${pend} pending`}
              </span>
            </div>
            <p style={{ color: T.textFaint, fontSize: 9, marginBottom: 5 }}>
              {p.branch} · {p.periodicUploaded}/{p.periodicTotal} uploaded
            </p>
            <div
              style={{
                height: 4,
                background: T.inputBg,
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: "100%",
                  background: pc,
                  borderRadius: 3,
                }}
              />
            </div>
          </div>
          <ChevronRightRoundedIcon
            sx={{
              fontSize: 14,
              color: T.textFaint,
              flexShrink: 0,
              marginLeft: 8,
            }}
          />
        </button>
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
        <Header />
        <div
          className="flex-1 overflow-y-auto pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          {pending.length > 0 && (
            <>
              <div className="px-4 py-2" style={{ background: `${RED}08` }}>
                <p style={{ color: RED, fontWeight: 900, fontSize: 11 }}>
                  ⚠ {pending.length} Pending
                </p>
              </div>
              {pending.map((p) => (
                <Row key={p.id} p={p} done={false} />
              ))}
            </>
          )}
          {complete.length > 0 && (
            <>
              <div
                className="px-4 py-2 mt-1"
                style={{ background: `${GREEN}08` }}
              >
                <p style={{ color: GREEN, fontWeight: 900, fontSize: 11 }}>
                  ✓ {complete.length} Completed
                </p>
              </div>
              {complete.map((p) => (
                <Row key={p.id} p={p} done={true} />
              ))}
            </>
          )}
        </div>
      </div>
    )
  }

  // ── VISIT ────────────────────────────────────────────────────────────────
  const notVisited = [...proj]
    .filter((p) => visitPending(p, period))
    .sort((a, b) => a.lastVisitDate.localeCompare(b.lastVisitDate))
  const visited = [...proj]
    .filter((p) => !visitPending(p, period))
    .sort((a, b) => b.lastVisitDate.localeCompare(a.lastVisitDate))

  const VisitRow = ({ p, done }: { p: Proj done: boolean }) => (
    <button
      onClick={() => onProject(p)}
      className="w-full text-left px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all"
      style={{ borderBottom: `1px solid ${T.divider}` }}
    >
      <div className="flex-1 min-w-0">
        <p
          style={{
            color: T.text,
            fontWeight: 800,
            fontSize: 13,
            fontFamily: FPOP,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {p.name}
        </p>
        <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
          {p.branch}
        </p>
        <p
          style={{
            color: done ? GREEN : ORANGE,
            fontSize: 9,
            fontWeight: 700,
            marginTop: 1,
          }}
        >
          {done ? "✓ " : "Last: "}
          {formatDate(p.lastVisitDate)}
        </p>
      </div>
      <ChevronRightRoundedIcon
        sx={{ fontSize: 14, color: T.textFaint, flexShrink: 0 }}
      />
    </button>
  )

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {notVisited.length > 0 && (
          <>
            <div className="px-4 py-2" style={{ background: `${ORANGE}08` }}>
              <p style={{ color: ORANGE, fontWeight: 900, fontSize: 11 }}>
                ⚠ {notVisited.length} Not Yet Visited
              </p>
            </div>
            {notVisited.map((p) => (
              <VisitRow key={p.id} p={p} done={false} />
            ))}
          </>
        )}
        {visited.length > 0 && (
          <>
            <div
              className="px-4 py-2 mt-1"
              style={{ background: `${GREEN}08` }}
            >
              <p style={{ color: GREEN, fontWeight: 900, fontSize: 11 }}>
                ✓ {visited.length} Visited
              </p>
            </div>
            {visited.map((p) => (
              <VisitRow key={p.id} p={p} done={true} />
            ))}
          </>
        )}
      </div>
    </div>
  )
}

// ── Branch Detail ──────────────────────────────────────────────────────────────
function BranchDetail({
  branch,
  onProject,
  onBack,
  T,
}: {
  branch: string
  onProject: (p: Proj) => void
  onBack: () => void
  T: any
}) {
  const projs = PROJECTS.filter((p) => p.branch === branch)
  const sorted = [...projs].sort((a, b) => attendPct(a) - attendPct(b))
  const avgAttn = Math.round(
    projs.reduce((s, p) => s + attendPct(p), 0) / projs.length,
  )
  const attnCol = attendColor(avgAttn)
  const needAttn = projs.filter((p) => attendPct(p) < 88).length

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
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-center gap-3 mb-4">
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
                  fontSize: 17,
                  fontFamily: FPOP,
                }}
              >
                {branch}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {projs.length} projects
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Attendance", value: `${avgAttn}%`, c: attnCol },
              { label: "Projects", value: String(projs.length), c: PURPLE },
              {
                label: "Need Attention",
                value: String(needAttn),
                c: needAttn > 0 ? RED : GREEN,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-2.5 text-center"
                style={{ background: `${s.c}10` }}
              >
                <p
                  style={{
                    color: s.c,
                    fontWeight: 900,
                    fontSize: 18,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8, marginTop: 3 }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {needAttn > 0 && (
          <p
            style={{
              color: RED,
              fontSize: 9,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              marginBottom: 10,
            }}
          >
            ⚠ {needAttn} project{needAttn > 1 ? "s" : ""} need attention —
            sorted worst first
          </p>
        )}
        <div className="flex flex-col gap-2.5">
          {sorted.map((p) => {
            const aScore = attendPct(p)
            const ac = attendColor(aScore)
            return (
              <button
                key={p.id}
                onClick={() => onProject(p)}
                className="w-full text-left rounded-2xl overflow-hidden active:opacity-80 transition-all"
                style={{
                  background: T.card,
                  border: `1.5px solid ${
                    aScore < 88 ? ac + "50" : T.cardBorder
                  }`,
                }}
              >
                <div
                  style={{
                    height: 3,
                    background: `linear-gradient(90deg,${ac} 0%,${ac}55 100%)`,
                  }}
                />
                <div className="px-4 py-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.name}
                    </p>
                    <p
                      style={{ color: T.textFaint, fontSize: 10, marginTop: 2 }}
                    >
                      Present {p.present} · Late {p.late} · Not In {p.notIn}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <p
                      style={{
                        color: ac,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                      }}
                    >
                      {aScore}%
                    </p>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── People performance radar ──────────────────────────────────────────────────
type PeopleRankingMode = "attendance" | "tenure"
type AttendanceOrder = "best" | "worst"
type TenureOrder = "longest" | "newest"
type RankingPeriod = "today" | "month" | "year"

interface RankedPerson {
  person: MPData
  attendance: number
}

function personAttendance(m: MPData, period: RankingPeriod = "month"): number {
  if (period === "today") {
    if (m.absenStatus === "belum") return 0
    if (m.absenStatus === "terlambat") return 90 - (wHash(m.nuc, 4, 0xfa2) % 8)
    return 100
  }
  const salt = period === "year" ? 0xfa3 : 0xfa1
  const floor = period === "year" ? 81 : 76
  const spread = period === "year" ? 20 : 25
  const base = floor + (wHash(m.nuc, period === "year" ? 8 : 3, salt) % spread)
  if (m.absenStatus === "belum")
    return Math.min(base, period === "year" ? 89 : 84)
  if (m.absenStatus === "terlambat") return Math.min(base, 94)
  return base
}

const ACTIVE_PEOPLE: RankedPerson[] = HC_DATA.filter(
  (person) => person.status !== "resign",
).map((person) => ({ person, attendance: personAttendance(person, "month") }))

function serviceLength(joinDate: string): string {
  const start = new Date(`${joinDate}T00:00:00`)
  const end = new Date(`${TODAY}T00:00:00`)
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() -
    start.getMonth()
  if (end.getDate() < start.getDate()) months -= 1
  months = Math.max(months, 0)
  const years = Math.floor(months / 12)
  const remaining = months % 12
  if (years === 0) return `${remaining} mo`
  return remaining ? `${years} yr ${remaining} mo` : `${years} yr`
}

function earlyCheckInMinutes(person: MPData): number {
  const scheduledHour =
    person.shift === "siang" ? 14 : person.shift === "malam" ? 22 : 8
  if (person.checkInTime) {
    const [hour, minute] = person.checkInTime.split(":").map(Number)
    const difference = scheduledHour * 60 - (hour * 60 + minute)
    if (difference > 0) return difference
  }
  return 12 + (wHash(person.nuc, 6, 0xfb1) % 34)
}

function accumulatedLateMinutes(
  person: MPData,
  attendance: number,
  period: RankingPeriod,
): number {
  const seed = wHash(
    person.nuc,
    period === "today" ? 7 : period === "month" ? 8 : 9,
    0xfb2,
  )
  const attendanceGap = Math.max(100 - attendance, 1)
  if (period === "today") return 4 + attendanceGap * 2 + (seed % 18)
  if (period === "month") return 18 + attendanceGap * 14 + (seed % 75)
  return 120 + attendanceGap * 65 + (seed % 320)
}

function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`
}

function PersonRankRow({
  item,
  rank,
  total,
  metric,
  period = "month",
  T,
  onClick,
}: {
  item: RankedPerson
  rank: number
  total: number
  metric: "attendance" | "tenure"
  period?: RankingPeriod
  T: any
  onClick?: () => void
}) {
  const { person, attendance } = item
  const color = attendance >= 95 ? GREEN : attendance >= 90 ? ORANGE : RED

  if (metric === "attendance") {
    return (
      <button
        onClick={onClick}
        className="w-full flex items-center gap-2.5 px-3 py-2 text-left active:opacity-65 transition-all"
        style={{ borderBottom: `1px solid ${T.divider}` }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            overflow: "hidden",
            flexShrink: 0,
            border: `1.5px solid ${rank === 1 ? GREEN : ORANGE}35`,
          }}
        >
          <img
            src={photoFromNuc(person.nuc)}
            alt={person.nama}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p
            style={{
              color: PURPLE,
              fontWeight: 900,
              fontSize: 10.5,
              fontFamily: FPOP,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {person.nuc}
          </p>
          <p
            style={{
              color: rank <= 3 ? GREEN : RED,
              fontSize: 8.5,
              fontWeight: 750,
              marginTop: 1,
              lineHeight: 1.25,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {rank <= 3
              ? `Checked in ${earlyCheckInMinutes(person)} min before scheduled shift`
              : `Accumulated late ${durationLabel(accumulatedLateMinutes(person, attendance, period))} · ${
                  period === "today"
                    ? "today"
                    : period === "month"
                      ? "this month"
                      : "this year"
                }`}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p
            style={{
              color: rank === 1 ? ORANGE : T.text,
              fontSize: 12,
              fontWeight: 900,
              fontFamily: FPOP,
              lineHeight: 1,
            }}
          >
            Rank #{rank}
          </p>
          <p style={{ color: T.textFaint, fontSize: 7, marginTop: 2 }}>
            of {total}
          </p>
        </div>
        <ChevronRightRoundedIcon
          sx={{ fontSize: 12, color: T.textFaint, flexShrink: 0 }}
        />
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left active:opacity-65 transition-all"
      style={{ borderBottom: `1px solid ${T.divider}` }}
    >
      <div className="w-5 text-center flex-shrink-0">
        <span
          style={{
            color: rank <= 3 ? ORANGE : T.textFaint,
            fontSize: 10,
            fontWeight: 900,
          }}
        >
          {rank}
        </span>
      </div>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          overflow: "hidden",
          flexShrink: 0,
          border: `1.5px solid ${metric === "attendance" ? color : PURPLE}40`,
        }}
      >
        <img
          src={photoFromNuc(person.nuc)}
          alt={person.nama}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p
          style={{
            color: T.text,
            fontWeight: 850,
            fontSize: 11.5,
            fontFamily: FPOP,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {person.nama}
        </p>
        <p
          style={{
            color: T.textFaint,
            fontSize: 8.5,
            marginTop: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: PURPLE, fontWeight: 800 }}>{person.nuc}</span> ·{" "}
          {person.jabatan}
        </p>
        <p
          style={{
            color: T.textFaint,
            fontSize: 8.5,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {metric === "attendance"
            ? `${person.cabang} · ${person.project}`
            : `Joined ${formatDate(person.joinDate)} · ${serviceLength(person.joinDate)}`}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p
          style={{
            color: rank <= 3 ? PURPLE : T.text,
            fontSize: 13,
            fontWeight: 900,
            fontFamily: FPOP,
            lineHeight: 1,
          }}
        >
          Rank #{rank}
        </p>
        <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
          of {total} filtered
        </p>
      </div>
      <ChevronRightRoundedIcon
        sx={{ fontSize: 13, color: T.textFaint, flexShrink: 0 }}
      />
    </button>
  )
}

function PeoplePerformanceDetail({
  initialMode,
  onBack,
  T,
}: {
  initialMode: PeopleRankingMode
  onBack: () => void
  T: any
}) {
  const [mode, setMode] = useState<PeopleRankingMode>(initialMode)
  const [attendanceOrder, setAttendanceOrder] =
    useState<AttendanceOrder>("best")
  const [tenureOrder, setTenureOrder] = useState<TenureOrder>("longest")
  const [branch, setBranch] = useState("National")
  const [role, setRole] = useState("All Positions")
  const [search, setSearch] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<MPData | null>(null)
  const [rankingPeriod, setRankingPeriod] = useState<RankingPeriod>("month")

  const periodPeople = useMemo(
    () =>
      HC_DATA.filter((person) => person.status !== "resign").map((person) => ({
        person,
        attendance: personAttendance(person, rankingPeriod),
      })),
    [rankingPeriod],
  )

  const roles = useMemo(
    () => [
      "All Positions",
      ...Array.from(new Set(ACTIVE_PEOPLE.map((item) => item.person.jabatan))),
    ],
    [],
  )

  const shown = useMemo(() => {
    const scoped = periodPeople
      .filter((item) => branch === "National" || item.person.cabang === branch)
      .filter(
        (item) => role === "All Positions" || item.person.jabatan === role,
      )
      .filter(
        (item) =>
          !search ||
          item.person.nama.toLowerCase().includes(search.toLowerCase()) ||
          item.person.nuc.toLowerCase().includes(search.toLowerCase()) ||
          item.person.project.toLowerCase().includes(search.toLowerCase()),
      )

    return [...scoped].sort((a, b) => {
      if (mode === "attendance") {
        return attendanceOrder === "best"
          ? b.attendance - a.attendance
          : a.attendance - b.attendance
      }
      return tenureOrder === "longest"
        ? a.person.joinDate.localeCompare(b.person.joinDate)
        : b.person.joinDate.localeCompare(a.person.joinDate)
    })
  }, [mode, attendanceOrder, tenureOrder, branch, role, search, periodPeople])

  if (selectedPerson) {
    return (
      <MPDetail
        m={selectedPerson}
        onBack={() => setSelectedPerson(null)}
        T={T}
        allMP={HC_DATA}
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
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3">
          <div className="flex items-center gap-3 mb-3">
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
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                People Ranking
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {shown.length} active manpower
              </p>
            </div>
            <button
              onClick={() => setFiltersOpen((open) => !open)}
              aria-label={filtersOpen ? "Hide filters" : "Show filters"}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center active:scale-90 transition-all"
              style={{
                background: filtersOpen ? ORANGE : `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <FilterListRoundedIcon
                sx={{ fontSize: 18, color: filtersOpen ? "white" : ORANGE }}
              />
              {!filtersOpen &&
                (rankingPeriod !== "month" ||
                  branch !== "National" ||
                  role !== "All Positions" ||
                  search) && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
                    style={{
                      background: PURPLE,
                      border: `2px solid ${T.card}`,
                    }}
                  />
                )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mb-2.5">
            {[
              {
                key: "attendance" as const,
                label: "Attendance",
                Icon: FingerprintRoundedIcon,
              },
              {
                key: "tenure" as const,
                label: "Join Tenure",
                Icon: HistoryRoundedIcon,
              },
            ].map((item) => {
              const active = mode === item.key
              return (
                <button
                  key={item.key}
                  onClick={() => setMode(item.key)}
                  className="py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  style={{
                    background: active ? ORANGE : T.inputBg,
                    color: active ? "white" : T.textFaint,
                  }}
                >
                  <item.Icon sx={{ fontSize: 14 }} />
                  <span style={{ fontSize: 10, fontWeight: 900 }}>
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>

          {filtersOpen ? (
            <div
              className="rounded-2xl p-2.5"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <div
                className="flex items-center gap-2 px-2.5 rounded-xl mb-2.5"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, NUC, or project..."
                  className="flex-1 py-2.5 bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 11, fontFamily: FPOP }}
                />
                {search && (
                  <button onClick={() => setSearch("")}>
                    <CloseRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </button>
                )}
              </div>

              {mode === "attendance" && (
                <>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 900,
                      letterSpacing: "0.07em",
                      margin: "0 2px 6px",
                    }}
                  >
                    PERIOD
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                    {[
                      { key: "today" as const, label: "Today" },
                      { key: "month" as const, label: "Month" },
                      { key: "year" as const, label: "Year" },
                    ].map((item) => (
                      <button
                        key={item.key}
                        onClick={() => setRankingPeriod(item.key)}
                        className="py-1.5 rounded-full transition-all"
                        style={
                          rankingPeriod === item.key
                            ? { background: ORANGE, color: "white" }
                            : {
                                background: T.card,
                                color: T.textFaint,
                                border: `1px solid ${T.cardBorder}`,
                              }
                        }
                      >
                        <span style={{ fontSize: 9, fontWeight: 900 }}>
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 900,
                    letterSpacing: "0.07em",
                  }}
                >
                  SCOPE
                </span>
                {(rankingPeriod !== "month" ||
                  branch !== "National" ||
                  role !== "All Positions" ||
                  search) && (
                  <button
                    onClick={() => {
                      setRankingPeriod("month")
                      setBranch("National")
                      setRole("All Positions")
                      setSearch("")
                    }}
                  >
                    <span
                      style={{ color: ORANGE, fontSize: 8.5, fontWeight: 900 }}
                    >
                      Reset
                    </span>
                  </button>
                )}
              </div>
              <div
                className="flex gap-1.5 overflow-x-auto mb-2.5"
                style={{ scrollbarWidth: "none" }}
              >
                {["National", ...BRANCHES].map((item) => (
                  <button
                    key={item}
                    onClick={() => setBranch(item)}
                    className="flex-shrink-0 px-3 py-1.5 rounded-full"
                    style={
                      branch === item
                        ? { background: PURPLE, color: "white" }
                        : {
                            background: T.card,
                            color: T.textFaint,
                            border: `1px solid ${T.cardBorder}`,
                          }
                    }
                  >
                    <span style={{ fontSize: 9, fontWeight: 850 }}>{item}</span>
                  </button>
                ))}
              </div>

              <p
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 900,
                  letterSpacing: "0.07em",
                  margin: "0 2px 6px",
                }}
              >
                POSITION
              </p>
              <div
                className="flex gap-1.5 overflow-x-auto"
                style={{ scrollbarWidth: "none" }}
              >
                {roles.map((item) => (
                  <button
                    key={item}
                    onClick={() => setRole(item)}
                    className="flex-shrink-0 px-3 py-1.5 rounded-full"
                    style={
                      role === item
                        ? { background: ORANGE, color: "white" }
                        : {
                            background: T.card,
                            color: T.textFaint,
                            border: `1px solid ${T.cardBorder}`,
                          }
                    }
                  >
                    <span style={{ fontSize: 9, fontWeight: 850 }}>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div
        className="flex-shrink-0 px-4 py-3"
        style={{ borderBottom: `1px solid ${T.divider}` }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              style={{
                color: T.text,
                fontSize: 12,
                fontWeight: 900,
                fontFamily: FPOP,
              }}
            >
              {mode === "attendance"
                ? attendanceOrder === "best"
                  ? "Best Attendance"
                  : "Needs Attention"
                : tenureOrder === "longest"
                  ? "Longest-Serving"
                  : "Newest Joiners"}
            </p>
            <p style={{ color: T.textFaint, fontSize: 8.5 }}>
              {mode === "attendance"
                ? `${
                    rankingPeriod === "today"
                      ? "Today"
                      : rankingPeriod === "month"
                        ? "Month"
                        : "Year"
                  } · `
                : ""}
              {branch} · {role}
            </p>
          </div>
          <div className="text-right">
            <p
              style={{
                color: ORANGE,
                fontSize: 14,
                fontWeight: 900,
                fontFamily: FPOP,
              }}
            >
              {shown.length}
            </p>
            <p style={{ color: T.textFaint, fontSize: 7.5 }}>ranked manpower</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 mt-2.5">
          {mode === "attendance" ? (
            <>
              <button
                onClick={() => setAttendanceOrder("best")}
                className="py-1.5 rounded-lg"
                style={{
                  background:
                    attendanceOrder === "best" ? `${GREEN}18` : T.inputBg,
                  border: `1px solid ${
                    attendanceOrder === "best" ? GREEN + "35" : T.cardBorder
                  }`,
                }}
              >
                <span
                  style={{
                    color: attendanceOrder === "best" ? GREEN : T.textFaint,
                    fontSize: 9,
                    fontWeight: 900,
                  }}
                >
                  ↑ Best
                </span>
              </button>
              <button
                onClick={() => setAttendanceOrder("worst")}
                className="py-1.5 rounded-lg"
                style={{
                  background:
                    attendanceOrder === "worst" ? `${RED}15` : T.inputBg,
                  border: `1px solid ${
                    attendanceOrder === "worst" ? RED + "35" : T.cardBorder
                  }`,
                }}
              >
                <span
                  style={{
                    color: attendanceOrder === "worst" ? RED : T.textFaint,
                    fontSize: 9,
                    fontWeight: 900,
                  }}
                >
                  ↓ Lowest
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setTenureOrder("longest")}
                className="py-1.5 rounded-lg"
                style={{
                  background:
                    tenureOrder === "longest" ? `${PURPLE}15` : T.inputBg,
                  border: `1px solid ${
                    tenureOrder === "longest" ? PURPLE + "35" : T.cardBorder
                  }`,
                }}
              >
                <span
                  style={{
                    color: tenureOrder === "longest" ? PURPLE : T.textFaint,
                    fontSize: 9,
                    fontWeight: 900,
                  }}
                >
                  Longest Join
                </span>
              </button>
              <button
                onClick={() => setTenureOrder("newest")}
                className="py-1.5 rounded-lg"
                style={{
                  background:
                    tenureOrder === "newest" ? `${BLUE}15` : T.inputBg,
                  border: `1px solid ${
                    tenureOrder === "newest" ? BLUE + "35" : T.cardBorder
                  }`,
                }}
              >
                <span
                  style={{
                    color: tenureOrder === "newest" ? BLUE : T.textFaint,
                    fontSize: 9,
                    fontWeight: 900,
                  }}
                >
                  Latest Join
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {shown.length ? (
          shown.map((item, index) => (
            <PersonRankRow
              key={item.person.nuc}
              item={item}
              rank={
                mode === "attendance" && attendanceOrder === "worst"
                  ? shown.length - index
                  : index + 1
              }
              total={shown.length}
              metric={mode}
              period={rankingPeriod}
              T={T}
              onClick={() => setSelectedPerson(item.person)}
            />
          ))
        ) : (
          <div className="py-14 text-center">
            <SearchRoundedIcon
              sx={{ fontSize: 32, color: T.textFaint, opacity: 0.35 }}
            />
            <p style={{ color: T.textFaint, fontSize: 11, marginTop: 8 }}>
              No manpower matches these filters
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Visit Board reporting ─────────────────────────────────────────────────────
interface VisitReportProject {
  id: string
  name: string
  address: string
  zone: string
  manager: MgmtMember
}

const VISIT_REPORT_PROJECTS: VisitReportProject[] = MGMT_TEAM.flatMap(
  (manager) => {
    const projects = MANAGER_PROJECTS[manager.id] ?? []
    return projects.map((project, index) => ({
      id: `${manager.id}-${index}`,
      ...project,
      zone: `Zone ${String.fromCharCode(65 + Math.floor(index / 5))}`,
      manager,
    }))
  },
)

function visitZoneColor(zone: string) {
  const colors = [BLUE, PURPLE, TEAL, ORANGE, GREEN, RED]
  const letter = zone.replace("Zone ", "").charCodeAt(0) - 65
  return colors[Math.max(0, letter) % colors.length]
}

type VisitActivityType = "Routine" | "Inspection" | "Meeting"
type ProjectDetailSection = "visit" | "attendance"
type ProjectAttendanceType = "management" | "manpower"
const VISIT_ACTIVITY_COLOR: Record<VisitActivityType, string> = {
  Routine: "#EAB308",
  Inspection: RED,
  Meeting: GREEN,
}

// ── Manager Visited Projects Data Generator & Modal ──────────────────────────────
export interface ProjectVisitRecord {
  id: string
  date: string
  day: number
  time: string
  checkIn: string
  checkOut: string
  type: "Rutin" | "Meeting" | "Sidak"
  notes: string
  status: "Selesai"
}

export interface VisitedProjectSummary {
  name: string
  address: string
  zone: string
  totalVisits: number
  latestVisitDate: string
  types: ("Rutin" | "Meeting" | "Sidak")[]
  visits: ProjectVisitRecord[]
}

export interface ManagerMonthlyVisitsData {
  periodKey: "current" | "previous"
  periodTitle: string
  monthName: string
  totalVisits: number
  targetVisits: number
  totalProjects: number
  rutinCount: number
  meetingCount: number
  sidakCount: number
  projects: VisitedProjectSummary[]
}

function getManagerMonthlyVisits(
  manager: MgmtMember,
  period: "current" | "previous",
  currentAttendanceInfo?: {
    name: string
    day: number
    type: "Rutin" | "Meeting" | "Sidak"
    checkIn: string
    checkOut: string
  },
): ManagerMonthlyVisitsData {
  const isCurrent = period === "current"
  const monthName = isCurrent ? "November 2026" : "Oktober 2026"
  const periodTitle = isCurrent ? "Bulan Ini" : "Bulan Kemarin"
  const maxDays = isCurrent ? 28 : 31
  const targetVisits = isCurrent ? manager.monthTarget : manager.prevMonthTarget
  const totalVisits = isCurrent ? manager.monthVisits : manager.prevMonthVisits

  const branchProjects = REAL_PROJECT_DIRECTORY.filter(
    (p) => projectBranch(p) === manager.cabang,
  )
  const assignedProjects = (MANAGER_PROJECTS[manager.id] ?? []).map(
    (p) => p.name,
  )

  const projectPool = Array.from(
    new Set([
      ...(currentAttendanceInfo ? [currentAttendanceInfo.name] : []),
      manager.proyek,
      ...branchProjects,
      ...assignedProjects,
      ...REAL_PROJECT_DIRECTORY,
    ]),
  )

  const managerSeed =
    manager.id.split("").reduce((acc, c) => acc * 31 + c.charCodeAt(0), 0) +
    (isCurrent ? 77 : 193)
  const numProjects = 5 + (Math.abs(managerSeed) % 4)

  const chosenProjects: string[] = []
  if (currentAttendanceInfo && isCurrent) {
    chosenProjects.push(currentAttendanceInfo.name)
  } else {
    chosenProjects.push(manager.proyek)
  }

  for (
    let i = 0;
    chosenProjects.length < numProjects && i < projectPool.length;
    i++
  ) {
    const proj =
      projectPool[(Math.abs(managerSeed) + i * 3) % projectPool.length]
    if (!chosenProjects.includes(proj)) {
      chosenProjects.push(proj)
    }
  }

  const rutinNotes = [
    "Inspeksi kebersihan harian, pengecekan absensi manpower & kesiapan shift kerja.",
    "Monitoring area publik, kerapihan lobby utama & standar kebersihan toilet.",
    "Pemeriksaan checklist harian, stok chemical pembersih & kelengkapan alat kerja.",
    "Briefing team leader & evaluasi kepuasan tenant pada area gedung.",
    "Pengecekan kebersihan kaca facade, koridor tenant & penanganan sampah operasional.",
  ]
  const meetingNotes = [
    "Meeting koordinasi bulanan bersama Building Management & Tenant Relation.",
    "Review performa SP3, evaluasi KPI kehadiran manpower & rencana tindak lanjut.",
    "Pembahasan penambahan ruang lingkup kerja dan evaluasi periodic cleaning.",
    "Koordinasi persiapan audit operasional & evaluasi keluhan layanan gedung.",
  ]
  const sidakNotes = [
    "Sidak disiplin kehadiran, pemakaian seragam lengkap & kepatuhan APD manpower.",
    "Inspeksi mendadak kelayakan mesin operasional & kepatuhan SOP safety.",
    "Audit mendadak kebersihan area back of house & kerapihan gudang chemical.",
    "Pemeriksaan kesiapan tim shift malam & respon penanganan keluhan mendadak.",
  ]

  const projectVisitsMap: Record<string, ProjectVisitRecord[]> = {}
  chosenProjects.forEach((p) => {
    projectVisitsMap[p] = []
  })

  let visitsAssigned = 0
  const usedDays = new Set<number>()

  if (currentAttendanceInfo && isCurrent) {
    const day = currentAttendanceInfo.day
    usedDays.add(day)
    projectVisitsMap[currentAttendanceInfo.name].push({
      id: `${manager.id}-${period}-curr-${day}`,
      date: `${String(day).padStart(2, "0")}/11/2026`,
      day,
      time: `${currentAttendanceInfo.checkIn} - ${currentAttendanceInfo.checkOut}`,
      checkIn: currentAttendanceInfo.checkIn,
      checkOut: currentAttendanceInfo.checkOut,
      type: currentAttendanceInfo.type,
      notes:
        currentAttendanceInfo.type === "Rutin"
          ? rutinNotes[0]
          : currentAttendanceInfo.type === "Meeting"
            ? meetingNotes[0]
            : sidakNotes[0],
      status: "Selesai",
    })
    visitsAssigned++
  }

  let dayCounter = 1
  const visitTypesList: ("Rutin" | "Meeting" | "Sidak")[] = [
    "Rutin",
    "Rutin",
    "Meeting",
    "Rutin",
    "Sidak",
    "Meeting",
  ]

  for (let v = visitsAssigned; v < totalVisits; v++) {
    const projIndex =
      (v + (Math.abs(managerSeed) % chosenProjects.length)) %
      chosenProjects.length
    const projName = chosenProjects[projIndex]

    let day = 1 + ((dayCounter * 7 + v * 3 + Math.abs(managerSeed)) % maxDays)
    if (day > maxDays) day = (day % maxDays) + 1
    dayCounter++

    const vType =
      visitTypesList[(v + Math.abs(managerSeed)) % visitTypesList.length]
    const hourIn = 7 + ((v + Math.abs(managerSeed)) % 3)
    const minIn = (v * 11 + Math.abs(managerSeed) * 7) % 60
    const hourOut = 13 + ((v + Math.abs(managerSeed)) % 3)
    const minOut = (v * 13 + Math.abs(managerSeed) * 5) % 60

    const checkIn = `${String(hourIn).padStart(2, "0")}:${String(minIn).padStart(2, "0")}`
    const checkOut = `${String(hourOut).padStart(2, "0")}:${String(minOut).padStart(2, "0")}`

    const notePool =
      vType === "Rutin"
        ? rutinNotes
        : vType === "Meeting"
          ? meetingNotes
          : sidakNotes
    const notes = notePool[(v + Math.abs(managerSeed)) % notePool.length]

    projectVisitsMap[projName].push({
      id: `${manager.id}-${period}-${v}`,
      date: `${String(day).padStart(2, "0")}/${isCurrent ? "11" : "10"}/2026`,
      day,
      time: `${checkIn} - ${checkOut}`,
      checkIn,
      checkOut,
      type: vType,
      notes,
      status: "Selesai",
    })
  }

  let rutinCount = 0
  let meetingCount = 0
  let sidakCount = 0

  const projects: VisitedProjectSummary[] = chosenProjects
    .map((name, index) => {
      const visits = projectVisitsMap[name] || []
      visits.sort((a, b) => b.day - a.day)

      visits.forEach((v) => {
        if (v.type === "Rutin") rutinCount++
        else if (v.type === "Meeting") meetingCount++
        else if (v.type === "Sidak") sidakCount++
      })

      const types = Array.from(new Set(visits.map((v) => v.type)))
      const address = projectBranch(name)
      const zone = `Zone ${String.fromCharCode(65 + (index % 5))}`

      return {
        name,
        address,
        zone,
        totalVisits: visits.length,
        latestVisitDate:
          visits.length > 0
            ? visits[0].date
            : `${isCurrent ? "01/11/2026" : "01/10/2026"}`,
        types,
        visits,
      }
    })
    .filter((p) => p.totalVisits > 0)

  projects.sort((a, b) => {
    if (currentAttendanceInfo && a.name === currentAttendanceInfo.name)
      return -1
    if (currentAttendanceInfo && b.name === currentAttendanceInfo.name) return 1
    return b.totalVisits - a.totalVisits
  })

  return {
    periodKey: period,
    periodTitle,
    monthName,
    totalVisits,
    targetVisits,
    totalProjects: projects.length,
    rutinCount,
    meetingCount,
    sidakCount,
    projects,
  }
}

export interface UnvisitedProjectItem {
  name: string
  address: string
  zone: string
  lastVisitDate: string | null
  lastVisitMonth: string | null
  daysSinceLastVisit: number | null
  unvisitedThisMonth: boolean
  unvisitedThisYear: boolean
  priority: "Tinggi" | "Sedang" | "Normal"
  suggestedAction: string
}

function getManagerUnvisitedProjects(
  manager: MgmtMember,
  visitedThisMonthProjectNames: string[],
  visitedLastMonthProjectNames: string[],
): {
  unvisitedThisMonth: UnvisitedProjectItem[]
  unvisitedThisYear: UnvisitedProjectItem[]
  allScopeProjects: string[]
} {
  const branchProjects = REAL_PROJECT_DIRECTORY.filter(
    (p) => projectBranch(p) === manager.cabang,
  )
  const assignedProjects = (MANAGER_PROJECTS[manager.id] ?? []).map(
    (p) => p.name,
  )

  const allScopeProjects = Array.from(
    new Set([manager.proyek, ...branchProjects, ...assignedProjects]),
  )

  if (allScopeProjects.length < 14) {
    REAL_PROJECT_DIRECTORY.forEach((p) => {
      if (allScopeProjects.length < 18 && !allScopeProjects.includes(p)) {
        allScopeProjects.push(p)
      }
    })
  }

  const managerSeed = manager.id
    .split("")
    .reduce((acc, c) => acc * 31 + c.charCodeAt(0), 0)

  const notVisitedThisMonthNames = allScopeProjects.filter(
    (p) => !visitedThisMonthProjectNames.includes(p),
  )

  const unvisitedThisMonth: UnvisitedProjectItem[] = []
  const unvisitedThisYear: UnvisitedProjectItem[] = []

  notVisitedThisMonthNames.forEach((name, index) => {
    const isVisitedLastMonth = visitedLastMonthProjectNames.includes(name)
    const itemSeed = Math.abs(managerSeed + index * 17)
    const neverVisitedThisYear = !isVisitedLastMonth && itemSeed % 3 === 0

    let lastVisitDate: string | null = null
    let lastVisitMonth: string | null = null
    let daysSinceLastVisit: number | null = null

    if (!neverVisitedThisYear) {
      if (isVisitedLastMonth) {
        const day = 1 + (itemSeed % 28)
        lastVisitDate = `${String(day).padStart(2, "0")}/10/2026`
        lastVisitMonth = "Oktober 2026"
        daysSinceLastVisit = 18 + (31 - day)
      } else {
        const monthNum = 3 + (itemSeed % 6)
        const day = 1 + (itemSeed % 27)
        const monthNames = [
          "",
          "",
          "",
          "Maret",
          "April",
          "Mei",
          "Juni",
          "Juli",
          "Agustus",
          "September",
        ]
        lastVisitDate = `${String(day).padStart(2, "0")}/${String(monthNum).padStart(2, "0")}/2026`
        lastVisitMonth = `${monthNames[monthNum]} 2026`
        daysSinceLastVisit = 70 + (itemSeed % 120)
      }
    }

    const priority: "Tinggi" | "Sedang" | "Normal" = neverVisitedThisYear
      ? "Tinggi"
      : (daysSinceLastVisit ?? 0) > 60
        ? "Tinggi"
        : (daysSinceLastVisit ?? 0) > 30
          ? "Sedang"
          : "Normal"

    const suggestedAction = neverVisitedThisYear
      ? "Prioritas Utama: Belum ada kunjungan sama sekali di tahun 2026 (Segera Jadwalkan)"
      : (daysSinceLastVisit ?? 0) > 60
        ? "Perlu inspeksi berkala & evaluasi operasional (Sudah lebih dari 2 bulan)"
        : "Jadwalkan kunjungan rutin akhir bulan untuk pemenuhan target"

    const item: UnvisitedProjectItem = {
      name,
      address: projectBranch(name),
      zone: `Zone ${String.fromCharCode(65 + (index % 5))}`,
      lastVisitDate,
      lastVisitMonth,
      daysSinceLastVisit,
      unvisitedThisMonth: true,
      unvisitedThisYear: neverVisitedThisYear,
      priority,
      suggestedAction,
    }

    unvisitedThisMonth.push(item)
    if (neverVisitedThisYear) {
      unvisitedThisYear.push(item)
    }
  })

  const prioOrder = { Tinggi: 0, Sedang: 1, Normal: 2 }
  unvisitedThisMonth.sort(
    (a, b) => prioOrder[a.priority] - prioOrder[b.priority],
  )
  unvisitedThisYear.sort(
    (a, b) => prioOrder[a.priority] - prioOrder[b.priority],
  )

  return {
    unvisitedThisMonth,
    unvisitedThisYear,
    allScopeProjects,
  }
}

function ManagerProjectVisitsModal({
  manager,
  currentProjectName,
  currentAttendanceInfo,
  onClose,
  T,
}: {
  manager: MgmtMember
  currentProjectName?: string
  currentAttendanceInfo?: {
    name: string
    day: number
    type: "Rutin" | "Meeting" | "Sidak"
    checkIn: string
    checkOut: string
  }
  onClose: () => void
  T: any
}) {
  const [viewCategory, setViewCategory] = useState<"visited" | "unvisited">(
    "visited",
  )
  const [activePeriod, setActivePeriod] = useState<"current" | "previous">(
    "current",
  )
  const [unvisitedSubTab, setUnvisitedSubTab] = useState<"month" | "year">(
    "month",
  )
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] =
    useState<"ALL" | "Rutin" | "Meeting" | "Sidak">("ALL")
  const [unvisitedPrioFilter, setUnvisitedPrioFilter] =
    useState<"ALL" | "Tinggi" | "Sedang">("ALL")
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [scheduledProjects, setScheduledProjects] = useState<string[]>([])

  const currentMonthData = useMemo(
    () => getManagerMonthlyVisits(manager, "current", currentAttendanceInfo),
    [manager, currentAttendanceInfo],
  )
  const prevMonthData = useMemo(
    () => getManagerMonthlyVisits(manager, "previous", undefined),
    [manager],
  )

  const unvisitedData = useMemo(
    () =>
      getManagerUnvisitedProjects(
        manager,
        currentMonthData.projects.map((p) => p.name),
        prevMonthData.projects.map((p) => p.name),
      ),
    [manager, currentMonthData, prevMonthData],
  )

  const activeVisitedData =
    activePeriod === "current" ? currentMonthData : prevMonthData

  const filteredVisitedProjects = useMemo(() => {
    return activeVisitedData.projects.filter((project) => {
      const matchSearch =
        !search ||
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.address.toLowerCase().includes(search.toLowerCase()) ||
        project.zone.toLowerCase().includes(search.toLowerCase())
      const matchType =
        filterType === "ALL" || project.types.includes(filterType)
      return matchSearch && matchType
    })
  }, [activeVisitedData, search, filterType])

  const activeUnvisitedList =
    unvisitedSubTab === "month"
      ? unvisitedData.unvisitedThisMonth
      : unvisitedData.unvisitedThisYear

  const filteredUnvisitedProjects = useMemo(() => {
    return activeUnvisitedList.filter((project) => {
      const matchSearch =
        !search ||
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.address.toLowerCase().includes(search.toLowerCase()) ||
        project.zone.toLowerCase().includes(search.toLowerCase())
      const matchPrio =
        unvisitedPrioFilter === "ALL" ||
        project.priority === unvisitedPrioFilter
      return matchSearch && matchPrio
    })
  }, [activeUnvisitedList, search, unvisitedPrioFilter])

  useEffect(() => {
    if (
      viewCategory === "visited" &&
      filteredVisitedProjects.length > 0 &&
      (!expandedProject ||
        !filteredVisitedProjects.some((p) => p.name === expandedProject))
    ) {
      setExpandedProject(filteredVisitedProjects[0].name)
    }
  }, [activePeriod, filterType, viewCategory])

  const toggleSchedule = (projectName: string) => {
    setScheduledProjects((current) =>
      current.includes(projectName)
        ? current.filter((p) => p !== projectName)
        : [...current, projectName],
    )
  }

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="rounded-t-3xl overflow-hidden flex flex-col max-h-[92%] shadow-2xl"
        style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <BatikBand height={10} opacity={0.85} />

        {/* Drag handle */}
        <div className="flex justify-center pt-2 pb-1">
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 9999,
              background: T.divider,
            }}
          />
        </div>

        {/* Modal Header */}
        <div
          className="flex items-center gap-3 px-4 pt-1 pb-2.5"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              overflow: "hidden",
              flexShrink: 0,
              border: `2px solid ${ORANGE}40`,
            }}
          >
            <img
              src={photoFromName(manager.nama)}
              alt={manager.nama}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {manager.nama}
              </p>
              <span
                className="px-1.5 py-0.5 rounded-full flex-shrink-0"
                style={{
                  background: `${ORANGE}15`,
                  color: ORANGE,
                  fontSize: 7,
                  fontWeight: 900,
                }}
              >
                {MGMT_LEVEL_SHORT[manager.level] || manager.level}
              </span>
            </div>
            <p style={{ color: T.textFaint, fontSize: 8.5 }}>
              {manager.cabang} · Monitoring Kunjungan Project
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 16, color: T.textSub }} />
          </button>
        </div>

        {/* Instant Alert Banner (Langsung Kasih Tau) */}
        <div
          className="mx-4 mt-2 px-3 py-2 rounded-xl flex items-center justify-between"
          style={{
            background:
              viewCategory === "unvisited" ? `${RED}14` : `${ORANGE}0D`,
            border: `1px solid ${
              viewCategory === "unvisited" ? RED + "40" : ORANGE + "35"
            }`,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  viewCategory === "unvisited" ? `${RED}20` : `${ORANGE}20`,
                color: viewCategory === "unvisited" ? RED : ORANGE,
              }}
            >
              <WarningRoundedIcon sx={{ fontSize: 14 }} />
            </div>
            <div className="min-w-0">
              <p
                style={{
                  color: T.text,
                  fontSize: 9,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1.2,
                }}
              >
                Status Project Belum Dikunjungi
              </p>
              <p style={{ color: T.textSub, fontSize: 7.5 }}>
                <span style={{ color: ORANGE, fontWeight: 800 }}>
                  {unvisitedData.unvisitedThisMonth.length} belum Bulan Ini
                </span>{" "}
                ·{" "}
                <span style={{ color: RED, fontWeight: 900 }}>
                  {unvisitedData.unvisitedThisYear.length} belum Tahun Ini
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setViewCategory("unvisited")
                setUnvisitedSubTab("month")
                setSearch("")
              }}
              className="px-2 py-1 rounded-lg text-[7.5px] font-black transition-all active:scale-95"
              style={{
                background:
                  viewCategory === "unvisited" && unvisitedSubTab === "month"
                    ? ORANGE
                    : T.card,
                color:
                  viewCategory === "unvisited" && unvisitedSubTab === "month"
                    ? "white"
                    : ORANGE,
                border: `1px solid ${ORANGE}40`,
              }}
            >
              Bulan Ini ({unvisitedData.unvisitedThisMonth.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setViewCategory("unvisited")
                setUnvisitedSubTab("year")
                setSearch("")
              }}
              className="px-2 py-1 rounded-lg text-[7.5px] font-black transition-all active:scale-95"
              style={{
                background:
                  viewCategory === "unvisited" && unvisitedSubTab === "year"
                    ? RED
                    : T.card,
                color:
                  viewCategory === "unvisited" && unvisitedSubTab === "year"
                    ? "white"
                    : RED,
                border: `1px solid ${RED}40`,
              }}
            >
              Tahun Ini ({unvisitedData.unvisitedThisYear.length})
            </button>
          </div>
        </div>

        {/* Main Status Toggle (Sudah Dikunjungi vs Belum Dikunjungi) */}
        <div
          className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl mx-4 mt-2 mb-1.5"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <button
            type="button"
            onClick={() => {
              setViewCategory("visited")
              setSearch("")
            }}
            className="py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 font-black text-[10px] transition-all"
            style={{
              background:
                viewCategory === "visited"
                  ? activePeriod === "current"
                    ? ORANGE
                    : BLUE
                  : "transparent",
              color: viewCategory === "visited" ? "white" : T.textSub,
              boxShadow:
                viewCategory === "visited"
                  ? "0 2px 6px rgba(0,0,0,0.15)"
                  : "none",
            }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 14 }} />
            <span>Sudah Dikunjungi ({currentMonthData.projects.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewCategory("unvisited")
              setSearch("")
            }}
            className="py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 font-black text-[10px] transition-all"
            style={{
              background: viewCategory === "unvisited" ? RED : "transparent",
              color: viewCategory === "unvisited" ? "white" : RED,
              boxShadow:
                viewCategory === "unvisited" ? `0 2px 6px ${RED}40` : "none",
            }}
          >
            <WarningRoundedIcon sx={{ fontSize: 14 }} />
            <span>
              Belum Dikunjungi ({unvisitedData.unvisitedThisMonth.length})
            </span>
          </button>
        </div>

        {/* Sub Period Tabs */}
        {viewCategory === "visited" ? (
          <div className="grid grid-cols-2 gap-2 px-4 pt-1 pb-2">
            <button
              type="button"
              onClick={() => setActivePeriod("current")}
              className="py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: activePeriod === "current" ? ORANGE : T.inputBg,
                color: activePeriod === "current" ? "white" : T.textSub,
                border: `1px solid ${
                  activePeriod === "current" ? ORANGE : T.cardBorder
                }`,
                boxShadow:
                  activePeriod === "current" ? `0 2px 6px ${ORANGE}35` : "none",
              }}
            >
              <CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />
              <div className="text-left">
                <p className="text-[9.5px] font-black leading-tight">
                  Bulan Ini
                </p>
                <p className="text-[7px] opacity-85">
                  Nov 2026 · {currentMonthData.totalProjects} Proyek
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setActivePeriod("previous")}
              className="py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: activePeriod === "previous" ? ORANGE : T.inputBg,
                color: activePeriod === "previous" ? "white" : T.textSub,
                border: `1px solid ${
                  activePeriod === "previous" ? ORANGE : T.cardBorder
                }`,
                boxShadow:
                  activePeriod === "previous"
                    ? `0 2px 6px ${ORANGE}35`
                    : "none",
              }}
            >
              <HistoryRoundedIcon sx={{ fontSize: 15 }} />
              <div className="text-left">
                <p className="text-[9.5px] font-black leading-tight">
                  Bulan Kemarin
                </p>
                <p className="text-[7px] opacity-85">
                  Okt 2026 · {prevMonthData.totalProjects} Proyek
                </p>
              </div>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 px-4 pt-1 pb-2">
            <button
              type="button"
              onClick={() => setUnvisitedSubTab("month")}
              className="py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: unvisitedSubTab === "month" ? ORANGE : T.inputBg,
                color: unvisitedSubTab === "month" ? "white" : T.textSub,
                border: `1px solid ${
                  unvisitedSubTab === "month" ? ORANGE : T.cardBorder
                }`,
                boxShadow:
                  unvisitedSubTab === "month"
                    ? `0 2px 6px ${ORANGE}35`
                    : "none",
              }}
            >
              <CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />
              <div className="text-left">
                <p className="text-[9.5px] font-black leading-tight">
                  Belum Bulan Ini
                </p>
                <p className="text-[7px] opacity-85">
                  Nov 2026 · {unvisitedData.unvisitedThisMonth.length} Proyek
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setUnvisitedSubTab("year")}
              className="py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: unvisitedSubTab === "year" ? RED : T.inputBg,
                color: unvisitedSubTab === "year" ? "white" : T.textSub,
                border: `1px solid ${
                  unvisitedSubTab === "year" ? RED : T.cardBorder
                }`,
                boxShadow:
                  unvisitedSubTab === "year" ? `0 2px 6px ${RED}35` : "none",
              }}
            >
              <HistoryRoundedIcon sx={{ fontSize: 15 }} />
              <div className="text-left">
                <p className="text-[9.5px] font-black leading-tight">
                  Belum Tahun Ini
                </p>
                <p className="text-[7px] opacity-85">
                  Tahun 2026 · {unvisitedData.unvisitedThisYear.length} Proyek
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Summary Card */}
        {viewCategory === "visited" ? (
          <div
            className="mx-4 mb-2 p-2.5 rounded-2xl"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <div
              className="flex items-center justify-between pb-1.5 mb-1.5"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 7,
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  Total Kunjungan {activeVisitedData.periodTitle}
                </span>
                <p
                  style={{
                    color: T.text,
                    fontSize: 11.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {activeVisitedData.monthName}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="px-2 py-0.5 rounded-full"
                  style={{
                    background: `${GREEN}15`,
                    color: GREEN,
                    fontSize: 8,
                    fontWeight: 900,
                  }}
                >
                  {activeVisitedData.totalVisits} Kunjungan
                </span>
                <span
                  className="px-2 py-0.5 rounded-full"
                  style={{
                    background: `${BLUE}15`,
                    color: BLUE,
                    fontSize: 8,
                    fontWeight: 900,
                  }}
                >
                  {activeVisitedData.totalProjects} Project
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div
                className="flex items-center justify-between px-2 py-1 rounded-lg"
                style={{ background: `${GREEN}12` }}
              >
                <span
                  style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}
                >
                  Rutin
                </span>
                <span style={{ color: GREEN, fontSize: 9, fontWeight: 900 }}>
                  {activeVisitedData.rutinCount}x
                </span>
              </div>
              <div
                className="flex items-center justify-between px-2 py-1 rounded-lg"
                style={{ background: `${BLUE}12` }}
              >
                <span
                  style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}
                >
                  Meeting
                </span>
                <span style={{ color: BLUE, fontSize: 9, fontWeight: 900 }}>
                  {activeVisitedData.meetingCount}x
                </span>
              </div>
              <div
                className="flex items-center justify-between px-2 py-1 rounded-lg"
                style={{ background: `${RED}12` }}
              >
                <span
                  style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}
                >
                  Sidak
                </span>
                <span style={{ color: RED, fontSize: 9, fontWeight: 900 }}>
                  {activeVisitedData.sidakCount}x
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="mx-4 mb-2 p-2.5 rounded-2xl"
            style={{
              background:
                unvisitedSubTab === "year" ? `${RED}0C` : `${ORANGE}0A`,
              border: `1px solid ${
                unvisitedSubTab === "year" ? RED + "30" : ORANGE + "25"
              }`,
            }}
          >
            <div
              className="flex items-center justify-between pb-1.5 mb-1.5"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <div>
                <span
                  style={{
                    color: unvisitedSubTab === "year" ? RED : ORANGE,
                    fontSize: 7,
                    fontWeight: 800,
                    textTransform: "uppercase",
                  }}
                >
                  {unvisitedSubTab === "year"
                    ? "Kategori Kritis · 0 Kunjungan 2026"
                    : "Belum Ada Kunjungan Bulan Ini"}
                </span>
                <p
                  style={{
                    color: T.text,
                    fontSize: 11.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {unvisitedSubTab === "year"
                    ? "Daftar Project Belum Dikunjungi Tahun 2026"
                    : "Daftar Project Belum Dikunjungi November 2026"}
                </p>
              </div>
              <span
                className="px-2 py-0.5 rounded-full"
                style={{
                  background:
                    unvisitedSubTab === "year" ? `${RED}18` : `${ORANGE}18`,
                  color: unvisitedSubTab === "year" ? RED : ORANGE,
                  fontSize: 8,
                  fontWeight: 900,
                }}
              >
                {filteredUnvisitedProjects.length} Project
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[7.5px]">
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Scope Cabang</span>
                <p style={{ color: T.text, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.allScopeProjects.length} Project
                </p>
              </div>
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Belum Bulan Ini</span>
                <p style={{ color: ORANGE, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.unvisitedThisMonth.length} Project
                </p>
              </div>
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Belum Tahun Ini</span>
                <p style={{ color: RED, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.unvisitedThisYear.length} Project
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Row */}
        <div className="px-4 mb-2 flex items-center gap-2">
          <div
            className="flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari project..."
              className="w-full bg-transparent outline-none text-[9.5px]"
              style={{ color: T.text, fontFamily: FPOP }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{ color: T.textFaint }}
              >
                <CloseRoundedIcon sx={{ fontSize: 12 }} />
              </button>
            )}
          </div>
          {viewCategory === "visited" ? (
            <div className="flex gap-1">
              {(["ALL", "Rutin", "Meeting", "Sidak"] as const).map((type) => {
                const active = filterType === type
                const color =
                  type === "ALL"
                    ? ORANGE
                    : type === "Rutin"
                      ? GREEN
                      : type === "Meeting"
                        ? BLUE
                        : RED
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilterType(type)}
                    className="px-2 py-1.5 rounded-lg text-[7.5px] font-black transition-all"
                    style={{
                      background: active ? color : T.inputBg,
                      color: active ? "white" : T.textFaint,
                      border: `1px solid ${active ? color : T.cardBorder}`,
                    }}
                  >
                    {type === "ALL" ? "Semua" : type}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="flex gap-1">
              {(["ALL", "Tinggi", "Sedang"] as const).map((prio) => {
                const active = unvisitedPrioFilter === prio
                const color =
                  prio === "ALL"
                    ? unvisitedSubTab === "year"
                      ? RED
                      : ORANGE
                    : prio === "Tinggi"
                      ? RED
                      : ORANGE
                return (
                  <button
                    key={prio}
                    type="button"
                    onClick={() => setUnvisitedPrioFilter(prio)}
                    className="px-2 py-1.5 rounded-lg text-[7.5px] font-black transition-all"
                    style={{
                      background: active ? color : T.inputBg,
                      color: active ? "white" : T.textFaint,
                      border: `1px solid ${active ? color : T.cardBorder}`,
                    }}
                  >
                    {prio === "ALL" ? "Semua" : `Prio ${prio}`}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Project List (Scrollable) */}
        <div
          className="flex-1 overflow-y-auto px-4 pb-6 space-y-2"
          style={{ scrollbarWidth: "none" }}
        >
          {viewCategory === "visited" ? (
            filteredVisitedProjects.length === 0 ? (
              <div className="py-8 text-center">
                <WorkRoundedIcon
                  sx={{ fontSize: 28, color: T.textFaint, opacity: 0.5 }}
                />
                <p
                  style={{
                    color: T.text,
                    fontSize: 11,
                    fontWeight: 800,
                    marginTop: 4,
                  }}
                >
                  Tidak ada project ditemukan
                </p>
                <p style={{ color: T.textFaint, fontSize: 8 }}>
                  Coba ubah kata kunci pencarian atau filter tipe kunjungan.
                </p>
              </div>
            ) : (
              filteredVisitedProjects.map((project) => {
                const isExpanded = expandedProject === project.name
                const isCurrentViewed =
                  currentProjectName && project.name === currentProjectName
                return (
                  <div
                    key={project.name}
                    className="rounded-2xl overflow-hidden transition-all"
                    style={{
                      background: T.card,
                      border: isCurrentViewed
                        ? `1.5px solid ${ORANGE}`
                        : `1px solid ${T.cardBorder}`,
                    }}
                  >
                    {/* Project Header Card */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : project.name)
                      }
                      className="p-3 flex items-start gap-2.5 cursor-pointer active:opacity-85 select-none"
                      style={{
                        background: isExpanded ? `${T.inputBg}` : "transparent",
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          background: isCurrentViewed
                            ? `${ORANGE}15`
                            : `${BLUE}12`,
                          color: isCurrentViewed ? ORANGE : BLUE,
                        }}
                      >
                        <LocationOnRoundedIcon sx={{ fontSize: 16 }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p
                            style={{
                              color: T.text,
                              fontSize: 10,
                              fontWeight: 900,
                              fontFamily: FPOP,
                              lineHeight: 1.25,
                            }}
                          >
                            {project.name}
                          </p>
                          {isCurrentViewed && (
                            <span
                              className="px-1.5 py-0.2 rounded-full"
                              style={{
                                background: ORANGE,
                                color: "white",
                                fontSize: 6.5,
                                fontWeight: 900,
                              }}
                            >
                              Project Saat Ini
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span
                            className="px-1.5 py-0.5 rounded-md"
                            style={{
                              background: T.inputBg,
                              color: T.textFaint,
                              fontSize: 7,
                              fontWeight: 700,
                            }}
                          >
                            {project.address} · {project.zone}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded-md"
                            style={{
                              background: `${GREEN}15`,
                              color: GREEN,
                              fontSize: 7,
                              fontWeight: 800,
                            }}
                          >
                            {project.totalVisits}x Kunjungan
                          </span>
                          <span style={{ color: T.textFaint, fontSize: 7 }}>
                            Terakhir: {project.latestVisitDate}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0 mt-1">
                        <span
                          className="transition-transform duration-200"
                          style={{
                            transform: isExpanded
                              ? "rotate(90deg)"
                              : "rotate(0deg)",
                          }}
                        >
                          <ChevronRightRoundedIcon
                            sx={{ fontSize: 16, color: T.textFaint }}
                          />
                        </span>
                      </div>
                    </div>

                    {/* Expanded Visit History Details */}
                    {isExpanded && (
                      <div
                        className="px-3 pt-2 pb-3 space-y-2"
                        style={{
                          borderTop: `1px solid ${T.divider}`,
                          background: `${T.inputBg}50`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 7.5,
                              fontWeight: 800,
                              textTransform: "uppercase",
                            }}
                          >
                            Rincian Kunjungan ({project.visits.length})
                          </span>
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 7,
                              fontWeight: 800,
                            }}
                          >
                            ✓ Seluruhnya Selesai
                          </span>
                        </div>

                        {project.visits.map((visit) => {
                          const typeColor =
                            visit.type === "Rutin"
                              ? GREEN
                              : visit.type === "Meeting"
                                ? BLUE
                                : RED
                          return (
                            <div
                              key={visit.id}
                              className="p-2 rounded-xl"
                              style={{
                                background: T.card,
                                border: `1px solid ${T.cardBorder}`,
                              }}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className="px-1.5 py-0.5 rounded-md"
                                    style={{
                                      background: `${typeColor}15`,
                                      color: typeColor,
                                      fontSize: 7,
                                      fontWeight: 900,
                                    }}
                                  >
                                    {visit.type}
                                  </span>
                                  <span
                                    style={{
                                      color: T.text,
                                      fontSize: 8.5,
                                      fontWeight: 800,
                                    }}
                                  >
                                    {visit.date}
                                  </span>
                                </div>
                                <span
                                  className="px-1.5 py-0.2 rounded-full"
                                  style={{
                                    background: `${GREEN}12`,
                                    color: GREEN,
                                    fontSize: 6.5,
                                    fontWeight: 900,
                                  }}
                                >
                                  ✓ {visit.status}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-1.5 my-1">
                                <div
                                  className="px-1.5 py-0.8 rounded-md flex items-center justify-between"
                                  style={{ background: `${GREEN}08` }}
                                >
                                  <span
                                    style={{
                                      color: T.textFaint,
                                      fontSize: 6.5,
                                    }}
                                  >
                                    IN
                                  </span>
                                  <span
                                    style={{
                                      color: GREEN,
                                      fontSize: 8,
                                      fontWeight: 900,
                                    }}
                                  >
                                    {visit.checkIn}
                                  </span>
                                </div>
                                <div
                                  className="px-1.5 py-0.8 rounded-md flex items-center justify-between"
                                  style={{ background: `${BLUE}08` }}
                                >
                                  <span
                                    style={{
                                      color: T.textFaint,
                                      fontSize: 6.5,
                                    }}
                                  >
                                    OUT
                                  </span>
                                  <span
                                    style={{
                                      color: BLUE,
                                      fontSize: 8,
                                      fontWeight: 900,
                                    }}
                                  >
                                    {visit.checkOut}
                                  </span>
                                </div>
                              </div>

                              <p
                                style={{
                                  color: T.textSub,
                                  fontSize: 7.5,
                                  lineHeight: 1.35,
                                  marginTop: 2,
                                }}
                              >
                                {visit.notes}
                              </p>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })
            )
          ) : /* Unvisited Projects List */
            filteredUnvisitedProjects.length === 0 ? (
            <div className="py-8 text-center">
              <CheckCircleRoundedIcon
                sx={{ fontSize: 28, color: GREEN, opacity: 0.8 }}
              />
              <p
                style={{
                  color: T.text,
                  fontSize: 11,
                  fontWeight: 800,
                  marginTop: 4,
                }}
              >
                Semua project telah dikunjungi!
              </p>
              <p style={{ color: T.textFaint, fontSize: 8 }}>
                Tidak ada project yang terlewat dalam periode ini.
              </p>
            </div>
          ) : (
            filteredUnvisitedProjects.map((project) => {
              const isScheduled = scheduledProjects.includes(project.name)
              const isNever = project.unvisitedThisYear
              const statusColor = isNever ? RED : ORANGE
              return (
                <div
                  key={project.name}
                  className="rounded-2xl p-3 transition-all"
                  style={{
                    background: T.card,
                    border: `1.5px solid ${
                      isNever ? RED + "40" : T.cardBorder
                    }`,
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: `${statusColor}15`,
                        color: statusColor,
                      }}
                    >
                      <LocationOnRoundedIcon sx={{ fontSize: 16 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p
                          style={{
                            color: T.text,
                            fontSize: 10,
                            fontWeight: 900,
                            fontFamily: FPOP,
                            lineHeight: 1.25,
                          }}
                        >
                          {project.name}
                        </p>
                        <span
                          className="px-1.5 py-0.2 rounded-full"
                          style={{
                            background:
                              project.priority === "Tinggi"
                                ? `${RED}18`
                                : `${ORANGE}18`,
                            color: project.priority === "Tinggi" ? RED : ORANGE,
                            fontSize: 6.5,
                            fontWeight: 900,
                          }}
                        >
                          Prioritas {project.priority}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span
                          className="px-1.5 py-0.5 rounded-md"
                          style={{
                            background: T.inputBg,
                            color: T.textFaint,
                            fontSize: 7,
                            fontWeight: 700,
                          }}
                        >
                          {project.address} · {project.zone}
                        </span>
                        {isNever ? (
                          <span
                            className="px-1.5 py-0.5 rounded-md"
                            style={{
                              background: `${RED}15`,
                              color: RED,
                              fontSize: 7,
                              fontWeight: 900,
                            }}
                          >
                            🚨 0 Kunjungan di Tahun 2026
                          </span>
                        ) : (
                          <span
                            className="px-1.5 py-0.5 rounded-md"
                            style={{
                              background: `${ORANGE}15`,
                              color: ORANGE,
                              fontSize: 7,
                              fontWeight: 800,
                            }}
                          >
                            Terakhir: {project.lastVisitDate} (
                            {project.lastVisitMonth})
                          </span>
                        )}
                      </div>

                      {/* Note / Suggested Action */}
                      <div
                        className="mt-2 p-2 rounded-xl flex items-start gap-1.5"
                        style={{
                          background: isNever ? `${RED}08` : T.inputBg,
                          border: `1px solid ${
                            isNever ? RED + "25" : T.divider
                          }`,
                        }}
                      >
                        <span style={{ fontSize: 9 }}>💡</span>
                        <p
                          style={{
                            color: isNever ? RED : T.textSub,
                            fontSize: 7.5,
                            lineHeight: 1.35,
                            fontWeight: isNever ? 700 : 500,
                          }}
                        >
                          {project.suggestedAction}
                        </p>
                      </div>

                      {/* Action Bar */}
                      <div
                        className="flex items-center justify-between mt-2 pt-1.5"
                        style={{ borderTop: `1px solid ${T.divider}` }}
                      >
                        <span style={{ color: T.textFaint, fontSize: 7 }}>
                          {isNever
                            ? "Belum pernah dikunjungi"
                            : `${project.daysSinceLastVisit} hari sejak kunjungan terakhir`}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSchedule(project.name)}
                          className="px-2.5 py-1 rounded-xl text-[7.5px] font-black transition-all active:scale-95 flex items-center gap-1"
                          style={{
                            background: isScheduled
                              ? `${GREEN}18`
                              : isNever
                                ? RED
                                : ORANGE,
                            color: isScheduled ? GREEN : "white",
                            border: isScheduled
                              ? `1px solid ${GREEN}40`
                              : "none",
                          }}
                        >
                          {isScheduled ? (
                            <>
                              <CheckCircleRoundedIcon sx={{ fontSize: 11 }} />
                              <span>Kunjungan Diajukan</span>
                            </>
                          ) : (
                            <span>+ Jadwalkan Kunjungan</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

function ManagerMonthlyActivityScreen({
  manager,
  onBack,
  T,
}: {
  manager: MgmtMember
  onBack: () => void
  T: any
}) {
  const [activityFilter, setActivityFilter] =
    useState<VisitActivityType | null>(null)
  const entries = useMemo(() => {
    const projects = MANAGER_PROJECTS[manager.id] ?? []
    const types: VisitActivityType[] = ["Routine", "Inspection", "Meeting"]
    return Array.from({ length: 30 }, (_, offset) => {
      const date = new Date(2026, 7, 19 - offset)
      const day = date.getDate()
      const month = date.getMonth()
      const project =
        projects[(day + offset * 3) % Math.max(projects.length, 1)]
      const activities = genMgmtActivitiesForMember(manager, day, month)
      const activity =
        activities[(day + offset) % Math.max(activities.length, 1)] ?? null
      const managerNumber = Number(manager.id.slice(-2)) || 0
      const type = types[(offset + managerNumber) % types.length]
      return project && activity ? { date, project, activity, type } : null
    }).filter((entry): entry is NonNullable<typeof entry> => entry !== null)
  }, [manager])

  const counts = ([
    "Routine",
    "Inspection",
    "Meeting",
  ] as VisitActivityType[]).map((type) => ({
    type,
    count: entries.filter((entry) => entry.type === type).length,
    color: VISIT_ACTIVITY_COLOR[type],
  }))
  const displayedEntries = activityFilter
    ? entries.filter((entry) => entry.type === activityFilter)
    : entries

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
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              overflow: "hidden",
              flexShrink: 0,
              border: `1.5px solid ${ORANGE}35`,
            }}
          >
            <img
              src={photoFromName(manager.nama)}
              alt={manager.nama}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontSize: 14,
                fontWeight: 900,
                fontFamily: FPOP,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {manager.nama}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              {MGMT_LEVEL_SHORT[manager.level]} · {manager.cabang} · Monthly
              activity
            </p>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 mb-2">
            {(Object.keys(VISIT_ACTIVITY_COLOR) as VisitActivityType[]).map(
              (type) => (
                <button
                  key={type}
                  onClick={() =>
                    setActivityFilter((current) =>
                      current === type ? null : type,
                    )
                  }
                  className="flex items-center gap-1 active:opacity-70"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: VISIT_ACTIVITY_COLOR[type] }}
                  />
                  <span
                    style={{
                      color:
                        activityFilter === type
                          ? VISIT_ACTIVITY_COLOR[type]
                          : T.textFaint,
                      fontSize: 8,
                      fontWeight: activityFilter === type ? 900 : 850,
                    }}
                  >
                    {type}
                  </span>
                </button>
              ),
            )}
            <span
              style={{ color: T.textFaint, fontSize: 8, marginLeft: "auto" }}
            >
              Last 30 days
            </span>
          </div>

          <div
            className="flex overflow-hidden rounded-full"
            style={{ height: 16, background: T.inputBg }}
          >
            {counts.map((item) => (
              <button
                key={item.type}
                onClick={() =>
                  setActivityFilter((current) =>
                    current === item.type ? null : item.type,
                  )
                }
                aria-label={`Show ${item.type} activities`}
                className="flex items-center justify-center transition-all active:brightness-90"
                style={{
                  width: `${(item.count / Math.max(entries.length, 1)) * 100}%`,
                  background: item.color,
                  minWidth: item.count ? 34 : 0,
                  opacity:
                    activityFilter && activityFilter !== item.type ? 0.28 : 1,
                  boxShadow:
                    activityFilter === item.type
                      ? "inset 0 0 0 2px rgba(255,255,255,0.85)"
                      : "none",
                }}
              >
                <span
                  style={{
                    color: "white",
                    fontSize: 7.5,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.type.slice(0, 1)} {item.count}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-end gap-2 mt-1.5">
            {activityFilter && (
              <button
                onClick={() => setActivityFilter(null)}
                className="px-2 py-0.5 rounded-full"
                style={{
                  background: `${VISIT_ACTIVITY_COLOR[activityFilter]}12`,
                  color: VISIT_ACTIVITY_COLOR[activityFilter],
                  fontSize: 7.5,
                  fontWeight: 900,
                }}
              >
                {activityFilter} · Show all
              </button>
            )}
            <p style={{ color: T.textFaint, fontSize: 8 }}>
              {activityFilter
                ? `${displayedEntries.length} ${activityFilter.toLowerCase()} activities`
                : `${entries.length} total activities in 1 month`}
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 py-3"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex flex-col">
          {displayedEntries.map((entry, index) => {
            const color = VISIT_ACTIVITY_COLOR[entry.type]
            return (
              <div
                key={`${entry.date.toISOString()}-${index}`}
                className="flex items-center gap-2.5 py-2.5"
                style={{
                  borderBottom:
                    index < displayedEntries.length - 1
                      ? `1px solid ${T.divider}`
                      : "none",
                }}
              >
                <div
                  style={{
                    width: 45,
                    height: 38,
                    borderRadius: 9,
                    overflow: "hidden",
                    flexShrink: 0,
                    background: T.inputBg,
                  }}
                >
                  <img
                    src={entry.activity.photoUrl}
                    alt={`${entry.activity.item.name} evidence`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontSize: 9.5,
                      fontWeight: 900,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {entry.activity.item.name}
                  </p>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 7.5,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {entry.project.name}
                  </p>
                  <p
                    style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}
                  >
                    {entry.date.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    · {entry.activity.time}
                  </p>
                </div>
                <span
                  className="px-2 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: `${color}14`,
                    color,
                    fontSize: 7.5,
                    fontWeight: 900,
                  }}
                >
                  {entry.type}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function VisitReportingScreen({
  onBack,
  initialBranch = "All",
  T,
}: {
  onBack: () => void
  initialBranch?: string
  T: any
}) {
  const [branch, setBranch] = useState(initialBranch)
  const [zone, setZone] = useState("All")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<VisitReportProject | null>(null)
  const [reportDay, setReportDay] = useState(18)
  const [reportMonth, setReportMonth] = useState(7)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [allFeedOpen, setAllFeedOpen] = useState(false)
  const [selectedManager, setSelectedManager] = useState<MgmtMember | null>(
    null,
  )
  const [projectSection, setProjectSection] =
    useState<ProjectDetailSection>("visit")
  const [attendanceType, setAttendanceType] =
    useState<ProjectAttendanceType>("management")
  const [attendanceDay, setAttendanceDay] = useState(1)
  const [visitedProjectsManager, setVisitedProjectsManager] =
    useState<MgmtMember | null>(null)

  const shown = useMemo(
    () =>
      VISIT_REPORT_PROJECTS.filter(
        (project) => branch === "All" || project.manager.cabang === branch,
      )
        .filter((project) => zone === "All" || project.zone === zone)
        .filter(
          (project) =>
            !search ||
            project.name.toLowerCase().includes(search.toLowerCase()) ||
            project.manager.nama.toLowerCase().includes(search.toLowerCase()) ||
            project.address.toLowerCase().includes(search.toLowerCase()),
        ),
    [branch, zone, search],
  )

  const zoneOptions = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          VISIT_REPORT_PROJECTS.filter(
            (project) => branch === "All" || project.manager.cabang === branch,
          ).map((project) => project.zone),
        ),
      ).sort(),
    ],
    [branch],
  )

  const dayToDayFeed = useMemo(() => {
    const pool = VISIT_REPORT_PROJECTS.filter(
      (project) => branch === "All" || project.manager.cabang === branch,
    )
    return Array.from({ length: 30 }, (_, offset) => {
      const date = new Date(2026, 7, 19 - offset)
      const day = date.getDate()
      const month = date.getMonth()
      const entries = pool
        .filter((_, index) => (index + day + month * 3) % 19 === 0)
        .slice(0, 5)
        .map((project, index) => {
          const activities = genMgmtActivitiesForMember(
            project.manager,
            day,
            month,
          )
          return {
            project,
            activity:
              activities[(index + day) % Math.max(activities.length, 1)] ??
              null,
          }
        })
        .filter((entry) => entry.activity !== null)
      return {
        key: date.toISOString().slice(0, 10),
        label: date.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        entries,
      }
    }).filter((day) => day.entries.length > 0)
  }, [branch])

  if (selectedManager) {
    return (
      <ManagerMonthlyActivityScreen
        manager={selectedManager}
        onBack={() => setSelectedManager(null)}
        T={T}
      />
    )
  }

  if (allFeedOpen) {
    return (
      <div
        className="relative"
        style={{
          background: T.bg,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={12} opacity={0.85} />
          <div className="px-4 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setAllFeedOpen(false)}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
            </button>
            <div className="flex-1">
              <p
                style={{
                  color: T.text,
                  fontSize: 16,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                All Visit Updates
              </p>
              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                {branch} · Latest to oldest
              </p>
            </div>
            <ForumRoundedIcon sx={{ fontSize: 20, color: ORANGE }} />
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto px-4 py-4"
          style={{ scrollbarWidth: "none" }}
        >
          {dayToDayFeed.map((day) => (
            <div key={day.key} className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="flex-1"
                  style={{ height: 1, background: T.divider }}
                />
                <span
                  className="px-2.5 py-1 rounded-full"
                  style={{
                    background: T.inputBg,
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 850,
                  }}
                >
                  {day.label}
                </span>
                <div
                  className="flex-1"
                  style={{ height: 1, background: T.divider }}
                />
              </div>

              <div className="flex flex-col gap-2">
                {day.entries.map(({ project, activity }, index) => {
                  if (!activity) return null
                  const statusColor =
                    activity.status === "ok"
                      ? GREEN
                      : activity.status === "not_ok"
                        ? RED
                        : ORANGE
                  const statusText =
                    activity.status === "ok"
                      ? activity.item.details[0]
                      : activity.status === "not_ok"
                        ? activity.item.details[1]
                        : "Pending review"
                  const zoneColor = visitZoneColor(project.zone)
                  return (
                    <div
                      key={`${project.id}-${index}`}
                      className="w-full flex items-start gap-2.5 text-left"
                    >
                      <button
                        onClick={() => setSelectedManager(project.manager)}
                        aria-label={`Open ${project.manager.nama} monthly activities`}
                        style={{
                          width: 25,
                          height: 25,
                          borderRadius: 13,
                          overflow: "hidden",
                          flexShrink: 0,
                          border: `1.5px solid ${zoneColor}35`,
                        }}
                      >
                        <img
                          src={photoFromName(project.manager.nama)}
                          alt={project.manager.nama}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </button>
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setSelected(project)
                          const [year, month, dayOfMonth] = day.key
                            .split("-")
                            .map(Number)
                          void year
                          setReportMonth(month - 1)
                          setReportDay(dayOfMonth)
                          setAllFeedOpen(false)
                        }}
                        className="flex-1 rounded-2xl rounded-tl-md p-2.5 active:opacity-70"
                        style={{
                          background: T.card,
                          border: `1px solid ${T.cardBorder}`,
                          cursor: "pointer",
                        }}
                      >
                        <div className="flex items-center gap-1.5 mb-2">
                          <button
                            onClick={(event) => {
                              event.stopPropagation()
                              setSelectedManager(project.manager)
                            }}
                            style={{
                              color: T.text,
                              fontSize: 9.5,
                              fontWeight: 900,
                            }}
                          >
                            {project.manager.nama}
                          </button>
                          <span
                            style={{
                              color: zoneColor,
                              fontSize: 7,
                              fontWeight: 900,
                            }}
                          >
                            {MGMT_LEVEL_SHORT[project.manager.level]}
                          </span>
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 7,
                              marginLeft: "auto",
                            }}
                          >
                            {activity.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <div
                            style={{
                              width: 48,
                              height: 40,
                              borderRadius: 8,
                              overflow: "hidden",
                              flexShrink: 0,
                              background: T.inputBg,
                            }}
                          >
                            <img
                              src={activity.photoUrl}
                              alt={`${activity.item.name} evidence`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              style={{
                                color: T.text,
                                fontSize: 9.5,
                                fontWeight: 850,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {activity.item.name}
                            </p>
                            <p
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {project.name} · {project.zone}
                            </p>
                            <span
                              className="inline-flex mt-1 px-1.5 py-0.5 rounded-full"
                              style={{
                                background: `${statusColor}12`,
                                color: statusColor,
                                fontSize: 7,
                                fontWeight: 900,
                              }}
                            >
                              {statusText}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (selected) {
    const activities = genMgmtActivitiesForMember(
      selected.manager,
      reportDay,
      reportMonth,
    )
    const zoneColor = visitZoneColor(selected.zone)
    const monthNames = [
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
    const daysInMonth = new Date(2026, reportMonth + 1, 0).getDate()
    const firstDayOffset = new Date(2026, reportMonth, 1).getDay()
    const calendarCells: (number | null)[] = [
      ...Array(firstDayOffset).fill(null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ]
    const attendanceManagers = [
      selected.manager,
      ...MGMT_TEAM.filter(
        (manager) =>
          manager.id !== selected.manager.id &&
          manager.cabang === selected.manager.cabang,
      ),
    ].slice(0, 16)
    const normalizedProject = selected.name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
    const exactProjectManpower = HC_DATA.filter((person) => {
      const personProject = person.project
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
      return (
        person.status !== "resign" &&
        (normalizedProject.includes(personProject) ||
          personProject.includes(normalizedProject))
      )
    })
    const manpowerBranch =
      selected.manager.cabang === "Cabang RRA" ? "RRA" : selected.manager.cabang
    const branchManpower = HC_DATA.filter(
      (person) =>
        person.status !== "resign" && person.cabang === manpowerBranch,
    )
    const manpowerPool =
      exactProjectManpower.length >= 8 ? exactProjectManpower : branchManpower
    const manpowerOffset =
      selected.id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) %
      Math.max(manpowerPool.length, 1)
    const attendanceManpower = Array.from(
      { length: Math.min(24, manpowerPool.length) },
      (_, index) =>
        manpowerPool[(manpowerOffset + index) % manpowerPool.length],
    )
    const attendanceCalendarDays = Array.from(
      { length: 7 },
      (_, index) => index + 1,
    )
    return (
      <div
        className="relative"
        style={{
          background: T.bg,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={12} opacity={0.85} />
          <div className="px-4 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setSelected(null)}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
            </button>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.text,
                  fontSize: 14,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {selected.name}
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                {projectSection === "visit"
                  ? "Visit report"
                  : "Project attendance"}{" "}
                · {selected.zone}
              </p>
            </div>
            {projectSection === "visit" && (
              <button
                onClick={() => setCalendarOpen((open) => !open)}
                className="w-9 h-9 rounded-xl flex items-center justify-center active:scale-90 transition-all"
                style={{
                  background: calendarOpen ? ORANGE : `${ORANGE}12`,
                  border: `1px solid ${ORANGE}28`,
                }}
              >
                <CalendarMonthRoundedIcon
                  sx={{ fontSize: 18, color: calendarOpen ? "white" : ORANGE }}
                />
              </button>
            )}
          </div>
          <div className="px-4 pb-3">
            <div
              className="grid grid-cols-2 gap-1 p-1 rounded-xl mb-2.5"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {[
                {
                  key: "visit" as const,
                  label: "Visit Board",
                  Icon: AssignmentTurnedInRoundedIcon,
                },
                {
                  key: "attendance" as const,
                  label: "Attendance",
                  Icon: FingerprintRoundedIcon,
                },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setProjectSection(item.key)
                    setCalendarOpen(false)
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all"
                  style={{
                    background:
                      projectSection === item.key ? ORANGE : "transparent",
                    color: projectSection === item.key ? "white" : T.textFaint,
                  }}
                >
                  <item.Icon sx={{ fontSize: 14 }} />
                  <span style={{ fontSize: 9, fontWeight: 900 }}>
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
            {projectSection === "visit" && (
              <div
                className="rounded-xl px-3 py-2 flex items-center gap-2"
                style={{
                  background: `${GREEN}10`,
                  border: `1px solid ${GREEN}24`,
                }}
              >
                <VisibilityRoundedIcon sx={{ fontSize: 14, color: GREEN }} />
                <p style={{ color: GREEN, fontSize: 9, fontWeight: 800 }}>
                  Visible to FM, OM, GM, VP and BOD
                </p>
              </div>
            )}
            {projectSection === "attendance" && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    key: "management" as const,
                    label: "Management Attendance",
                    Icon: ManageAccountsRoundedIcon,
                  },
                  {
                    key: "manpower" as const,
                    label: "Manpower Attendance",
                    Icon: GroupsRoundedIcon,
                  },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setAttendanceType(item.key)}
                    className="flex items-center justify-center gap-1.5 rounded-xl py-2"
                    style={{
                      background:
                        attendanceType === item.key ? `${BLUE}14` : T.inputBg,
                      border: `1px solid ${
                        attendanceType === item.key ? BLUE + "35" : T.cardBorder
                      }`,
                      color: attendanceType === item.key ? BLUE : T.textFaint,
                    }}
                  >
                    <item.Icon sx={{ fontSize: 13 }} />
                    <span style={{ fontSize: 8, fontWeight: 900 }}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {projectSection === "visit" && calendarOpen && (
              <div
                className="rounded-2xl p-3 mt-2.5"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <button
                    onClick={() => {
                      setReportMonth((month) => (month === 0 ? 11 : month - 1))
                      setReportDay(1)
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: T.card }}
                  >
                    <ChevronLeftRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </button>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 11,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    {monthNames[reportMonth]} 2026
                  </p>
                  <button
                    onClick={() => {
                      setReportMonth((month) => (month === 11 ? 0 : month + 1))
                      setReportDay(1)
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: T.card }}
                  >
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </button>
                </div>
                <div className="grid grid-cols-7 mb-1">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <span
                      key={`${day}-${index}`}
                      style={{
                        color: T.textFaint,
                        fontSize: 7.5,
                        fontWeight: 900,
                        textAlign: "center",
                      }}
                    >
                      {day}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {calendarCells.map((day, index) =>
                    day ? (
                      <button
                        key={index}
                        onClick={() => {
                          setReportDay(day)
                          setCalendarOpen(false)
                        }}
                        className="relative aspect-square rounded-lg flex items-center justify-center"
                        style={{
                          background: day === reportDay ? ORANGE : T.card,
                          border: `1px solid ${
                            day === reportDay ? ORANGE : T.cardBorder
                          }`,
                        }}
                      >
                        <span
                          style={{
                            color: day === reportDay ? "white" : T.text,
                            fontSize: 8.5,
                            fontWeight: day === reportDay ? 900 : 700,
                          }}
                        >
                          {day}
                        </span>
                        {[3, 6, 9, 12, 15, 18, 21, 24, 27, 30].includes(
                          day,
                        ) && (
                          <span
                            className="absolute bottom-1 w-1 h-1 rounded-full"
                            style={{
                              background: day === reportDay ? "white" : GREEN,
                            }}
                          />
                        )}
                      </button>
                    ) : (
                      <div key={index} />
                    ),
                  )}
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: GREEN }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                    Dates with Visit Board reports
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto px-4 py-4"
          style={{ scrollbarWidth: "none" }}
        >
          {projectSection === "visit" && (
            <div className="flex justify-center mb-4">
              <button
                onClick={() => setCalendarOpen(true)}
                className="px-3 py-1 rounded-full flex items-center gap-1.5"
                style={{
                  background: T.inputBg,
                  color: T.textFaint,
                  fontSize: 8.5,
                  fontWeight: 800,
                }}
              >
                <CalendarMonthRoundedIcon
                  sx={{ fontSize: 11, color: ORANGE }}
                />
                {reportDay} {monthNames[reportMonth]} 2026 · Visit Board
              </button>
            </div>
          )}

          <div
            className="rounded-2xl p-3 mb-4"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <div className="flex items-start gap-2.5">
              <LocationOnRoundedIcon
                sx={{ fontSize: 17, color: zoneColor, marginTop: "1px" }}
              />
              <div className="flex-1">
                <p style={{ color: T.text, fontSize: 12, fontWeight: 900 }}>
                  {selected.name}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {selected.address}
                </p>
              </div>
              <span
                className="px-2 py-1 rounded-full"
                style={{
                  background: `${zoneColor}15`,
                  color: zoneColor,
                  fontSize: 8,
                  fontWeight: 900,
                }}
              >
                {selected.zone}
              </span>
            </div>
          </div>

          {projectSection === "visit" && (
            <div className="flex items-start gap-2.5">
              <button
                onClick={() => setVisitedProjectsManager(selected.manager)}
                aria-label={`Open ${selected.manager.nama} project visits`}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  overflow: "hidden",
                  flexShrink: 0,
                  border: `1.5px solid ${zoneColor}35`,
                }}
              >
                <img
                  src={photoFromName(selected.manager.nama)}
                  alt={selected.manager.nama}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <button
                    onClick={() => setVisitedProjectsManager(selected.manager)}
                    className="hover:underline underline-offset-2 hover:text-[#F37021] transition-colors"
                    style={{ color: T.text, fontSize: 10, fontWeight: 900 }}
                  >
                    {selected.manager.nama}
                  </button>
                  <span
                    style={{ color: zoneColor, fontSize: 7.5, fontWeight: 900 }}
                  >
                    {MGMT_LEVEL_SHORT[selected.manager.level]}
                  </span>
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 7.5,
                      marginLeft: "auto",
                    }}
                  >
                    {activities.length} updates
                  </span>
                </div>
                <div
                  className="rounded-2xl rounded-tl-md overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  {activities.map((activity, index) => {
                    const statusColor =
                      activity.status === "ok"
                        ? GREEN
                        : activity.status === "not_ok"
                          ? RED
                          : ORANGE
                    const statusText =
                      activity.status === "ok"
                        ? activity.item.details[0]
                        : activity.status === "not_ok"
                          ? activity.item.details[1]
                          : "Pending review"
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-2.5 p-2.5"
                        style={{
                          borderBottom:
                            index < activities.length - 1
                              ? `1px solid ${T.divider}`
                              : "none",
                        }}
                      >
                        <div
                          style={{
                            width: 52,
                            height: 42,
                            borderRadius: 9,
                            overflow: "hidden",
                            flexShrink: 0,
                            background: T.inputBg,
                          }}
                        >
                          <img
                            src={activity.photoUrl}
                            alt={`${activity.item.name} visit evidence`}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p
                              style={{
                                color: T.text,
                                fontSize: 9.5,
                                fontWeight: 850,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                flex: 1,
                              }}
                            >
                              {activity.item.name}
                            </p>
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                flexShrink: 0,
                              }}
                            >
                              {activity.time}
                            </span>
                          </div>
                          <p
                            style={{
                              color: T.textFaint,
                              fontSize: 7.5,
                              marginTop: 1,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {activity.item.cat.replaceAll("_", " ")}
                          </p>
                          <span
                            className="inline-flex mt-1 px-1.5 py-0.5 rounded-full"
                            style={{
                              background: `${statusColor}12`,
                              color: statusColor,
                              fontSize: 7,
                              fontWeight: 900,
                            }}
                          >
                            {statusText}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {projectSection === "attendance" &&
            attendanceType === "management" && (
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div>
                    <p
                      style={{
                        color: T.text,
                        fontSize: 12,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Management Visits
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                      Manager visit attendance list
                    </p>
                  </div>
                  <span
                    className="px-2 py-1 rounded-full"
                    style={{
                      background: `${ORANGE}12`,
                      color: ORANGE,
                      fontSize: 8,
                      fontWeight: 900,
                    }}
                  >
                    November 2026
                  </span>
                </div>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  {attendanceManagers.map((manager, managerIndex) => {
                    const visitType = (["Rutin", "Meeting", "Sidak"] as const)[
                      managerIndex % 3
                    ]
                    const typeColor =
                      visitType === "Rutin"
                        ? GREEN
                        : visitType === "Meeting"
                          ? BLUE
                          : RED
                    const day = 1 + (managerIndex % 28)
                    const checkInHour = 7 + (managerIndex % 3)
                    const checkInMinute = (managerIndex * 7) % 60
                    const checkOutHour = 13 + (managerIndex % 3)
                    const checkOutMinute = (managerIndex * 11) % 60
                    return (
                      <div
                        key={manager.id}
                        className="px-3 py-2.5"
                        style={{
                          borderBottom:
                            managerIndex < attendanceManagers.length - 1
                              ? `1px solid ${T.divider}`
                              : "none",
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="flex-1 min-w-0">
                            <button
                              type="button"
                              onClick={() => setVisitedProjectsManager(manager)}
                              className="group flex items-center gap-1.5 text-left active:opacity-70 transition-all max-w-full"
                              title={`Lihat list project yang dikunjungi oleh ${manager.nama}`}
                            >
                              <span
                                style={{
                                  color: T.text,
                                  fontSize: 9.5,
                                  fontWeight: 900,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                                className="group-hover:text-[#F37021] group-hover:underline underline-offset-2 transition-colors cursor-pointer"
                              >
                                {manager.nama}
                              </span>
                              <span
                                className="inline-flex items-center px-1.5 py-0.5 rounded-full flex-shrink-0"
                                style={{
                                  background: `${ORANGE}15`,
                                  color: ORANGE,
                                  fontSize: 6.5,
                                  fontWeight: 900,
                                }}
                              >
                                Projects ↗
                              </span>
                            </button>
                            <p style={{ color: T.textFaint, fontSize: 7 }}>
                              {MGMT_LEVEL_SHORT[manager.level]}
                            </p>
                          </div>
                          <span
                            className="px-2 py-1 rounded-full flex-shrink-0"
                            style={{
                              background: `${typeColor}12`,
                              color: typeColor,
                              fontSize: 7.5,
                              fontWeight: 900,
                            }}
                          >
                            {visitType}
                          </span>
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 7.5,
                              flexShrink: 0,
                            }}
                          >
                            {String(day).padStart(2, "0")}/11/2026
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div
                            className="flex items-center justify-between rounded-lg px-2 py-1.5"
                            style={{ background: `${GREEN}0D` }}
                          >
                            <span style={{ color: T.textFaint, fontSize: 6.5 }}>
                              CHECK-IN
                            </span>
                            <span
                              style={{
                                color: GREEN,
                                fontSize: 8.5,
                                fontWeight: 900,
                              }}
                            >
                              {String(checkInHour).padStart(2, "0")}:
                              {String(checkInMinute).padStart(2, "0")}
                            </span>
                          </div>
                          <div
                            className="flex items-center justify-between rounded-lg px-2 py-1.5"
                            style={{ background: `${BLUE}0D` }}
                          >
                            <span style={{ color: T.textFaint, fontSize: 6.5 }}>
                              CHECK-OUT
                            </span>
                            <span
                              style={{
                                color: BLUE,
                                fontSize: 8.5,
                                fontWeight: 900,
                              }}
                            >
                              {String(checkOutHour).padStart(2, "0")}:
                              {String(checkOutMinute).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

          {projectSection === "attendance" && attendanceType === "manpower" && (
            <div>
              <div
                className="rounded-2xl p-3 mb-3"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <CalendarMonthRoundedIcon
                      sx={{ fontSize: 17, color: ORANGE }}
                    />
                    <div>
                      <p
                        style={{
                          color: T.text,
                          fontSize: 11,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        November 2026
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                        Select attendance date
                      </p>
                    </div>
                  </div>
                  <span style={{ color: GREEN, fontSize: 8, fontWeight: 900 }}>
                    {attendanceManpower.length} manpower
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                      <span
                        key={day}
                        style={{
                          color: T.textFaint,
                          fontSize: 7,
                          textAlign: "center",
                        }}
                      >
                        {day}
                      </span>
                    ),
                  )}
                  {attendanceCalendarDays.map((day) => (
                    <button
                      key={day}
                      onClick={() => setAttendanceDay(day)}
                      className="aspect-square rounded-xl flex flex-col items-center justify-center"
                      style={{
                        background: attendanceDay === day ? ORANGE : T.inputBg,
                        border: `1px solid ${
                          attendanceDay === day ? ORANGE : T.cardBorder
                        }`,
                      }}
                    >
                      <span
                        style={{
                          color: attendanceDay === day ? "white" : T.text,
                          fontSize: 10,
                          fontWeight: 900,
                        }}
                      >
                        {day}
                      </span>
                      <span
                        className="w-1 h-1 rounded-full mt-0.5"
                        style={{
                          background: attendanceDay === day ? "white" : GREEN,
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-2">
                <div>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 11.5,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    Manpower Attendance
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                    {String(attendanceDay).padStart(2, "0")} November 2026
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: GREEN }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                    Checked in
                  </span>
                </div>
              </div>

              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                {attendanceManpower.map((person, index) => (
                  <div
                    key={person.nuc}
                    className="flex items-center gap-2 px-3 py-2.5"
                    style={{
                      borderBottom:
                        index < attendanceManpower.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontSize: 9.5,
                          fontWeight: 900,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {person.nama}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                        {person.nuc} · {person.jabatan}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 flex-shrink-0">
                      <div className="text-right">
                        <p style={{ color: T.textFaint, fontSize: 6.5 }}>IN</p>
                        <p
                          style={{ color: GREEN, fontSize: 9, fontWeight: 900 }}
                        >
                          {person.checkInTime ?? "--:--"}
                        </p>
                      </div>
                      <div>
                        <p style={{ color: T.textFaint, fontSize: 6.5 }}>OUT</p>
                        <p
                          style={{ color: BLUE, fontSize: 9, fontWeight: 900 }}
                        >
                          {person.checkOutTime ?? "--:--"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {visitedProjectsManager && (
          <ManagerProjectVisitsModal
            manager={visitedProjectsManager}
            currentProjectName={selected?.name}
            currentAttendanceInfo={(() => {
              const idx = attendanceManagers.findIndex(
                (m) => m.id === visitedProjectsManager.id,
              )
              if (idx === -1) return undefined
              const visitType = (["Rutin", "Meeting", "Sidak"] as const)[
                idx % 3
              ]
              const day = 1 + (idx % 28)
              const checkInHour = 7 + (idx % 3)
              const checkInMinute = (idx * 7) % 60
              const checkOutHour = 13 + (idx % 3)
              const checkOutMinute = (idx * 11) % 60
              return {
                name: selected.name,
                day,
                type: visitType,
                checkIn: `${String(checkInHour).padStart(2, "0")}:${String(checkInMinute).padStart(2, "0")}`,
                checkOut: `${String(checkOutHour).padStart(2, "0")}:${String(checkOutMinute).padStart(2, "0")}`,
              }
            })()}
            onClose={() => setVisitedProjectsManager(null)}
            T={T}
          />
        )}
      </div>
    )
  }

  const branches = [
    "All",
    ...Array.from(new Set(MGMT_TEAM.map((manager) => manager.cabang))),
  ]

  return (
    <div
      className="relative"
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1">
            <p
              style={{
                color: T.text,
                fontSize: 16,
                fontWeight: 900,
                fontFamily: FPOP,
              }}
            >
              Visit Reporting
            </p>
            <p style={{ color: T.textFaint, fontSize: 9.5 }}>
              {shown.length} Visit Board projects
            </p>
          </div>
          <button
            onClick={() => setAllFeedOpen(true)}
            className="w-9 h-9 rounded-xl flex items-center justify-center active:scale-90 transition-all"
            style={{
              background: `${ORANGE}12`,
              border: `1px solid ${ORANGE}28`,
            }}
          >
            <ForumRoundedIcon sx={{ fontSize: 19, color: ORANGE }} />
          </button>
        </div>
        <div className="px-4 pb-3">
          <div
            className="flex items-center gap-2 px-3 rounded-xl mb-2.5"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search project, area, or manager..."
              className="flex-1 py-2.5 bg-transparent outline-none"
              style={{ color: T.text, fontSize: 11, fontFamily: FPOP }}
            />
          </div>
          <div
            className="flex gap-1.5 overflow-x-auto mb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {branches.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setBranch(item)
                  setZone("All")
                }}
                className="flex-shrink-0 px-3 py-1.5 rounded-full"
                style={
                  branch === item
                    ? { background: ORANGE, color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                <span style={{ fontSize: 8.5, fontWeight: 900 }}>{item}</span>
              </button>
            ))}
          </div>
          <div
            className="flex gap-1.5 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {zoneOptions.map((item) => (
              <button
                key={item}
                onClick={() => setZone(item)}
                className="py-1.5 rounded-xl"
                style={{
                  minWidth: 88,
                  flexShrink: 0,
                  ...(zone === item
                    ? {
                        background:
                          item === "All" ? BLUE : visitZoneColor(item),
                        color: "white",
                      }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }),
                }}
              >
                <span style={{ fontSize: 9, fontWeight: 900 }}>{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex flex-col gap-2">
          {shown.map((project) => {
            const color = visitZoneColor(project.zone)
            return (
              <button
                key={project.id}
                onClick={() => setSelected(project)}
                className="w-full rounded-2xl p-3 text-left active:opacity-70 transition-all"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}14` }}
                  >
                    <WorkRoundedIcon sx={{ fontSize: 17, color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontSize: 11.5,
                        fontWeight: 900,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {project.name}
                    </p>
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 8.5,
                        marginTop: 1,
                      }}
                    >
                      {project.manager.nama} ·{" "}
                      {MGMT_LEVEL_SHORT[project.manager.level]}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                      {project.address}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className="px-2 py-1 rounded-full"
                      style={{
                        background: `${color}14`,
                        color,
                        fontSize: 8,
                        fontWeight: 900,
                      }}
                    >
                      {project.zone}
                    </span>
                    <p
                      style={{
                        color: GREEN,
                        fontSize: 7.5,
                        fontWeight: 800,
                        marginTop: 5,
                      }}
                    >
                      Report available
                    </p>
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 13, color: T.textFaint }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {visitedProjectsManager && (
        <ManagerProjectVisitsModal
          manager={visitedProjectsManager}
          onClose={() => setVisitedProjectsManager(null)}
          T={T}
        />
      )}
    </div>
  )
}

function PeopleInsightDashboard({
  onClose,
  onViewAll,
  onReporting,
  T,
}: {
  onClose: () => void
  onViewAll: (mode: PeopleRankingMode) => void
  onReporting: (branch?: string) => void
  T: any
}) {
  const best = useMemo(
    () =>
      [...ACTIVE_PEOPLE]
        .sort((a, b) => b.attendance - a.attendance)
        .slice(0, 3),
    [],
  )
  const worst = useMemo(
    () =>
      [...ACTIVE_PEOPLE]
        .sort((a, b) => a.attendance - b.attendance)
        .slice(0, 3),
    [],
  )
  const [selectedPerson, setSelectedPerson] = useState<MPData | null>(null)
  const branchRank = useMemo(
    () =>
      BRANCHES.map((name) => {
        const people = ACTIVE_PEOPLE.filter(
          (item) => item.person.cabang === name,
        )
        const score = people.length
          ? Math.round(
              people.reduce((sum, item) => sum + item.attendance, 0) /
                people.length,
            )
          : 0
        return { name, score, count: people.length }
      }).sort((a, b) => b.score - a.score),
    [],
  )

  const ViewAll = ({ mode }: { mode: PeopleRankingMode }) => (
    <button
      onClick={() => onViewAll(mode)}
      className="flex items-center gap-1 px-2.5 py-1.5 rounded-full active:opacity-70"
      style={{ background: `${ORANGE}12`, border: `1px solid ${ORANGE}28` }}
    >
      <span style={{ color: ORANGE, fontSize: 9, fontWeight: 900 }}>
        View All
      </span>
      <ChevronRightRoundedIcon sx={{ fontSize: 11, color: ORANGE }} />
    </button>
  )

  if (selectedPerson) {
    return (
      <MPDetail
        m={selectedPerson}
        onBack={() => setSelectedPerson(null)}
        T={T}
        allMP={HC_DATA}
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
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1">
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 17,
                fontFamily: FPOP,
              }}
            >
              Management Insight
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              People performance & workforce tenure
            </p>
          </div>
          <AssessmentRoundedIcon sx={{ fontSize: 22, color: ORANGE }} />
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="px-4 pt-4">
          <div
            className="rounded-2xl p-4"
            style={{
              background: `linear-gradient(135deg,${ORANGE} 0%,#F59E0B 100%)`,
              boxShadow: `0 8px 24px ${ORANGE}28`,
            }}
          >
            <p
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: 8.5,
                fontWeight: 850,
                letterSpacing: "0.08em",
              }}
            >
              NATIONAL PEOPLE PULSE
            </p>
            <div className="flex items-end justify-between mt-1">
              <div>
                <p
                  style={{
                    color: "white",
                    fontSize: 25,
                    fontWeight: 900,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {Math.round(
                    ACTIVE_PEOPLE.reduce(
                      (sum, item) => sum + item.attendance,
                      0,
                    ) / ACTIVE_PEOPLE.length,
                  )}
                  %
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: 9,
                    marginTop: 4,
                  }}
                >
                  Average manpower attendance
                </p>
              </div>
              <div className="text-right">
                <p
                  style={{
                    color: "white",
                    fontSize: 17,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {ACTIVE_PEOPLE.length}
                </p>
                <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 8.5 }}>
                  active manpower
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <TrendingUpRoundedIcon sx={{ fontSize: 18, color: GREEN }} />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 14,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Best Attendance
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  Top national manpower
                </p>
              </div>
            </div>
            <ViewAll mode="attendance" />
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {best.map((item, index) => (
              <PersonRankRow
                key={item.person.nuc}
                item={item}
                rank={index + 1}
                total={ACTIVE_PEOPLE.length}
                metric="attendance"
                T={T}
                onClick={() => setSelectedPerson(item.person)}
              />
            ))}
          </div>
        </div>

        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <TrendingDownRoundedIcon sx={{ fontSize: 18, color: RED }} />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 14,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Needs Attention
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  Lowest national attendance
                </p>
              </div>
            </div>
            <ViewAll mode="attendance" />
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worst.map((item, index) => (
              <PersonRankRow
                key={item.person.nuc}
                item={item}
                rank={ACTIVE_PEOPLE.length - index}
                total={ACTIVE_PEOPLE.length}
                metric="attendance"
                T={T}
                onClick={() => setSelectedPerson(item.person)}
              />
            ))}
          </div>
        </div>

        <div className="px-4 pt-5">
          <p
            style={{
              color: T.text,
              fontSize: 14,
              fontWeight: 900,
              fontFamily: FPOP,
            }}
          >
            Branch Attendance
          </p>
          <p style={{ color: T.textFaint, fontSize: 9, marginBottom: 10 }}>
            National branch ranking
          </p>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {branchRank.map((item, index) => {
              const color = attendColor(item.score)
              return (
                <div
                  key={item.name}
                  className="flex items-center gap-3 px-3.5 py-2.5"
                  style={{
                    borderBottom:
                      index < branchRank.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    style={{
                      color: index < 3 ? ORANGE : T.textFaint,
                      fontWeight: 900,
                      fontSize: 10,
                      width: 16,
                      textAlign: "center",
                    }}
                  >
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p
                      style={{ color: T.text, fontSize: 11.5, fontWeight: 850 }}
                    >
                      {item.name}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                      {item.count} active manpower
                    </p>
                  </div>
                  <div
                    style={{
                      width: 74,
                      height: 4,
                      borderRadius: 3,
                      background: T.inputBg,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${item.score}%`,
                        height: "100%",
                        background: color,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      color,
                      fontWeight: 900,
                      fontSize: 13,
                      fontFamily: FPOP,
                      width: 34,
                      textAlign: "right",
                    }}
                  >
                    {item.score}%
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <ForumRoundedIcon sx={{ fontSize: 18, color: ORANGE }} />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 14,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Visit Reporting
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  By branch · Zone A, B, C and more
                </p>
              </div>
            </div>
            <button
              onClick={() => onReporting()}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full active:opacity-70"
              style={{
                background: `${ORANGE}12`,
                border: `1px solid ${ORANGE}28`,
              }}
            >
              <span style={{ color: ORANGE, fontSize: 9, fontWeight: 900 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 11, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {Array.from(
              new Set(
                VISIT_REPORT_PROJECTS.map((project) => project.manager.cabang),
              ),
            )
              .slice(0, 5)
              .map((branchName, index, arr) => {
                const branchProjects = VISIT_REPORT_PROJECTS.filter(
                  (project) => project.manager.cabang === branchName,
                )
                const zones = Array.from(
                  new Set(branchProjects.map((project) => project.zone)),
                ).sort()
                const color = CABANG_COLOR[branchName] ?? ORANGE
                return (
                  <button
                    key={branchName}
                    onClick={() => onReporting(branchName)}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left active:opacity-70"
                    style={{
                      borderBottom:
                        index < arr.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}14` }}
                    >
                      <LocationOnRoundedIcon sx={{ fontSize: 16, color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontSize: 10.5,
                          fontWeight: 900,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {branchName}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                        {branchProjects.length} Visit Board projects
                      </p>
                    </div>
                    <div
                      className="flex gap-1 justify-end flex-wrap"
                      style={{ maxWidth: 112 }}
                    >
                      {zones.slice(0, 4).map((zoneName) => (
                        <span
                          key={zoneName}
                          className="px-1.5 py-0.5 rounded-full"
                          style={{
                            background: `${visitZoneColor(zoneName)}14`,
                            color: visitZoneColor(zoneName),
                            fontSize: 7.5,
                            fontWeight: 900,
                          }}
                        >
                          {zoneName.replace("Zone ", "")}
                        </span>
                      ))}
                    </div>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 12, color: T.textFaint }}
                    />
                  </button>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main dashboard ─────────────────────────────────────────────────────────────
export default function ManagementInsightScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const [period, setPeriod] = useState<Period>("month")
  const [branch, setBranch] = useState("All")
  const [propType, setPropType] = useState<PropType | "All">("All")
  const [view, setView] =
    useState<"dashboard" | "branch" | "project" | "section" | "periodic" | "achievement" | "employees" | "empProfile" | "peopleRanking" | "visitReporting">(
      "dashboard",
    )
  const [selBranch, setSelBranch] = useState<string | null>(null)
  const [selProject, setSelProject] = useState<Proj | null>(null)
  const [selSection, setSelSection] = useState<SectionType | null>(null)
  const [fromView, setFromView] = useState<"dashboard" | "branch" | "section">(
    "dashboard",
  )
  const [contactProj, setContactProj] = useState<Proj | null>(null)
  const [selEmployee, setSelEmployee] = useState<EmpRecord | null>(null)
  const [rankingMode, setRankingMode] =
    useState<PeopleRankingMode>("attendance")
  const [reportingBranch, setReportingBranch] = useState("All")

  const filtered = useMemo(
    () =>
      PROJECTS.filter((p) => branch === "All" || p.branch === branch).filter(
        (p) => propType === "All" || p.pt === propType,
      ),
    [branch],
  )

  // Summary computations
  const totalMP = filtered.reduce((s, p) => s + p.manpower, 0)
  const totalPresent = filtered.reduce((s, p) => s + p.present, 0)
  const totalLate = filtered.reduce((s, p) => s + p.late, 0)
  const totalNotIn = filtered.reduce((s, p) => s + p.notIn, 0)
  const overallAttn = Math.round(((totalPresent + totalLate) / totalMP) * 100)

  const totalPerUp = filtered.reduce((s, p) => s + p.periodicUploaded, 0)
  const totalPerTot = filtered.reduce((s, p) => s + p.periodicTotal, 0)
  const perPct = totalPerTot
    ? Math.round((totalPerUp / totalPerTot) * 100)
    : 100
  const perPending = filtered.filter(
    (p) => p.periodicUploaded < p.periodicTotal,
  )

  const visitDone = filtered.filter((p) => !visitPending(p, period))
  const visitPend = filtered.filter((p) => visitPending(p, period))
  const visitPct = filtered.length
    ? Math.round((visitDone.length / filtered.length) * 100)
    : 100

  // Attendance alert: worst 3
  const worstAttend = useMemo(
    () => [...filtered].sort((a, b) => attendPct(a) - attendPct(b)).slice(0, 3),
    [filtered],
  )

  // Periodic: worst 3 (most tasks pending)
  const worstPeriodic = useMemo(
    () =>
      [...filtered]
        .filter((p) => p.periodicUploaded < p.periodicTotal)
        .sort(
          (a, b) =>
            b.periodicTotal -
            b.periodicUploaded -
            (a.periodicTotal - a.periodicUploaded),
        )
        .slice(0, 3),
    [filtered],
  )

  // Visit: worst 3 (oldest unvisited first)
  const worstVisit = useMemo(
    () =>
      [...filtered]
        .filter((p) => visitPending(p, period))
        .sort((a, b) => a.lastVisitDate.localeCompare(b.lastVisitDate))
        .slice(0, 3),
    [filtered, period],
  )

  // Employee Attendance: worst 3 individual workers
  const worstEmployees = useMemo(
    () => genEmployeeRecords(filtered).slice(0, 3),
    [filtered],
  )

  // Management Achievement: worst 3 managers by score
  const worstManagers = useMemo(() => {
    const MGR_ROLES = [
      "Field Manager",
      "Operational Manager",
      "General Manager",
    ] as const
    return filtered
      .flatMap((p) => [
        { name: p.fm.name, role: MGR_ROLES[0], branch: p.branch },
        { name: p.om.name, role: MGR_ROLES[1], branch: p.branch },
        { name: p.gm.name, role: MGR_ROLES[2], branch: p.branch },
      ])
      .map((m, i) => {
        const h = wHash(m.name, i, 0xfc2)
        return { ...m, pct: (h % 4) * 8 }
      })
      .sort((a, b) => a.pct - b.pct)
      .filter((m, i, arr) => arr.findIndex((x) => x.name === m.name) === i)
      .slice(0, 3)
  }, [filtered])

  function goProject(
    p: Proj,
    from: "dashboard" | "branch" | "section" = "dashboard",
  ) {
    setSelProject(p)
    setFromView(from)
    setView("project")
  }
  function goPeriodic(p: Proj) {
    setSelProject(p)
    setView("periodic")
  }
  function goSection(s: SectionType) {
    setSelSection(s)
    setView("section")
  }
  function goAchievement() {
    setView("achievement")
  }
  function goEmployees() {
    setView("employees")
  }
  function goPeopleRanking(mode: PeopleRankingMode) {
    setRankingMode(mode)
    setView("peopleRanking")
  }
  function goEmpProfile(e: EmpRecord) {
    setSelEmployee(e)
    setView("empProfile")
  }
  function goBack() {
    if (view === "project") {
      if (fromView === "branch" && selBranch) {
        setView("branch")
      } else if (fromView === "section" && selSection) {
        setView("section")
      } else {
        setView("dashboard")
        setSelProject(null)
      }
    } else if (view === "periodic") {
      setView("section")
      setSelProject(null)
    } else if (view === "empProfile") {
      setView("employees")
      setSelEmployee(null)
    } else {
      setView("dashboard")
      setSelBranch(null)
      setSelProject(null)
      setSelSection(null)
    }
  }

  if (view === "project" && selProject)
    return (
      <ProjectDetail p={selProject} period={period} onBack={goBack} T={T} />
    )
  if (view === "periodic" && selProject)
    return <PeriodicDetail p={selProject} onBack={goBack} T={T} />
  if (view === "achievement")
    return (
      <ManagementAchievementDetail projects={filtered} onBack={goBack} T={T} />
    )
  if (view === "employees")
    return (
      <EmployeeAttendanceDetail
        projects={filtered}
        onBack={goBack}
        onEmployee={goEmpProfile}
        T={T}
      />
    )
  if (view === "empProfile" && selEmployee)
    return <EmployeeProfileScreen emp={selEmployee} onBack={goBack} T={T} />
  if (view === "peopleRanking")
    return (
      <PeoplePerformanceDetail
        initialMode={rankingMode}
        onBack={goBack}
        T={T}
      />
    )
  if (view === "visitReporting")
    return (
      <VisitReportingScreen
        onBack={goBack}
        initialBranch={reportingBranch}
        T={T}
      />
    )
  if (view === "section" && selSection)
    return (
      <SectionDetail
        section={selSection}
        period={period}
        projects={filtered}
        onProject={
          selSection === "periodic"
            ? goPeriodic
            : (p) => goProject(p, "section")
        }
        onBack={goBack}
        T={T}
      />
    )
  if (view === "branch" && selBranch)
    return (
      <BranchDetail
        branch={selBranch}
        onProject={(p) => goProject(p, "branch")}
        onBack={goBack}
        T={T}
      />
    )

  // ── Dashboard ───────────────────────────────────────────────────────────────
  if (view === "dashboard") {
    return (
      <PeopleInsightDashboard
        onClose={onClose}
        onViewAll={goPeopleRanking}
        onReporting={(selectedBranch = "All") => {
          setReportingBranch(
            typeof selectedBranch === "string" ? selectedBranch : "All",
          )
          setView("visitReporting")
        }}
        T={T}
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
      {/* Header */}
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3">
          <div className="flex items-center gap-3 mb-3">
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
                  fontSize: 17,
                  fontFamily: FPOP,
                }}
              >
                Management Insight
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Executive Operational Radar
              </p>
            </div>
            <AssessmentRoundedIcon sx={{ fontSize: 22, color: ORANGE }} />
          </div>

          {/* Period filter */}
          <div className="flex gap-1.5 mb-2.5">
            {(["today", "week", "month"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className="flex-1 py-1.5 rounded-full transition-all"
                style={
                  period === p
                    ? { background: ORANGE, color: "white" }
                    : { background: T.inputBg, color: T.textFaint }
                }
              >
                <span style={{ fontSize: 9, fontWeight: 800 }}>
                  {p === "today"
                    ? "Today"
                    : p === "week"
                      ? "This Week"
                      : "This Month"}
                </span>
              </button>
            ))}
          </div>

          {/* Branch filter */}
          <div
            className="flex gap-1.5 overflow-x-auto mb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {["All", ...BRANCHES].map((b) => (
              <button
                key={b}
                onClick={() => setBranch(b)}
                className="flex-shrink-0 px-3 py-1 rounded-full transition-all"
                style={
                  branch === b
                    ? { background: PURPLE, color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                <span style={{ fontSize: 9, fontWeight: 800 }}>{b}</span>
              </button>
            ))}
          </div>

          {/* Property type filter */}
          <div
            className="flex gap-1.5 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {([
              "All",
              "Mall",
              "Office",
              "Hotel/Apt",
              "Resort",
              "Industry",
              "Hospital",
              "BUMN",
            ] as const).map((pt) => (
              <button
                key={pt}
                onClick={() => setPropType(pt)}
                className="flex-shrink-0 px-3 py-1 rounded-full transition-all"
                style={
                  propType === pt
                    ? { background: ORANGE, color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                <span style={{ fontSize: 9, fontWeight: 800 }}>
                  {pt === "All" ? "Semua Tipe" : pt}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── Summary KPI Card ──────────────────────────────────── */}
        {(() => {
          const ac = attendColor(overallAttn)
          const pc = perPct === 100 ? GREEN : perPct >= 90 ? ORANGE : RED
          const vc = visitPct >= 90 ? GREEN : visitPct >= 70 ? ORANGE : RED
          return (
            <div className="px-4 pt-4 pb-2">
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex">
                  {/* ATTENDANCE */}
                  <button
                    onClick={() => goSection("attendance")}
                    className="flex-1 p-3 text-left active:opacity-70 transition-all"
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 7,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        marginBottom: 3,
                      }}
                    >
                      ATTENDANCE
                    </p>
                    <p
                      style={{
                        color: ac,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {overallAttn}%
                    </p>
                    <div
                      style={{
                        height: 3,
                        background: `${ac}20`,
                        borderRadius: 2,
                        margin: "5px 0",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${overallAttn}%`,
                          height: "100%",
                          background: ac,
                        }}
                      />
                    </div>
                    <p style={{ color: GREEN, fontSize: 8, fontWeight: 700 }}>
                      ✓ {totalPresent.toLocaleString()}
                    </p>
                    <p style={{ color: ORANGE, fontSize: 8 }}>⏰ {totalLate}</p>
                    <p style={{ color: RED, fontSize: 8 }}>✗ {totalNotIn}</p>
                  </button>
                  <div
                    style={{
                      width: 1,
                      background: T.divider,
                      margin: "10px 0",
                    }}
                  />
                  {/* PERIODIC */}
                  <button
                    onClick={() => goSection("periodic")}
                    className="flex-1 p-3 text-left active:opacity-70 transition-all"
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 7,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        marginBottom: 3,
                      }}
                    >
                      PERIODIC
                    </p>
                    <p
                      style={{
                        color: pc,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {perPct}%
                    </p>
                    <div
                      style={{
                        height: 3,
                        background: `${pc}20`,
                        borderRadius: 2,
                        margin: "5px 0",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${perPct}%`,
                          height: "100%",
                          background: pc,
                        }}
                      />
                    </div>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>
                      {totalPerUp}/{totalPerTot}
                    </p>
                    <p
                      style={{
                        color: perPending.length > 0 ? RED : GREEN,
                        fontSize: 8,
                        fontWeight: 700,
                      }}
                    >
                      {perPending.length > 0
                        ? `${perPending.length} Pending`
                        : "✓ Done"}
                    </p>
                  </button>
                  <div
                    style={{
                      width: 1,
                      background: T.divider,
                      margin: "10px 0",
                    }}
                  />
                  {/* VISIT */}
                  <button
                    onClick={() => goSection("visit")}
                    className="flex-1 p-3 text-left active:opacity-70 transition-all"
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 7,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        marginBottom: 3,
                      }}
                    >
                      VISIT
                    </p>
                    <p
                      style={{
                        color: vc,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {visitPct}%
                    </p>
                    <div
                      style={{
                        height: 3,
                        background: `${vc}20`,
                        borderRadius: 2,
                        margin: "5px 0",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${visitPct}%`,
                          height: "100%",
                          background: vc,
                        }}
                      />
                    </div>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>
                      {visitDone.length}/{filtered.length}
                    </p>
                    <p
                      style={{
                        color: visitPend.length > 0 ? RED : GREEN,
                        fontSize: 8,
                        fontWeight: 700,
                      }}
                    >
                      {visitPend.length > 0
                        ? `${visitPend.length} Pending`
                        : "✓ Done"}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )
        })()}

        {/* ── Attendance by Project ──────────────────────────────── */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                Attendance by Project
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Lowest attendance rate
              </p>
            </div>
            <button
              onClick={() => goSection("attendance")}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full active:opacity-70 transition-all"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <span style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worstAttend.length === 0 ? (
              <div className="px-4 py-4 flex items-center gap-2">
                <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                <p style={{ color: GREEN, fontWeight: 700, fontSize: 12 }}>
                  All projects on track
                </p>
              </div>
            ) : (
              worstAttend.map((p, idx) => {
                const aScore = attendPct(p)
                const ac = attendColor(aScore)
                return (
                  <button
                    key={p.id}
                    onClick={() => goProject(p)}
                    className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                    style={{
                      borderBottom:
                        idx < worstAttend.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                    }}
                  >
                    <span
                      style={{
                        color: aScore < 85 ? RED : T.textFaint,
                        fontWeight: 900,
                        fontSize: 10,
                        width: 16,
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 13,
                          fontFamily: FPOP,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {p.name}
                      </p>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          marginTop: 1,
                        }}
                      >
                        {p.branch}&nbsp;·&nbsp;
                        <span style={{ color: GREEN }}>✓{p.present}</span>&nbsp;
                        <span style={{ color: ORANGE }}>⏰{p.late}</span>&nbsp;
                        <span style={{ color: RED }}>✗{p.notIn}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span
                        style={{
                          color: ac,
                          fontWeight: 900,
                          fontSize: 18,
                          fontFamily: FPOP,
                        }}
                      >
                        {aScore}%
                      </span>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 14, color: T.textFaint }}
                      />
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* ── Employee Attendance ────────────────────────────────── */}
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                Employee Attendance
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Lowest attendance rate
              </p>
            </div>
            <button
              onClick={goEmployees}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full active:opacity-70 transition-all"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <span style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worstEmployees.map((e, idx) => {
              const ec = e.pct === 0 ? RED : e.pct < 50 ? ORANGE : GREEN
              const proj =
                e.project.length > 22 ? e.project.slice(0, 22) + "…" : e.project
              return (
                <button
                  key={idx}
                  onClick={goEmployees}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                  style={{
                    borderBottom:
                      idx < worstEmployees.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontWeight: 900,
                      fontSize: 10,
                      width: 16,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <InitialAvatar name={e.name} size={36} />
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {e.name}
                    </p>
                    <p
                      style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}
                    >
                      <span style={{ color: PURPLE, fontWeight: 800 }}>
                        NUC
                      </span>{" "}
                      · {e.role}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      {e.branch} · {proj}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span
                      style={{
                        color: ec,
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                      }}
                    >
                      {e.pct}%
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

        {/* ── Periodic Section ───────────────────────────────────── */}
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                Periodic
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Most tasks still pending
              </p>
            </div>
            <button
              onClick={() => goSection("periodic")}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full active:opacity-70 transition-all"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <span style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worstPeriodic.length === 0 ? (
              <div className="px-4 py-4 flex items-center gap-2">
                <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                <p style={{ color: GREEN, fontWeight: 700, fontSize: 12 }}>
                  All Periodic reports uploaded
                </p>
              </div>
            ) : (
              worstPeriodic.map((p, idx) => {
                const pct = Math.round(
                  (p.periodicUploaded / p.periodicTotal) * 100,
                )
                const pend = p.periodicTotal - p.periodicUploaded
                const pc = pct >= 90 ? ORANGE : RED
                return (
                  <button
                    key={p.id}
                    onClick={() => goProject(p)}
                    className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                    style={{
                      borderBottom:
                        idx < worstPeriodic.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                    }}
                  >
                    <span
                      style={{
                        color: T.textFaint,
                        fontWeight: 900,
                        fontSize: 10,
                        width: 16,
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 13,
                          fontFamily: FPOP,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {p.name}
                      </p>
                      <div
                        style={{
                          height: 3,
                          background: T.inputBg,
                          borderRadius: 2,
                          overflow: "hidden",
                          marginTop: 4,
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background: pc,
                            borderRadius: 2,
                          }}
                        />
                      </div>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          marginTop: 2,
                        }}
                      >
                        {p.branch} · {p.periodicUploaded}/{p.periodicTotal}{" "}
                        uploaded
                      </p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span
                        style={{ color: pc, fontWeight: 800, fontSize: 11 }}
                      >
                        {pend} pending
                      </span>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 14, color: T.textFaint }}
                      />
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* ── Management Visit Section ───────────────────────────── */}
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                Management Visit
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Longest since last visit
              </p>
            </div>
            <button
              onClick={() => goSection("visit")}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full active:opacity-70 transition-all"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <span style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worstVisit.length === 0 ? (
              <div className="px-4 py-4 flex items-center gap-2">
                <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                <p style={{ color: GREEN, fontWeight: 700, fontSize: 12 }}>
                  All management visits completed
                </p>
              </div>
            ) : (
              worstVisit.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => goProject(p)}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                  style={{
                    borderBottom:
                      idx < worstVisit.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontWeight: 900,
                      fontSize: 10,
                      width: 16,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.name}
                    </p>
                    <p
                      style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}
                    >
                      {p.branch}&nbsp;·&nbsp;Last: {formatDate(p.lastVisitDate)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span
                      style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}
                    >
                      Pending
                    </span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* ── Management Achievement ─────────────────────────────── */}
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                Management Achievement
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Lowest achievement score
              </p>
            </div>
            <button
              onClick={goAchievement}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full active:opacity-70 transition-all"
              style={{
                background: `${ORANGE}15`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <span style={{ color: ORANGE, fontWeight: 800, fontSize: 10 }}>
                View All
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
            </button>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {worstManagers.map((m, idx) => {
              const mc = m.pct === 0 ? RED : m.pct < 50 ? ORANGE : GREEN
              return (
                <button
                  key={idx}
                  onClick={goAchievement}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                  style={{
                    borderBottom:
                      idx < worstManagers.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontWeight: 900,
                      fontSize: 10,
                      width: 16,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <InitialAvatar name={m.name} size={36} />
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {m.name}
                    </p>
                    <p
                      style={{ color: T.textFaint, fontSize: 9, marginTop: 1 }}
                    >
                      <span style={{ color: PURPLE, fontWeight: 800 }}>
                        NUC
                      </span>{" "}
                      · {m.role}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      {m.branch}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span
                      style={{
                        color: mc,
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                      }}
                    >
                      {m.pct}%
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

        {/* ── Branch Performance ─────────────────────────────────── */}
        <div className="px-4 pt-5">
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 15,
              fontFamily: FPOP,
            }}
          >
            Branch Attendance
          </p>
          <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 12 }}>
            Tap a branch to see project details
          </p>
          <div className="flex flex-col gap-2.5">
            {BRANCHES.map((br) => {
              const projs = PROJECTS.filter((p) => p.branch === br)
              const avg = Math.round(
                projs.reduce((s, p) => s + attendPct(p), 0) / projs.length,
              )
              const ac = attendColor(avg)
              const needAttn = projs.filter((p) => attendPct(p) < 88).length
              return (
                <button
                  key={br}
                  onClick={() => {
                    setSelBranch(br)
                    setView("branch")
                  }}
                  className="w-full text-left rounded-2xl overflow-hidden active:opacity-80 transition-all"
                  style={{
                    background: T.card,
                    border: `1.5px solid ${
                      needAttn > 0 ? ac + "45" : T.cardBorder
                    }`,
                  }}
                >
                  <div
                    style={{
                      height: 3,
                      background: `linear-gradient(90deg,${ac} 0%,${ac}50 100%)`,
                    }}
                  />
                  <div className="px-4 py-3 flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p
                          style={{
                            color: T.text,
                            fontWeight: 900,
                            fontSize: 14,
                            fontFamily: FPOP,
                          }}
                        >
                          {br}
                        </p>
                        {needAttn > 0 && (
                          <div
                            className="px-1.5 py-0.5 rounded-full"
                            style={{ background: `${RED}18` }}
                          >
                            <span
                              style={{
                                color: RED,
                                fontSize: 8,
                                fontWeight: 900,
                              }}
                            >
                              {needAttn} need attention
                            </span>
                          </div>
                        )}
                      </div>
                      <p style={{ color: T.textFaint, fontSize: 10 }}>
                        {projs.length} project{projs.length > 1 ? "s" : ""}
                      </p>
                    </div>
                    <p
                      style={{
                        color: ac,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                      }}
                    >
                      {avg}%
                    </p>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {contactProj && (
        <ContactSheet
          p={contactProj}
          onClose={() => setContactProj(null)}
          T={T}
        />
      )}
    </div>
  )
}
