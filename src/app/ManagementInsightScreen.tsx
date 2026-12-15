import { useState, useMemo, useEffect } from "react"
import { useTheme, ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"
import { HC_DATA, photoFromName, photoFromNuc, type MPData } from "./appData"
import rkbFullData from "./data/rkb_full_data.json"
import { MPDetail } from "./PeoplePulseScreen"
import {
  MGMT_TEAM,
  MGMT_LEVEL_SHORT,
  MGMT_LEVEL_COLOR,
  CABANG_COLOR,
  MANAGER_PROJECTS,
  genMgmtActivitiesForMember,
  REAL_PROJECT_DIRECTORY,
  projectBranch,
  type MgmtMember,
} from "./MgmtScreen"
import ChevronLeftRoundedIcon from "@/icons/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@/icons/ChevronRightRounded"
import CloseRoundedIcon from "@/icons/CloseRounded"
import PhoneRoundedIcon from "@/icons/PhoneRounded"
import WarningRoundedIcon from "@/icons/WarningRounded"
import CheckCircleRoundedIcon from "@/icons/CheckCircleRounded"
import EngineeringRoundedIcon from "@/icons/EngineeringRounded"
import AssessmentRoundedIcon from "@/icons/AssessmentRounded"
import SearchRoundedIcon from "@/icons/SearchRounded"
import AssignmentTurnedInRoundedIcon from "@/icons/AssignmentTurnedInRounded"
import FingerprintRoundedIcon from "@/icons/FingerprintRounded"
import WorkRoundedIcon from "@/icons/WorkRounded"
import HourglassEmptyRoundedIcon from "@/icons/HourglassEmptyRounded"
import AccountCircleRoundedIcon from "@/icons/AccountCircleRounded"
import BadgeRoundedIcon from "@/icons/BadgeRounded"
import EmailRoundedIcon from "@/icons/EmailRounded"
import CalendarMonthRoundedIcon from "@/icons/CalendarMonthRounded"
import StarRoundedIcon from "@/icons/StarRounded"
import ArticleRoundedIcon from "@/icons/ArticleRounded"
import FamilyRestroomRoundedIcon from "@/icons/FamilyRestroomRounded"
import ContactPhoneRoundedIcon from "@/icons/ContactPhoneRounded"
import WhatsAppIcon from "@/icons/WhatsApp"
import FilterListRoundedIcon from "@/icons/FilterListRounded"
import TrendingUpRoundedIcon from "@/icons/TrendingUpRounded"
import TrendingDownRoundedIcon from "@/icons/TrendingDownRounded"
import HistoryRoundedIcon from "@/icons/HistoryRounded"
import PersonAddRoundedIcon from "@/icons/PersonAddRounded"
import ForumRoundedIcon from "@/icons/ForumRounded"
import VisibilityRoundedIcon from "@/icons/VisibilityRounded"
import LocationOnRoundedIcon from "@/icons/LocationOnRounded"
import GroupsRoundedIcon from "@/icons/GroupsRounded"
import ManageAccountsRoundedIcon from "@/icons/ManageAccountsRounded"
import AccessTimeRoundedIcon from "@/icons/AccessTimeRounded"
import PersonOffRoundedIcon from "@/icons/PersonOffRounded"
import FactCheckRoundedIcon from "@/icons/FactCheckRounded"
import ArrowForwardRoundedIcon from "@/icons/ArrowForwardRounded"
import ScheduleRoundedIcon from "@/icons/ScheduleRounded"
import ReplyRoundedIcon from "@/icons/ReplyRounded"
import SendRoundedIcon from "@/icons/SendRounded"
import TodayRoundedIcon from "@/icons/TodayRounded"
import OpenInNewRoundedIcon from "@/icons/OpenInNewRounded"
import BranchRKBPeriodicDetailScreen, {
  BRANCH_RKB_SUMMARY,
  NATIONAL_RKB_TOTAL,
  type BranchRkbSummaryItem,
} from "./BranchRKBPeriodicScreen"
import BodBranchAttendanceScreen, {
  computeBodAttendanceReport,
  BOD_MONTH_START_ISO,
  BOD_TODAY_ISO,
} from "./BodBranchAttendanceScreen"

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
export const PROJECTS: Proj[] = [
  {
    id: "p01",
    name: "CIPUTRA WORLD JAKARTA ESTATE",
    branch: "Jakarta",
    pt: "Mall",
    manpower: 400,
    present: 372,
    late: 18,
    notIn: 10,
    periodicUploaded: 48,
    periodicTotal: 48,
    lastVisitDate: "2026-09-22",
    fm: { name: "MUHAMMAD AMIR YAHYA", phone: "0811-1001-2001" },
    om: { name: "ANGRI SASETIO", phone: "0821-2001-3001" },
    gm: { name: "YONGKI WIDYARI", phone: "0812-1100-2200" },
  },
  {
    id: "p02",
    name: "SEQUIS TOWER",
    branch: "Jakarta",
    pt: "Office",
    manpower: 180,
    present: 108,
    late: 12,
    notIn: 60,
    periodicUploaded: 42,
    periodicTotal: 45,
    lastVisitDate: "2026-08-15",
    fm: { name: "BERLIN SIAGIAN", phone: "0812-1002-2002" },
    om: { name: "ANGRI SASETIO", phone: "0821-2001-3001" },
    gm: { name: "YONGKI WIDYARI", phone: "0812-1100-2200" },
  },
  {
    id: "p03",
    name: "DARMAWANGSA SQUARE",
    branch: "Jakarta",
    pt: "Mall",
    manpower: 320,
    present: 298,
    late: 14,
    notIn: 8,
    periodicUploaded: 40,
    periodicTotal: 40,
    lastVisitDate: "2026-09-18",
    fm: { name: "BERLIN SIAGIAN", phone: "0813-1003-2003" },
    om: { name: "ANGRI SASETIO", phone: "0822-2002-3002" },
    gm: { name: "YONGKI WIDYARI", phone: "0812-1100-2200" },
  },
  {
    id: "p04",
    name: "CAPITAL PLACE ESTATE",
    branch: "Jakarta",
    pt: "Office",
    manpower: 220,
    present: 210,
    late: 6,
    notIn: 4,
    periodicUploaded: 32,
    periodicTotal: 32,
    lastVisitDate: "2026-09-25",
    fm: { name: "ALPIAN", phone: "0851-1004-2004" },
    om: { name: "ANGRI SASETIO", phone: "0822-2002-3002" },
    gm: { name: "YONGKI WIDYARI", phone: "0812-1100-2200" },
  },
  {
    id: "p05",
    name: "APARTEMENT PIK TOKYO RIVERSIDE",
    branch: "Jakarta",
    pt: "Hotel/Apt",
    manpower: 150,
    present: 140,
    late: 6,
    notIn: 4,
    periodicUploaded: 24,
    periodicTotal: 24,
    lastVisitDate: "2026-09-15",
    fm: { name: "Dian Permata", phone: "0812-1005-2005" },
    om: { name: "ANGRI SASETIO", phone: "0822-2002-3002" },
    gm: { name: "YONGKI WIDYARI", phone: "0812-1100-2200" },
  },
  {
    id: "p06",
    name: "PT. NIPPON INDOSARI CORPINDO TBK - PLANT CBT",
    branch: "Jawa Barat",
    pt: "Industry",
    manpower: 200,
    present: 186,
    late: 8,
    notIn: 6,
    periodicUploaded: 28,
    periodicTotal: 32,
    lastVisitDate: "2026-08-28",
    fm: { name: "SARIPUDIN", phone: "0813-1006-2006" },
    om: { name: "RISMAN EFENDY", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p07",
    name: "BANDUNG ELECTRONIC CENTRE",
    branch: "Jawa Barat",
    pt: "Mall",
    manpower: 160,
    present: 152,
    late: 5,
    notIn: 3,
    periodicUploaded: 26,
    periodicTotal: 26,
    lastVisitDate: "2026-09-20",
    fm: { name: "SUMARNA", phone: "0812-1007-2007" },
    om: { name: "RISMAN EFENDY", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p08",
    name: "MALL METROPOLITAN BEKASI - PUBLIC AREA",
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
    om: { name: "RISMAN EFENDY", phone: "0821-2003-3003" },
    gm: { name: "Siti Amalia", phone: "0821-2200-3300" },
  },
  {
    id: "p09",
    name: "CIPUTRA MALL SEMARANG",
    branch: "Jawa Tengah",
    pt: "Mall",
    manpower: 180,
    present: 148,
    late: 8,
    notIn: 24,
    periodicUploaded: 28,
    periodicTotal: 28,
    lastVisitDate: "2026-08-30",
    fm: { name: "AGUNG WARSITO", phone: "0822-1009-2009" },
    om: { name: "AGUNG ERNAWANTO", phone: "0813-2004-3004" },
    gm: { name: "Bambang Priyono", phone: "0813-3300-4400" },
  },
  {
    id: "p10",
    name: "MALL PARAGON",
    branch: "Jawa Tengah",
    pt: "Mall",
    manpower: 120,
    present: 82,
    late: 6,
    notIn: 32,
    periodicUploaded: 38,
    periodicTotal: 42,
    lastVisitDate: "2026-08-10",
    fm: { name: "AGUNG WARSITO", phone: "0812-1010-2010" },
    om: { name: "AGUNG ERNAWANTO", phone: "0813-2004-3004" },
    gm: { name: "Bambang Priyono", phone: "0813-3300-4400" },
  },
  {
    id: "p11",
    name: "TUNJUNGAN PLAZA 5 MALL",
    branch: "Jawa Timur",
    pt: "Mall",
    manpower: 210,
    present: 200,
    late: 6,
    notIn: 4,
    periodicUploaded: 34,
    periodicTotal: 34,
    lastVisitDate: "2026-09-28",
    fm: { name: "DEWI ROHMATUN NABILA", phone: "0851-1011-2011" },
    om: { name: "DOEDIK", phone: "0822-2005-3005" },
    gm: { name: "Dedy Kusuma", phone: "0822-4400-5500" },
  },
  {
    id: "p12",
    name: "CIPUTRA WORLD SURABAYA II",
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
    om: { name: "DOEDIK", phone: "0822-2005-3005" },
    gm: { name: "Dedy Kusuma", phone: "0822-4400-5500" },
  },
  {
    id: "p13",
    name: "CENTRE POINT MALL",
    branch: "Sumatera",
    pt: "Mall",
    manpower: 150,
    present: 140,
    late: 6,
    notIn: 4,
    periodicUploaded: 22,
    periodicTotal: 22,
    lastVisitDate: "2026-09-17",
    fm: { name: "LISBETH HUTAURUK", phone: "0821-1013-2013" },
    om: { name: "Irwan Fadli", phone: "0851-2006-3006" },
    gm: { name: "Ferry Gunawan", phone: "0851-5500-6600" },
  },
  {
    id: "p14",
    name: "INDOOR DELI PARK MALL (CLEANING)",
    branch: "Sumatera",
    pt: "Mall",
    manpower: 180,
    present: 170,
    late: 6,
    notIn: 4,
    periodicUploaded: 28,
    periodicTotal: 28,
    lastVisitDate: "2026-09-22",
    fm: { name: "LISBETH HUTAURUK", phone: "0812-1014-2014" },
    om: { name: "Irwan Fadli", phone: "0851-2006-3006" },
    gm: { name: "Ferry Gunawan", phone: "0851-5500-6600" },
  },
  {
    id: "p15",
    name: "LEVEL 21 MALL",
    branch: "Bali",
    pt: "Mall",
    manpower: 120,
    present: 116,
    late: 3,
    notIn: 1,
    periodicUploaded: 20,
    periodicTotal: 20,
    lastVisitDate: "2026-09-30",
    fm: { name: "I MADE GUNAWAN ADI SAPUTRA", phone: "0878-1015-2015" },
    om: { name: "BODI KENCANA", phone: "0878-2007-3007" },
    gm: { name: "I Made Wirawan", phone: "0878-6600-7700" },
  },
  {
    id: "p16",
    name: "DISCOVERY MALL BALI",
    branch: "Bali",
    pt: "Mall",
    manpower: 90,
    present: 86,
    late: 3,
    notIn: 1,
    periodicUploaded: 16,
    periodicTotal: 16,
    lastVisitDate: "2026-09-26",
    fm: { name: "IKADEK FRADITA ADRIANA", phone: "0812-1016-2016" },
    om: { name: "BODI KENCANA", phone: "0878-2007-3007" },
    gm: { name: "I Made Wirawan", phone: "0878-6600-7700" },
  },
  {
    id: "p17",
    name: "CAREFAST HO",
    branch: "RRA",
    pt: "Office",
    manpower: 100,
    present: 74,
    late: 8,
    notIn: 18,
    periodicUploaded: 18,
    periodicTotal: 22,
    lastVisitDate: "2026-08-05",
    fm: { name: "Bambang Reza", phone: "0822-1017-2017" },
    om: { name: "A MASDAR IRAWAN", phone: "0813-2008-3008" },
    gm: { name: "BAMBANG BASUKI RAHMAT", phone: "0812-7700-8800" },
  },
  {
    id: "p18",
    name: "MENARA BIDAKARA",
    branch: "RRA",
    pt: "Office",
    manpower: 80,
    present: 73,
    late: 5,
    notIn: 2,
    periodicUploaded: 14,
    periodicTotal: 14,
    lastVisitDate: "2026-08-18",
    fm: { name: "Yusuf Malik", phone: "0821-1018-2018" },
    om: { name: "SUMARTONO", phone: "0813-2008-3008" },
    gm: { name: "SUPRAYITNO", phone: "0812-7700-8800" },
  },
]

export function getProjectPic(projectName: string) {
  const norm = (projectName || "").toLowerCase().replace(/[^a-z0-9]/g, "")
  const found = PROJECTS.find((p) => {
    const pNorm = p.name.toLowerCase().replace(/[^a-z0-9]/g, "")
    return pNorm === norm || pNorm.includes(norm) || norm.includes(pNorm)
  })
  const hash = Math.abs(
    norm.split("").reduce((acc, c) => acc * 31 + c.charCodeAt(0), 0),
  )

  // Format visit dates for November 2026
  const gmDay = 4 + (hash % 10)
  const fmDay = 15 + ((hash * 7) % 5)
  const gmLastVisit = `${String(gmDay).padStart(2, "0")} Nov 2026`
  const fmLastVisit = `${String(fmDay).padStart(2, "0")} Nov 2026`
  const gmDaysAgo = 20 - gmDay
  const fmDaysAgo = 20 - fmDay

  if (found) {
    return {
      gm: {
        ...found.gm,
        lastVisit: gmLastVisit,
        lastVisitNote: `${gmDaysAgo} days ago`,
        visitType: "Routine Visit",
      },
      fm: {
        ...found.fm,
        lastVisit: fmLastVisit,
        lastVisitNote: `${fmDaysAgo} days ago`,
        visitType: "Field Inspection",
      },
      om: found.om,
      branch: found.branch,
    }
  }
  return {
    gm: {
      name: "YONGKI WIDYARI",
      phone: "0812-1100-2200",
      lastVisit: gmLastVisit,
      lastVisitNote: `${gmDaysAgo} days ago`,
      visitType: "Routine Visit",
    },
    fm: {
      name: hash % 2 === 0 ? "ALPIAN" : "BERLIN SIAGIAN",
      phone: hash % 2 === 0 ? "0811-1001-2001" : "0812-1002-2002",
      lastVisit: fmLastVisit,
      lastVisitNote: `${fmDaysAgo} days ago`,
      visitType: "Field Inspection",
    },
    om: { name: "ANGRI SASETIO", phone: "0821-2001-3001" },
    branch: "Jakarta",
  }
}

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
      className="fixed inset-0 z-[999] flex flex-col justify-end"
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
function InitialAvatar({ name, size = 38 }: { name: string; size?: number }) {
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

    const Row = ({ p, done }: { p: Proj; done: boolean }) => {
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

  const VisitRow = ({ p, done }: { p: Proj; done: boolean }) => (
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
  const branchBonus: Record<string, number> = {
    "Jawa Tengah": 4,
    RRA: 3,
    "Jawa Timur": 2,
    Sumatera: 1,
    Bali: 0,
    "Jawa Barat": -1,
    Jakarta: -3,
  }
  const bonus = branchBonus[m.cabang] ?? 0
  const salt = period === "year" ? 0xfa3 : 0xfa1
  const floor = (period === "year" ? 82 : 79) + bonus
  const spread = 20
  const base = floor + (wHash(m.nuc, period === "year" ? 8 : 3, salt) % spread)
  if (m.absenStatus === "belum")
    return Math.min(base, (period === "year" ? 89 : 84) + bonus)
  if (m.absenStatus === "terlambat") return Math.min(base, 93 + bonus)
  return Math.min(100, Math.max(70, base))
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
          <p
            style={{
              color: T.textFaint,
              fontSize: 7.5,
              fontWeight: 700,
              marginTop: 1.5,
              lineHeight: 1.2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            Regional: <span style={{ color: CABANG_COLOR[person.cabang === "RRA" ? "Cabang RRA" : person.cabang] ?? ORANGE, fontWeight: 850 }}>{person.cabang === "RRA" ? "Cabang RRA" : person.cabang}</span>
            {person.project ? ` · ${person.project}` : ""}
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
            ? `${person.cabang === "RRA" ? "Cabang RRA" : person.cabang} · ${person.project}`
            : `Joined ${formatDate(person.joinDate)} · ${serviceLength(person.joinDate)}`}
        </p>
        {metric === "tenure" && (
          <p
            style={{
              color: T.textFaint,
              fontSize: 7.5,
              fontWeight: 700,
              marginTop: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            Regional: <span style={{ color: CABANG_COLOR[person.cabang === "RRA" ? "Cabang RRA" : person.cabang] ?? PURPLE, fontWeight: 800 }}>{person.cabang === "RRA" ? "Cabang RRA" : person.cabang}</span>
            {person.project ? ` · ${person.project}` : ""}
          </p>
        )}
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

export const VISIT_REPORT_PROJECTS: VisitReportProject[] = MGMT_TEAM.flatMap(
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
type ProjectDetailSection = "visit" | "rkb" | "attendance"
type ProjectAttendanceType = "management" | "manpower"

const RKB_PERIODIC_TASKS = [
  { id: 1, name: "LANTAI KORIDOR LIFT PASSENGER B1", area: "ALL AREA" },
  { id: 2, name: "SMOKING ROOM", area: "ALL AREA" },
  { id: 3, name: "SIGNAGE BANNER DAN GANTUNG B2", area: "ALL AREA" },
  { id: 4, name: "PILAR BASEMENT (ACTION PLAN)", area: "ALL AREA" },
  { id: 5, name: "LANTAI STUDY ROOM", area: "ALL AREA" },
  { id: 6, name: "LANTAI RUBBER BBQ", area: "ALL AREA" },
  { id: 7, name: "LANTAI 8", area: "ALL AREA" },
  { id: 8, name: "LANTAI 7", area: "ALL AREA" },
  { id: 9, name: "LANTAI 6", area: "ALL AREA" },
  { id: 10, name: "LANTAI 5", area: "ALL AREA" },
  { id: 11, name: "SUMPIT", area: "ALL AREA" },
  { id: 12, name: "RUANG POMPA", area: "ALL AREA" },
  { id: 13, name: "TPS (ACTION PLAN)", area: "ALL AREA" },
  { id: 14, name: "CEILING B2", area: "ALL AREA" },
  { id: 15, name: "LANTAI KONKRET B2", area: "ALL AREA" },
  { id: 16, name: "KRISTALISASI LANTAI MARMER LOBBY", area: "ALL AREA" },
  { id: 17, name: "POLISHING VINYL KORIDOR", area: "ALL AREA" },
  { id: 18, name: "SCRUBBING LANTAI BASEMENT B1", area: "ALL AREA" },
  { id: 19, name: "HIGH DUSTING CEILING LOBBY", area: "ALL AREA" },
  { id: 20, name: "WASHING CARPET MEETING ROOM", area: "ALL AREA" },
]
const VISIT_ACTIVITY_COLOR: Record<VisitActivityType, string> = {
  Routine: "#EAB308",
  Inspection: RED,
  Meeting: GREEN,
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
  const monthName = isCurrent ? "November 2026" : "October 2026"
  const periodTitle = isCurrent ? "This Month" : "Last Month"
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
    "Daily cleanliness inspection, manpower attendance check & shift readiness.",
    "Public area monitoring, main lobby neatness & restroom sanitation standards.",
    "Daily checklist review, chemical cleaning stock & equipment availability.",
    "Team leader briefing & tenant satisfaction evaluation across building areas.",
    "Facade glass cleaning check, tenant corridor & operational waste handling.",
  ]
  const meetingNotes = [
    "Monthly coordination meeting with Building Management & Tenant Relations.",
    "Performance review, manpower attendance KPI evaluation & action plan.",
    "Discussion on scope of work expansion and periodic cleaning evaluation.",
    "Operational audit preparation & building service complaint review.",
  ]
  const sidakNotes = [
    "Spot-check on attendance discipline, full uniform & manpower PPE compliance.",
    "Unannounced inspection of operational machine condition & SOP safety compliance.",
    "Surprise audit of back of house cleanliness & chemical storage organization.",
    "Night shift readiness check & emergency complaint response handling.",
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
      status: "Completed",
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
      status: "Completed",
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
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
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
      ? "Top Priority: No visits recorded yet in 2026 (Schedule Immediately)"
      : (daysSinceLastVisit ?? 0) > 60
        ? "Periodic inspection & operational evaluation needed (Over 2 months since last visit)"
        : "Schedule routine visit before end of month to meet targets"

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
              {manager.cabang} · Project Visit Monitoring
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

        {/* Instant Alert Banner */}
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
                Unvisited Projects Status
              </p>
              <p style={{ color: T.textSub, fontSize: 7.5 }}>
                <span style={{ color: ORANGE, fontWeight: 800 }}>
                  {unvisitedData.unvisitedThisMonth.length} unvisited This Month
                </span>{" "}
                ·{" "}
                <span style={{ color: RED, fontWeight: 900 }}>
                  {unvisitedData.unvisitedThisYear.length} unvisited This Year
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
              This Month ({unvisitedData.unvisitedThisMonth.length})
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
              This Year ({unvisitedData.unvisitedThisYear.length})
            </button>
          </div>
        </div>

        {/* Main Status Toggle (Visited vs Unvisited) */}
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
            <span>Visited ({currentMonthData.projects.length})</span>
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
              Unvisited ({unvisitedData.unvisitedThisMonth.length})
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
                  This Month
                </p>
                <p className="text-[7px] opacity-85">
                  Nov 2026 · {currentMonthData.totalProjects} Projects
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
                  Last Month
                </p>
                <p className="text-[7px] opacity-85">
                  Oct 2026 · {prevMonthData.totalProjects} Projects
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
                  Unvisited This Month
                </p>
                <p className="text-[7px] opacity-85">
                  Nov 2026 · {unvisitedData.unvisitedThisMonth.length} Projects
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
                  Unvisited This Year
                </p>
                <p className="text-[7px] opacity-85">
                  Year 2026 · {unvisitedData.unvisitedThisYear.length} Projects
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
                  TOTAL VISITS {activeVisitedData.periodTitle}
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
                  {activeVisitedData.totalVisits} Visits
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
                  {activeVisitedData.totalProjects} Projects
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
                  Routine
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
                  Inspection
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
                    ? "Critical Category · 0 Visits in 2026"
                    : "No Visits Yet This Month"}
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
                    ? "Unvisited Projects in Year 2026"
                    : "Unvisited Projects in November 2026"}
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
                {filteredUnvisitedProjects.length} Projects
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[7.5px]">
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Branch Scope</span>
                <p style={{ color: T.text, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.allScopeProjects.length} Projects
                </p>
              </div>
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Unvisited This Month</span>
                <p style={{ color: ORANGE, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.unvisitedThisMonth.length} Projects
                </p>
              </div>
              <div
                className="p-1 rounded-lg text-center"
                style={{ background: T.card }}
              >
                <span style={{ color: T.textFaint }}>Unvisited This Year</span>
                <p style={{ color: RED, fontWeight: 900, fontSize: 9 }}>
                  {unvisitedData.unvisitedThisYear.length} Projects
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
              placeholder="Search project..."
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
          {viewCategory === "visited" && (
            <div className="flex gap-1">
              {(
                [
                  { key: "ALL", label: "All" },
                  { key: "Rutin", label: "Routine" },
                  { key: "Meeting", label: "Meeting" },
                  { key: "Sidak", label: "Inspection" },
                ] as const
              ).map((item) => {
                const active = filterType === item.key
                const color =
                  item.key === "ALL"
                    ? ORANGE
                    : item.key === "Rutin"
                      ? GREEN
                      : item.key === "Meeting"
                        ? BLUE
                        : RED
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilterType(item.key)}
                    className="px-2 py-1.5 rounded-lg text-[7.5px] font-black transition-all"
                    style={{
                      background: active ? color : T.inputBg,
                      color: active ? "white" : T.textFaint,
                      border: `1px solid ${active ? color : T.cardBorder}`,
                    }}
                  >
                    {item.label}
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
                  No projects found
                </p>
                <p style={{ color: T.textFaint, fontSize: 8 }}>
                  Try changing search keyword or visit type filter.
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
                              Current Project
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
                            {project.totalVisits}x Visits
                          </span>
                          <span style={{ color: T.textFaint, fontSize: 7 }}>
                            Latest: {project.latestVisitDate}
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
                            Visit Details ({project.visits.length})
                          </span>
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 7,
                              fontWeight: 800,
                            }}
                          >
                            ✓ All Completed
                          </span>
                        </div>

                        {project.visits.map((visit) => {
                          const displayType =
                            visit.type === "Rutin"
                              ? "Routine"
                              : visit.type === "Sidak"
                                ? "Inspection"
                                : visit.type
                          const typeColor =
                            displayType === "Routine"
                              ? GREEN
                              : displayType === "Meeting"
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
                                    {displayType}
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
                                  ✓ {visit.status === "Selesai" ? "Completed" : visit.status}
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
                All projects have been visited!
              </p>
              <p style={{ color: T.textFaint, fontSize: 8 }}>
                No projects were missed in this period.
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
                            🚨 0 Visits in 2026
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
                            Latest: {project.lastVisitDate} (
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
                            ? "Never visited"
                            : `${project.daysSinceLastVisit} days since last visit`}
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
                              <span>✓ Visit Scheduled</span>
                            </>
                          ) : (
                            <span>+ Schedule Visit</span>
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

interface VisitDiscussionThreadModalProps {
  target: {
    entry: {
      project: VisitReportProject
      activity: any
      visitType: "Rutin" | "Meeting" | "Sidak"
      entryKey: string
    }
    dayLabel: string
    dayKey: string
  }
  onClose: () => void
  customMessages?: Array<{
    id: string
    sender: string
    role: string
    message: string
    time: string
    isSelf?: boolean
  }>
  onSendReply: (message: string) => void
  T: any
}

function VisitDiscussionThreadModal({
  target,
  onClose,
  customMessages = [],
  onSendReply,
  T,
}: VisitDiscussionThreadModalProps) {
  const [inputText, setInputText] = useState("")
  const entry = target.entry
  const project = entry.project
  const activity = entry.activity
  const visitType = entry.visitType
  const zoneColor = visitZoneColor(project.zone)

  const visitTypeColor =
    visitType === "Rutin"
      ? { bg: "#EFF6FF", border: "#BFDBFE", text: "#1D4ED8" }
      : visitType === "Meeting"
        ? { bg: "#FAF5FF", border: "#E9D5FF", text: "#7E22CE" }
        : { bg: "#FFF1F2", border: "#FECDD3", text: "#BE123C" }

  const statusColor =
    activity.status === "ok"
      ? GREEN
      : activity.status === "not_ok"
        ? RED
        : ORANGE

  const statusText =
    activity.status === "ok"
      ? activity.item.details[0] || "Good / Sesuai Standar"
      : activity.item.details[1] || "Damaged / Perlu Perbaikan"

  // Base thread messages simulating team group coordination in-app
  const baseMessages = useMemo(() => {
    return [
      {
        id: "msg-1",
        sender: project.manager.nama,
        role: MGMT_LEVEL_SHORT[project.manager.level] || "Manager",
        message: `Laporan kunjungan ${visitType.toLowerCase()} di ${project.name} (${project.zone}) telah diinput. Pengecekan "${activity.item.name}" berstatus: ${statusText}.`,
        time: activity.time,
        isSelf: false,
      },
      {
        id: "msg-2",
        sender: project.manager.level === "GM" ? "Sumartono" : "Yongki Widyari",
        role: project.manager.level === "GM" ? "OM" : "GM",
        message: `Catatan temuan segera dikoordinasikan ke vendor terkait agar dapat diselesaikan sebelum review mingguan.`,
        time: "12:45",
        isSelf: false,
      },
    ]
  }, [project, activity, visitType, statusText])

  const allMessages = [...baseMessages, ...customMessages]

  const quickReplies = [
    "Siap dimonitor 👍",
    "Segera koordinasi vendor 🛠️",
    "Laporan diterima, terima kasih ✅",
    "Minta foto hasil perbaikan 📸",
    "Jadwalkan sidak lanjutan 📋",
  ]

  const handleSend = () => {
    if (!inputText.trim()) return
    onSendReply(inputText.trim())
    setInputText("")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] rounded-t-3xl max-h-[88vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-200"
        style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Pill */}
        <div className="pt-2.5 pb-1.5 flex justify-center">
          <div
            className="w-10 h-1 rounded-full"
            style={{ background: T.divider }}
          />
        </div>

        {/* Header - In-App Group Discussion Vibe */}
        <div
          className="px-5 py-3 flex items-center justify-between border-b"
          style={{ borderColor: T.divider, background: T.card }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: `${ORANGE}15`, color: ORANGE }}
            >
              <ForumRoundedIcon sx={{ fontSize: 18 }} />
            </div>
            <div className="min-w-0">
              <p
                className="text-[12.5px] font-black leading-tight truncate"
                style={{ color: T.text, fontFamily: FPOP }}
              >
                Grup Diskusi Kunjungan
              </p>
              <p className="text-[8.5px] truncate" style={{ color: T.textFaint }}>
                {project.name} · {target.dayLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-95"
            style={{ background: T.inputBg, color: T.textSub }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

        {/* Quoted Visit Detail (Konsep Balas / Quote seperti di Grup Chat) */}
        <div
          className="mx-5 mt-3 p-3 rounded-2xl flex items-center gap-2.5"
          style={{
            background: T.inputBg,
            border: `1px solid ${T.cardBorder}`,
            borderLeft: `4px solid ${ORANGE}`,
          }}
        >
          <div
            style={{
              width: 44,
              height: 38,
              borderRadius: 8,
              overflow: "hidden",
              flexShrink: 0,
              background: T.card,
            }}
          >
            <img
              src={activity.photoUrl}
              alt={activity.item.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <p
                className="text-[9.5px] font-black truncate"
                style={{ color: T.text }}
              >
                {project.manager.nama}
              </p>
              <span
                className="px-1.5 py-0.2 rounded text-[7px] font-bold"
                style={{
                  background: `${zoneColor}20`,
                  color: zoneColor,
                }}
              >
                {MGMT_LEVEL_SHORT[project.manager.level]}
              </span>
              <span
                className="px-1.5 py-0.2 rounded text-[7px] font-black uppercase ml-auto"
                style={{
                  background: visitTypeColor.bg,
                  color: visitTypeColor.text,
                  border: `1px solid ${visitTypeColor.border}`,
                }}
              >
                {visitType}
              </span>
            </div>
            <p
              className="text-[8px] truncate font-medium"
              style={{ color: T.textSub }}
            >
              {activity.item.name} · {project.name}
            </p>
            <div className="flex items-center justify-between mt-1">
              <span
                className="text-[7px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: `${statusColor}18`,
                  color: statusColor,
                }}
              >
                {statusText}
              </span>
              <span style={{ fontSize: 7.5, color: T.textFaint }}>
                {activity.time}
              </span>
            </div>
          </div>
        </div>

        {/* Message Thread (Balas-balasan di dalam grup chat internal dengan padding nyaman) */}
        <div
          className="flex-1 overflow-y-auto px-5 py-3.5 space-y-3"
          style={{ maxHeight: "40vh", scrollbarWidth: "none" }}
        >
          {allMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.isSelf ? "items-end" : "items-start"
              }`}
            >
              <div
                className="max-w-[80%] rounded-2xl px-4 py-2.5 text-left shadow-sm"
                style={{
                  background: msg.isSelf ? `${ORANGE}15` : T.inputBg,
                  border: `1px solid ${
                    msg.isSelf ? `${ORANGE}35` : T.cardBorder
                  }`,
                  borderTopRightRadius: msg.isSelf ? 4 : 16,
                  borderTopLeftRadius: msg.isSelf ? 16 : 4,
                }}
              >
                {!msg.isSelf && (
                  <div className="flex items-center gap-1 mb-1">
                    <span
                      className="text-[8px] font-black"
                      style={{ color: ORANGE, fontFamily: FPOP }}
                    >
                      {msg.sender}
                    </span>
                    <span
                      className="text-[6.5px] font-bold"
                      style={{ color: T.textFaint }}
                    >
                      • {msg.role}
                    </span>
                  </div>
                )}
                <p
                  className="text-[9.5px] leading-relaxed"
                  style={{ color: T.text }}
                >
                  {msg.message}
                </p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span
                    className="text-[7px]"
                    style={{ color: msg.isSelf ? ORANGE : T.textFaint }}
                  >
                    {msg.time}
                  </span>
                  {msg.isSelf && (
                    <span
                      className="text-[8px] font-bold leading-none"
                      style={{ color: ORANGE }}
                    >
                      ✓✓
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-5 pt-1.5 pb-2">
          <p className="text-[7.5px] font-semibold mb-1" style={{ color: T.textFaint }}>
            Respon Cepat:
          </p>
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {quickReplies.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSendReply(chip)}
                className="px-2.5 py-1 rounded-full text-[8px] font-bold whitespace-nowrap transition-all active:scale-95"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                  color: T.textSub,
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Reply Input Form (Balas langsung di sini) */}
        <div
          className="px-5 py-3 border-t flex items-center gap-2"
          style={{ borderColor: T.divider, background: T.card }}
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleSend()
              }
            }}
            placeholder="Tulis balasan untuk tim..."
            className="flex-1 px-3.5 py-2 rounded-xl text-[10px] outline-none"
            style={{
              background: T.inputBg,
              color: T.text,
              border: `1px solid ${T.cardBorder}`,
            }}
          />
          <button
            type="button"
            onClick={handleSend}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
            style={{
              background: ORANGE,
              color: "white",
              boxShadow: `0 2px 6px ${ORANGE}40`,
            }}
          >
            <SendRoundedIcon sx={{ fontSize: 16 }} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── MANAGER ATTENDANCE DETAIL DATA (11 Checked In · 3 Not Checked In) ──────────
const PENDING_MANAGERS = [
  {
    id: "m-pending-1",
    name: "HERI EKA PUTRA",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jakarta",
    phone: "+62 812-9876-5432",
    avatar: photoFromName("HERI EKA PUTRA"),
    scheduledToday: {
      project: "APARTEMEN VERDE TWO LEASING UNIT",
      zone: "Zone A",
      type: "Routine" as const,
      scheduledTime: "08:30 – 16:30",
    },
    lastAttendance: {
      location: "AIR ASIA INDONESIA - REDHOUSE",
      zone: "Zone A",
      date: "Monday, 09 Nov 2026",
      timeRange: "08:15 – 17:00",
      duration: "8h 45m",
      type: "Routine Inspection",
      status: "Verified Check-out",
    },
    reason: "En route / Pending On-Site Check-In",
  },
  {
    id: "m-pending-2",
    name: "RISMAN EFENDY",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jawa Barat",
    phone: "+62 813-8765-4321",
    avatar: photoFromName("RISMAN EFENDY"),
    scheduledToday: {
      project: "CIBINONG CITY MALL",
      zone: "Zone B",
      type: "Meeting" as const,
      scheduledTime: "09:00 – 17:00",
    },
    lastAttendance: {
      location: "BANDAR UDARA KERTAJATI - MAJALENGKA",
      zone: "Main Terminal",
      date: "Monday, 09 Nov 2026",
      timeRange: "08:40 – 17:15",
      duration: "8h 35m",
      type: "Client Coordination Meeting",
      status: "Verified Check-out",
    },
    reason: "Client Coordination / Pending Geofence",
  },
  {
    id: "m-pending-3",
    name: "DOEDIK",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jawa Timur",
    phone: "+62 811-7654-3210",
    avatar: photoFromName("DOEDIK"),
    scheduledToday: {
      project: "TUNJUNGAN PLAZA 5 MALL",
      zone: "Zone A",
      type: "Sidak" as const,
      scheduledTime: "10:00 – 18:00",
    },
    lastAttendance: {
      location: "CIPUTRA WORLD SURABAYA II",
      zone: "Retail Area",
      date: "Monday, 09 Nov 2026",
      timeRange: "09:05 – 17:30",
      duration: "8h 25m",
      type: "Surprise Inspection (Sidak)",
      status: "Verified Check-out",
    },
    reason: "Afternoon Shift / En route to Mall",
  },
]

const CHECKED_IN_MANAGERS = [
  {
    id: "m-checked-1",
    name: "YONGKI WIDYARI",
    role: "GM" as const,
    roleTitle: "General Manager",
    cabang: "Jakarta",
    phone: "+62 812-1111-2222",
    avatar: photoFromName("YONGKI WIDYARI"),
    project: "MARKETING GALLERY FOUR SEASONS RESIDENCE",
    zone: "Zone A",
    type: "Inspection" as const,
    checkInTime: "08:01",
    expectedCheckOut: "16:30",
    status: "On-Site Active",
  },
  {
    id: "m-checked-2",
    name: "BAMBANG BASUKI RAHMAT",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jakarta",
    phone: "+62 812-2222-3333",
    avatar: photoFromName("BAMBANG BASUKI RAHMAT"),
    project: "CIPUTRA WORLD JAKARTA ESTATE",
    zone: "Zone B",
    type: "Routine" as const,
    checkInTime: "07:30",
    expectedCheckOut: "16:00",
    status: "On-Site Active",
  },
  {
    id: "m-checked-3",
    name: "SUPRAYITNO",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jakarta",
    phone: "+62 812-3333-4444",
    avatar: photoFromName("SUPRAYITNO"),
    project: "CIPUTRA WORLD JAKARTA FACILITY",
    zone: "Zone A",
    type: "Routine" as const,
    checkInTime: "08:15",
    expectedCheckOut: "16:45",
    status: "On-Site Active",
  },
  {
    id: "m-checked-4",
    name: "ARI KURNIANTO",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jawa Tengah",
    phone: "+62 812-4444-5555",
    avatar: photoFromName("ARI KURNIANTO"),
    project: "TRANSMART SETIABUDI SEMARANG",
    zone: "Zone A",
    type: "Meeting" as const,
    checkInTime: "09:10",
    expectedCheckOut: "17:30",
    status: "On-Site Active",
  },
  {
    id: "m-checked-5",
    name: "MUHAMMAD AMIR YAHYA",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Cabang RRA",
    phone: "+62 812-5555-6666",
    avatar: photoFromName("MUHAMMAD AMIR YAHYA"),
    project: "PLN - PLTP LAHENDONG I & II",
    zone: "Area Substation",
    type: "Routine" as const,
    checkInTime: "09:45",
    expectedCheckOut: "17:45",
    status: "On-Site Active",
  },
  {
    id: "m-checked-6",
    name: "SUMARTONO",
    role: "OM" as const,
    roleTitle: "Operation Manager",
    cabang: "Jakarta",
    phone: "+62 812-6666-7777",
    avatar: photoFromName("SUMARTONO"),
    project: "AIR ASIA INDONESIA - REDHOUSE",
    zone: "Zone C",
    type: "Routine" as const,
    checkInTime: "08:20",
    expectedCheckOut: "17:00",
    status: "On-Site Active",
  },
  {
    id: "m-checked-7",
    name: "HENDI SAPUTRA",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jakarta",
    phone: "+62 812-7777-8888",
    avatar: photoFromName("HENDI SAPUTRA"),
    project: "AIR ASIA INDONESIA - SOETA",
    zone: "Zone 1",
    type: "Routine" as const,
    checkInTime: "08:35",
    expectedCheckOut: "17:00",
    status: "On-Site Active",
  },
  {
    id: "m-checked-8",
    name: "FARAH VIRGI PUTRI SHAFIRRA",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jawa Barat",
    phone: "+62 812-8888-9999",
    avatar: photoFromName("FARAH VIRGI PUTRI SHAFIRRA"),
    project: "APARTMENT VASANTA INNOPARK",
    zone: "Tower A",
    type: "Routine" as const,
    checkInTime: "08:50",
    expectedCheckOut: "17:15",
    status: "On-Site Active",
  },
  {
    id: "m-checked-9",
    name: "DENI PERMANA",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jawa Barat",
    phone: "+62 812-9999-0000",
    avatar: photoFromName("DENI PERMANA"),
    project: "BANDAR UDARA KERTAJATI - MAJALENGKA",
    zone: "Terminal 1",
    type: "Routine" as const,
    checkInTime: "08:10",
    expectedCheckOut: "16:40",
    status: "On-Site Active",
  },
  {
    id: "m-checked-10",
    name: "ADE ANA",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jawa Barat",
    phone: "+62 813-1122-3344",
    avatar: photoFromName("ADE ANA"),
    project: "ANUGRAH PROPERTY ISTANA BERJAYA",
    zone: "Main Lobby",
    type: "Routine" as const,
    checkInTime: "08:40",
    expectedCheckOut: "17:00",
    status: "On-Site Active",
  },
  {
    id: "m-checked-11",
    name: "SUHERMAN",
    role: "FM" as const,
    roleTitle: "Facility Manager",
    cabang: "Jawa Tengah",
    phone: "+62 813-2233-4455",
    avatar: photoFromName("SUHERMAN"),
    project: "CENTRAL CITY SEMARANG",
    zone: "Zone A",
    type: "Routine" as const,
    checkInTime: "09:00",
    expectedCheckOut: "17:15",
    status: "On-Site Active",
  },
]

function ManagerAttendanceDetailModal({
  isOpen,
  initialTab = "pending",
  onClose,
  T,
}: {
  isOpen: boolean
  initialTab?: "pending" | "checkedIn"
  onClose: () => void
  T: any
}) {
  const [activeTab, setActiveTab] = useState<"pending" | "checkedIn">(initialTab)

  useEffect(() => {
    setActiveTab(initialTab)
  }, [initialTab])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] rounded-t-3xl max-h-[88vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-200"
        style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Pill */}
        <div className="pt-2.5 pb-1.5 flex justify-center">
          <div
            className="w-10 h-1 rounded-full"
            style={{ background: T.divider }}
          />
        </div>

        {/* Modal Header */}
        <div
          className="px-4 py-3 flex items-center justify-between border-b"
          style={{ borderColor: T.divider, background: T.card }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: `${ORANGE}15`, color: ORANGE }}
            >
              <FingerprintRoundedIcon sx={{ fontSize: 18 }} />
            </div>
            <div className="min-w-0">
              <p
                className="text-[13px] font-black leading-tight truncate"
                style={{ color: T.text, fontFamily: FPOP }}
              >
                On-Site Manager Attendance
              </p>
              <p className="text-[8.5px] truncate" style={{ color: T.textFaint }}>
                Today · 10 Nov 2026 · Planning vs Realization
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-95"
            style={{ background: T.inputBg, color: T.textSub }}
          >
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-4 pt-3 pb-2 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("pending")}
            className="flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all text-[10px] font-black"
            style={
              activeTab === "pending"
                ? {
                    background: `${RED}14`,
                    color: RED,
                    border: `1.5px solid ${RED}`,
                  }
                : {
                    background: T.inputBg,
                    color: T.textSub,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            <WarningRoundedIcon sx={{ fontSize: 13, color: activeTab === "pending" ? RED : T.textFaint }} />
            <span>Not Checked In</span>
            <span
              className="px-1.5 py-0.2 rounded-full text-[8.5px] font-black"
              style={{
                background: activeTab === "pending" ? RED : `${RED}20`,
                color: activeTab === "pending" ? "#FFFFFF" : RED,
              }}
            >
              3
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("checkedIn")}
            className="flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all text-[10px] font-black"
            style={
              activeTab === "checkedIn"
                ? {
                    background: `${GREEN}14`,
                    color: GREEN,
                    border: `1.5px solid ${GREEN}`,
                  }
                : {
                    background: T.inputBg,
                    color: T.textSub,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 13, color: activeTab === "checkedIn" ? GREEN : T.textFaint }} />
            <span>Checked In</span>
            <span
              className="px-1.5 py-0.2 rounded-full text-[8.5px] font-black"
              style={{
                background: activeTab === "checkedIn" ? GREEN : `${GREEN}20`,
                color: activeTab === "checkedIn" ? "#FFFFFF" : GREEN,
              }}
            >
              11
            </span>
          </button>
        </div>

        {/* Content list (Lebih tipis spasi antar list) */}
        <div
          className="flex-1 overflow-y-auto px-4 py-2 space-y-1.5"
          style={{ scrollbarWidth: "none" }}
        >
          {activeTab === "pending" ? (
            <>
              {/* Alert Notice */}
              <div
                className="p-2 rounded-xl flex items-start gap-2 text-left"
                style={{
                  background: `${RED}0A`,
                  border: `1px solid ${RED}25`,
                }}
              >
                <WarningRoundedIcon sx={{ fontSize: 14, color: RED, flexShrink: 0, marginTop: "1px" }} />
                <p className="text-[8px] leading-relaxed" style={{ color: T.textSub }}>
                  <strong className="text-rose-600 font-extrabold">3 managers</strong> have planned on-site visits today but have not yet recorded attendance.
                </p>
              </div>

              {/* Pending managers cards - Ultra compact spacing */}
              {PENDING_MANAGERS.map((mgr) => (
                <div
                  key={mgr.id}
                  className="rounded-2xl p-2.5 text-left transition-all"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.02)",
                  }}
                >
                  {/* Manager Header Row */}
                  <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b" style={{ borderColor: T.divider }}>
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          overflow: "hidden",
                          flexShrink: 0,
                          border: `1.5px solid ${ORANGE}40`,
                        }}
                      >
                        <img
                          src={mgr.avatar}
                          alt={mgr.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-[9.5px] font-black truncate" style={{ color: T.text, fontFamily: FPOP }}>
                            {mgr.name}
                          </p>
                          <span
                            className="px-1.5 py-0.2 rounded text-[7px] font-black"
                            style={{ background: `${BLUE}18`, color: BLUE }}
                          >
                            {mgr.role}
                          </span>
                        </div>
                        <p className="text-[7.5px] truncate" style={{ color: T.textFaint }}>
                          {mgr.roleTitle} · <span style={{ color: T.textSub, fontWeight: 700 }}>{mgr.cabang}</span>
                        </p>
                      </div>
                    </div>

                    {/* WhatsApp Reminder Button */}
                    <a
                      href={`https://wa.me/${mgr.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Halo Pak ${mgr.name}, mohon konfirmasi dan lakukan absensi kehadiran kunjungan untuk project ${mgr.scheduledToday.project} hari ini. Terima kasih.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 rounded-full flex items-center gap-1 active:scale-95 transition-transform"
                      style={{
                        background: "#25D36615",
                        border: "1px solid #25D36640",
                        color: "#16A34A",
                        fontSize: 8,
                        fontWeight: 900,
                      }}
                    >
                      <WhatsAppIcon sx={{ fontSize: 11, color: "#16A34A" }} />
                      <span>Remind</span>
                    </a>
                  </div>

                  {/* Scheduled Today Section */}
                  <div className="mb-1.5 p-1.5 rounded-lg" style={{ background: T.inputBg }}>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[7px] font-extrabold uppercase tracking-wider" style={{ color: T.textFaint }}>
                        Planned Visit Today (10 Nov 2026)
                      </span>
                      <span
                        className="px-1 py-0.2 rounded text-[6.5px] font-bold"
                        style={{
                          background:
                            mgr.scheduledToday.type === "Routine"
                              ? `${BLUE}15`
                              : mgr.scheduledToday.type === "Meeting"
                              ? `${PURPLE}15`
                              : `${RED}15`,
                          color:
                            mgr.scheduledToday.type === "Routine"
                              ? BLUE
                              : mgr.scheduledToday.type === "Meeting"
                              ? PURPLE
                              : RED,
                        }}
                      >
                        {mgr.scheduledToday.type}
                      </span>
                    </div>
                    <p className="text-[9px] font-black truncate" style={{ color: T.text }}>
                      {mgr.scheduledToday.project}
                    </p>
                    <div className="flex items-center justify-between text-[7px] mt-0.5" style={{ color: T.textFaint }}>
                      <span>Schedule: <strong style={{ color: T.textSub }}>{mgr.scheduledToday.scheduledTime}</strong></span>
                      <span className="text-rose-600 font-extrabold flex items-center gap-0.5">
                        ● Pending Check-In
                      </span>
                    </div>
                  </div>

                  {/* Last Attendance Details (Dimana dan jam berapa sampai berapa) */}
                  <div
                    className="p-2 rounded-lg text-left"
                    style={{
                      background: `${BLUE}08`,
                      border: `1px solid ${BLUE}22`,
                      borderLeft: `3px solid ${BLUE}`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className="text-[7px] font-black uppercase tracking-wider flex items-center gap-1"
                        style={{ color: BLUE }}
                      >
                        <ScheduleRoundedIcon sx={{ fontSize: 10 }} />
                        Last Recorded Attendance
                      </span>
                      <span className="text-[7px] font-semibold" style={{ color: T.textFaint }}>
                        {mgr.lastAttendance.date}
                      </span>
                    </div>

                    {/* Dimana (Location) */}
                    <div className="flex items-start gap-1 mb-1">
                      <LocationOnRoundedIcon sx={{ fontSize: 11, color: BLUE, flexShrink: 0, marginTop: "1px" }} />
                      <div className="min-w-0">
                        <p className="text-[8px] font-black leading-tight" style={{ color: T.text }}>
                          {mgr.lastAttendance.location}
                        </p>
                        <p className="text-[7px]" style={{ color: T.textFaint }}>
                          {mgr.lastAttendance.zone} · {mgr.lastAttendance.type}
                        </p>
                      </div>
                    </div>

                    {/* Jam Berapa Sampai Berapa (Hours) */}
                    <div
                      className="pt-1 border-t flex items-center justify-between"
                      style={{ borderColor: `${BLUE}18` }}
                    >
                      <div className="flex items-center gap-1 text-[7.5px]">
                        <span style={{ color: T.textFaint }}>Hours:</span>
                        <span className="font-black px-1.5 py-0.2 rounded" style={{ background: `${BLUE}18`, color: BLUE }}>
                          {mgr.lastAttendance.timeRange}
                        </span>
                        <span className="font-bold" style={{ color: T.textSub }}>
                          ({mgr.lastAttendance.duration})
                        </span>
                      </div>
                      <span className="text-[7px] font-bold text-emerald-600">
                        ✓ {mgr.lastAttendance.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              {/* Checked In Banner */}
              <div
                className="p-2 rounded-xl flex items-start gap-2 text-left"
                style={{
                  background: `${GREEN}0A`,
                  border: `1px solid ${GREEN}25`,
                }}
              >
                <CheckCircleRoundedIcon sx={{ fontSize: 14, color: GREEN, flexShrink: 0, marginTop: "1px" }} />
                <p className="text-[8px] leading-relaxed" style={{ color: T.textSub }}>
                  <strong className="text-emerald-600 font-extrabold">11 managers</strong> have verified their presence and started on-site activities today.
                </p>
              </div>

              {/* Checked In Managers list */}
              {CHECKED_IN_MANAGERS.map((mgr) => (
                <div
                  key={mgr.id}
                  className="rounded-2xl p-2 flex items-center gap-2 text-left"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      overflow: "hidden",
                      flexShrink: 0,
                      border: `1.5px solid ${GREEN}40`,
                    }}
                  >
                    <img
                      src={mgr.avatar}
                      alt={mgr.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[9px] font-black truncate" style={{ color: T.text, fontFamily: FPOP }}>
                        {mgr.name}
                      </p>
                      <span
                        className="px-1 py-0.2 rounded text-[6.5px] font-black"
                        style={{
                          background:
                            mgr.role === "GM"
                              ? `${PURPLE}18`
                              : mgr.role === "OM"
                              ? `${BLUE}18`
                              : `${TEAL}18`,
                          color:
                            mgr.role === "GM"
                              ? PURPLE
                              : mgr.role === "OM"
                              ? BLUE
                              : TEAL,
                        }}
                      >
                        {mgr.role}
                      </span>
                      <span className="text-[7px] font-bold text-emerald-600 ml-auto">
                        In: {mgr.checkInTime}
                      </span>
                    </div>
                    <p className="text-[7.5px] truncate mt-0.5" style={{ color: T.textSub }}>
                      {mgr.project}
                    </p>
                    <div className="flex items-center justify-between text-[6.5px] mt-0.5" style={{ color: T.textFaint }}>
                      <span>{mgr.cabang} · {mgr.zone}</span>
                      <span className="text-emerald-600 font-bold">✓ Verified On-Site</span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div
          className="px-4 py-2.5 border-t flex justify-end"
          style={{ borderColor: T.divider, background: T.card }}
        >
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 rounded-xl text-[10px] font-black active:opacity-80 transition-opacity"
            style={{ background: T.inputBg, color: T.textSub, border: `1px solid ${T.cardBorder}` }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export function VisitReportingScreen({
  onBack,
  initialBranch = "All",
  initialSelected = null,
  initialSection = "visit",
  T,
}: {
  onBack: () => void
  initialBranch?: string
  initialSelected?: VisitReportProject | null
  initialSection?: ProjectDetailSection
  T: any
}) {
  const [branch, setBranch] = useState(initialBranch)
  const [reportingTab, setReportingTab] =
    useState<"summary" | "projects">("summary")
  const [zone, setZone] = useState("All")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<VisitReportProject | null>(initialSelected)
  const [reportDay, setReportDay] = useState(18)
  const [reportMonth, setReportMonth] = useState(7)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [allFeedOpen, setAllFeedOpen] = useState(false)
  const [managerAttendanceModalOpen, setManagerAttendanceModalOpen] = useState(false)
  const [managerAttendanceTab, setManagerAttendanceTab] = useState<"pending" | "checkedIn">("pending")
  const [selectedManager, setSelectedManager] = useState<MgmtMember | null>(
    null,
  )
  const [projectSection, setProjectSection] =
    useState<ProjectDetailSection>(initialSection)
  const [rkbDay, setRkbDay] = useState(18)
  const [rkbSearch, setRkbSearch] = useState("")
  const [attendanceType, setAttendanceType] =
    useState<ProjectAttendanceType>("management")
  const [mgmtVisitPeriod, setMgmtVisitPeriod] =
    useState<"monthly" | "yearly">("monthly")
  const [visitedProjectsManager, setVisitedProjectsManager] = useState<MgmtMember | null>(null)
  const [attendanceDay, setAttendanceDay] = useState(1)
  const [manpowerFilter, setManpowerFilter] =
    useState<"all" | "hadir" | "lembur" | "tidak_hadir">("all")
  const [selectedPerson, setSelectedPerson] = useState<MPData | null>(null)
  const [waReplyTarget, setWaReplyTarget] = useState<{
    entry: any
    dayLabel: string
    dayKey: string
  } | null>(null)
  const [customReplies, setCustomReplies] = useState<
    Record<
      string,
      Array<{
        id: string
        sender: string
        role: string
        message: string
        time: string
        isSelf?: boolean
      }>
    >
  >({})
  const [visitTypeFilter, setVisitTypeFilter] = useState<
    "ALL" | "Rutin" | "Meeting" | "Sidak"
  >("ALL")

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
    if (pool.length === 0) return []

    const typesOrder: Array<"Rutin" | "Meeting" | "Sidak"> = [
      "Rutin",
      "Meeting",
      "Sidak",
      "Rutin",
      "Rutin",
      "Meeting",
      "Sidak",
      "Rutin",
    ]

    return Array.from({ length: 30 }, (_, offset) => {
      const date = new Date(2026, 7, 19 - offset)
      const day = date.getDate()
      const month = date.getMonth()
      const isToday = offset === 0

      // Visits count: 8 for today, 5-7 for other days
      const countForDay = isToday
        ? Math.min(8, pool.length)
        : Math.min(5 + (day % 3), pool.length)

      // Collect distinct projects for the day
      const dayProjects: VisitReportProject[] = []
      const startIdx = (day * 3 + month * 5 + offset * 7) % pool.length
      for (let i = 0; i < pool.length && dayProjects.length < countForDay; i++) {
        const p = pool[(startIdx + i) % pool.length]
        if (!dayProjects.some((item) => item.id === p.id)) {
          dayProjects.push(p)
        }
      }

      // If today and BODI KENCANA is available, prioritize BODI KENCANA as first item
      if (isToday) {
        const bodiIdx = dayProjects.findIndex(
          (p) => p.manager.nama === "BODI KENCANA",
        )
        if (bodiIdx > 0) {
          const [bodiProj] = dayProjects.splice(bodiIdx, 1)
          dayProjects.unshift(bodiProj)
        }
      }

      const entries = dayProjects.map((project, index) => {
        const activities = genMgmtActivitiesForMember(
          project.manager,
          day,
          month,
        )
        const activity =
          activities[(index + day) % Math.max(activities.length, 1)] ?? {
            item: { name: "Inspection Area", details: ["Good", "Damaged"] },
            status: "ok",
            photoUrl: `https://picsum.photos/seed/${project.id}${day}/120/80`,
            time: `${String(8 + (index % 8)).padStart(2, "0")}:${String(
              (index * 17 + 12) % 60,
            ).padStart(2, "0")}`,
          }

        const visitType = typesOrder[index % typesOrder.length]
        const entryKey = `${project.id}-${date.toISOString().slice(0, 10)}-${index}`

        return {
          project,
          activity,
          visitType,
          entryKey,
        }
      })

      const totalVisits = entries.length
      const rutinCount = entries.filter((e) => e.visitType === "Rutin").length
      const meetingCount = entries.filter((e) => e.visitType === "Meeting").length
      const sidakCount = entries.filter((e) => e.visitType === "Sidak").length

      return {
        key: date.toISOString().slice(0, 10),
        label: date.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        isToday,
        totalVisits,
        rutinCount,
        meetingCount,
        sidakCount,
        entries,
      }
    }).filter((day) => day.entries.length > 0)
  }, [branch])

  const todaySummary = useMemo(() => {
    if (dayToDayFeed.length === 0) {
      return {
        label: "Wednesday, 19 August 2026",
        totalVisits: 0,
        rutinCount: 0,
        meetingCount: 0,
        sidakCount: 0,
      }
    }
    const today = dayToDayFeed[0]
    return {
      label: today.label,
      totalVisits: today.totalVisits,
      rutinCount: today.rutinCount,
      meetingCount: today.meetingCount,
      sidakCount: today.sidakCount,
    }
  }, [dayToDayFeed])

  if (selectedManager) {
    return (
      <ManagerMonthlyActivityScreen
        manager={selectedManager}
        onBack={() => setSelectedManager(null)}
        T={T}
      />
    )
  }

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

  if (allFeedOpen) {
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
          {/* Summary Kunjungan Hari Ini Card (Hero Section) */}
          <div
            className="mb-4 p-3.5 rounded-2xl relative overflow-hidden"
            style={{
              background: T.card,
              border: `1.5px solid ${ORANGE}35`,
              boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
            }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-xl flex items-center justify-center"
                  style={{ background: `${ORANGE}15`, color: ORANGE }}
                >
                  <TodayRoundedIcon sx={{ fontSize: 16 }} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 900,
                        color: T.text,
                        fontFamily: FPOP,
                      }}
                    >
                      Summary Kunjungan Hari Ini
                    </p>
                    <span
                      className="px-1.5 py-0.2 rounded-full text-[7.5px] font-black"
                      style={{ background: `${GREEN}18`, color: GREEN }}
                    >
                      Hari Ini
                    </span>
                  </div>
                  <p style={{ fontSize: 8.5, color: T.textFaint }}>
                    {todaySummary.label} · {branch === "All" ? "Semua Cabang" : branch}
                  </p>
                </div>
              </div>
              <div
                className="px-2.5 py-1 rounded-xl text-right"
                style={{
                  background: `${ORANGE}12`,
                  border: `1px solid ${ORANGE}30`,
                }}
              >
                <p style={{ fontSize: 7, color: T.textFaint, fontWeight: 700 }}>
                  Total Kunjungan
                </p>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 950,
                    color: ORANGE,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {todaySummary.totalVisits}
                </p>
              </div>
            </div>

            {/* 3 Metric Cards: Rutin, Meeting, Sidak */}
            <div className="grid grid-cols-3 gap-2">
              {/* Rutin Card */}
              <button
                type="button"
                onClick={() =>
                  setVisitTypeFilter((prev) => (prev === "Rutin" ? "ALL" : "Rutin"))
                }
                className="p-2 rounded-xl text-left transition-all active:scale-95"
                style={{
                  background: visitTypeFilter === "Rutin" ? "#DBEAFE" : "#EFF6FF",
                  border: `1.5px solid ${visitTypeFilter === "Rutin" ? "#2563EB" : "#BFDBFE"}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontSize: 7.5,
                      fontWeight: 900,
                      color: "#1D4ED8",
                      textTransform: "uppercase",
                      letterSpacing: "0.03em",
                    }}
                  >
                    Rutin
                  </span>
                  <FactCheckRoundedIcon sx={{ fontSize: 13, color: "#2563EB" }} />
                </div>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 950,
                    color: "#1E40AF",
                    fontFamily: FPOP,
                    lineHeight: 1.2,
                    marginTop: 2,
                  }}
                >
                  {todaySummary.rutinCount}
                </p>
                <p style={{ fontSize: 7, color: "#3B82F6", fontWeight: 700 }}>
                  Kunjungan Berkala
                </p>
              </button>

              {/* Meeting Card */}
              <button
                type="button"
                onClick={() =>
                  setVisitTypeFilter((prev) => (prev === "Meeting" ? "ALL" : "Meeting"))
                }
                className="p-2 rounded-xl text-left transition-all active:scale-95"
                style={{
                  background: visitTypeFilter === "Meeting" ? "#F3E8FF" : "#FAF5FF",
                  border: `1.5px solid ${visitTypeFilter === "Meeting" ? "#9333EA" : "#E9D5FF"}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontSize: 7.5,
                      fontWeight: 900,
                      color: "#7E22CE",
                      textTransform: "uppercase",
                      letterSpacing: "0.03em",
                    }}
                  >
                    Meeting
                  </span>
                  <GroupsRoundedIcon sx={{ fontSize: 13, color: "#9333EA" }} />
                </div>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 950,
                    color: "#6B21A8",
                    fontFamily: FPOP,
                    lineHeight: 1.2,
                    marginTop: 2,
                  }}
                >
                  {todaySummary.meetingCount}
                </p>
                <p style={{ fontSize: 7, color: "#9333EA", fontWeight: 700 }}>
                  Koordinasi Tim
                </p>
              </button>

              {/* Sidak Card */}
              <button
                type="button"
                onClick={() =>
                  setVisitTypeFilter((prev) => (prev === "Sidak" ? "ALL" : "Sidak"))
                }
                className="p-2 rounded-xl text-left transition-all active:scale-95"
                style={{
                  background: visitTypeFilter === "Sidak" ? "#FFE4E6" : "#FFF1F2",
                  border: `1.5px solid ${visitTypeFilter === "Sidak" ? "#E11D48" : "#FECDD3"}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontSize: 7.5,
                      fontWeight: 900,
                      color: "#BE123C",
                      textTransform: "uppercase",
                      letterSpacing: "0.03em",
                    }}
                  >
                    Sidak
                  </span>
                  <VisibilityRoundedIcon sx={{ fontSize: 13, color: "#E11D48" }} />
                </div>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 950,
                    color: "#9F1239",
                    fontFamily: FPOP,
                    lineHeight: 1.2,
                    marginTop: 2,
                  }}
                >
                  {todaySummary.sidakCount}
                </p>
                <p style={{ fontSize: 7, color: "#E11D48", fontWeight: 700 }}>
                  Inspeksi Sidak
                </p>
              </button>
            </div>

            {visitTypeFilter !== "ALL" && (
              <div className="mt-2 pt-2 border-t flex items-center justify-between" style={{ borderColor: T.divider }}>
                <span className="text-[7.5px] text-gray-500">
                  Filter aktif: <strong className="text-orange-600">{visitTypeFilter}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setVisitTypeFilter("ALL")}
                  className="text-[7.5px] font-black text-orange-600 hover:underline"
                >
                  Tampilkan Semua
                </button>
              </div>
            )}
          </div>

          {dayToDayFeed.map((day) => {
            const filteredEntries =
              visitTypeFilter === "ALL"
                ? day.entries
                : day.entries.filter((entry) => entry.visitType === visitTypeFilter)

            if (filteredEntries.length === 0) return null

            return (
              <div key={day.key} className="mb-5">
                {/* Per-Day Summary Divider */}
                <div className="flex flex-col gap-1 mb-2.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex-1"
                      style={{ height: 1, background: T.divider }}
                    />
                    <span
                      className="px-2.5 py-1 rounded-full flex items-center gap-1.5"
                      style={{
                        background: day.isToday ? `${ORANGE}15` : T.inputBg,
                        color: day.isToday ? ORANGE : T.textSub,
                        fontSize: 8.5,
                        fontWeight: 900,
                        border: `1px solid ${
                          day.isToday ? `${ORANGE}40` : T.cardBorder
                        }`,
                      }}
                    >
                      {day.isToday && (
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: ORANGE }}
                        />
                      )}
                      {day.label}
                    </span>
                    <div
                      className="flex-1"
                      style={{ height: 1, background: T.divider }}
                    />
                  </div>

                  {/* Per-day sub-summary strip */}
                  <div className="flex items-center justify-center gap-2 text-[7.5px]">
                    <span
                      className="px-2 py-0.5 rounded-md font-extrabold"
                      style={{ background: T.inputBg, color: T.textFaint }}
                    >
                      Total: <strong style={{ color: T.text }}>{day.totalVisits}</strong> Kunjungan
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="font-bold text-blue-700">
                      Rutin: <strong>{day.rutinCount}</strong>
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="font-bold text-purple-700">
                      Meeting: <strong>{day.meetingCount}</strong>
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="font-bold text-rose-700">
                      Sidak: <strong>{day.sidakCount}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  {filteredEntries.map((entry, index) => {
                    const { project, activity, visitType, entryKey } = entry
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

                    const visitTypeStyle =
                      visitType === "Rutin"
                        ? { bg: "#EFF6FF", border: "#BFDBFE", text: "#1D4ED8" }
                        : visitType === "Meeting"
                          ? { bg: "#FAF5FF", border: "#E9D5FF", text: "#7E22CE" }
                          : { bg: "#FFF1F2", border: "#FECDD3", text: "#BE123C" }

                    const currentCustomReplies = customReplies[entryKey] ?? []
                    const totalRepliesCount = 2 + currentCustomReplies.length

                    return (
                      <div
                        key={`${entryKey}-${index}`}
                        className="w-full flex items-start gap-2.5 text-left"
                      >
                        <button
                          onClick={() => setVisitedProjectsManager(project.manager)}
                          aria-label={`Open ${project.manager.nama} project visits`}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 14,
                            overflow: "hidden",
                            flexShrink: 0,
                            border: `1.5px solid ${zoneColor}35`,
                            marginTop: 2,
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
                          className="flex-1 rounded-2xl rounded-tl-md p-3 active:opacity-75 transition-all"
                          style={{
                            background: T.card,
                            border: `1px solid ${T.cardBorder}`,
                            cursor: "pointer",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.02)",
                          }}
                        >
                          {/* Card Header: Manager, Role, Visit Type Badge, Time */}
                          <div className="flex items-center gap-1.5 mb-2">
                            <button
                              onClick={(event) => {
                                event.stopPropagation()
                                setVisitedProjectsManager(project.manager)
                              }}
                              className="hover:underline"
                              style={{
                                color: T.text,
                                fontSize: 9.5,
                                fontWeight: 900,
                              }}
                            >
                              {project.manager.nama}
                            </button>
                            <span
                              className="px-1.5 py-0.2 rounded"
                              style={{
                                background: `${zoneColor}18`,
                                color: zoneColor,
                                fontSize: 7,
                                fontWeight: 900,
                              }}
                            >
                              {MGMT_LEVEL_SHORT[project.manager.level]}
                            </span>
                            <span
                              className="px-1.5 py-0.2 rounded font-black text-[7px] uppercase"
                              style={{
                                background: visitTypeStyle.bg,
                                color: visitTypeStyle.text,
                                border: `1px solid ${visitTypeStyle.border}`,
                              }}
                            >
                              {visitType}
                            </span>
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                marginLeft: "auto",
                                fontWeight: 700,
                              }}
                            >
                              {activity.time}
                            </span>
                          </div>

                          {/* Thumbnail & Activity Details */}
                          <div className="flex items-center gap-2.5">
                            <div
                              style={{
                                width: 50,
                                height: 42,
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
                                  background: `${statusColor}14`,
                                  color: statusColor,
                                  fontSize: 7,
                                  fontWeight: 900,
                                }}
                              >
                                {statusText}
                              </span>
                            </div>
                          </div>

                          {/* Preview Pesan Terakhir Diskusi (Konsep Group Chat) */}
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={(event) => {
                              event.stopPropagation()
                              setWaReplyTarget({
                                entry,
                                dayLabel: day.label,
                                dayKey: day.key,
                              })
                            }}
                            className="mt-2 px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer active:opacity-75 transition-opacity"
                            style={{
                              background: T.inputBg,
                              border: `1px solid ${T.cardBorder}`,
                            }}
                          >
                            <span
                              className="text-[7.5px] font-black"
                              style={{ color: ORANGE }}
                            >
                              {currentCustomReplies.length > 0
                                ? "Anda"
                                : project.manager.level === "GM"
                                  ? "Sumartono (OM)"
                                  : "Yongki Widyari (GM)"}
                              :
                            </span>
                            <span
                              className="text-[7.5px] truncate flex-1"
                              style={{ color: T.textSub }}
                            >
                              {currentCustomReplies.length > 0
                                ? currentCustomReplies[currentCustomReplies.length - 1].message
                                : "Catatan temuan segera dikoordinasikan ke vendor terkait..."}
                            </span>
                            <span
                              className="text-[7px] flex-shrink-0"
                              style={{ color: T.textFaint }}
                            >
                              {currentCustomReplies.length > 0
                                ? currentCustomReplies[currentCustomReplies.length - 1].time
                                : "12:45"}
                            </span>
                          </div>

                          {/* Tombol Balas Internal */}
                          <div
                            className="mt-2 pt-2 flex items-center justify-between"
                            style={{ borderTop: `1px dashed ${T.divider}` }}
                          >
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                setWaReplyTarget({
                                  entry,
                                  dayLabel: day.label,
                                  dayKey: day.key,
                                })
                              }}
                              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-left transition-all active:scale-95"
                              style={{
                                background: `${ORANGE}15`,
                                border: `1px solid ${ORANGE}35`,
                                color: ORANGE,
                              }}
                            >
                              <ReplyRoundedIcon sx={{ fontSize: 14 }} />
                              <span style={{ fontSize: 8.5, fontWeight: 900 }}>Balas</span>
                            </button>

                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                setWaReplyTarget({
                                  entry,
                                  dayLabel: day.label,
                                  dayKey: day.key,
                                })
                              }}
                              className="flex items-center gap-1.5 active:opacity-75"
                            >
                              <ForumRoundedIcon sx={{ fontSize: 13, color: T.textSub }} />
                              <span style={{ fontSize: 8, color: T.textSub, fontWeight: 800 }}>
                                {totalRepliesCount} Balasan
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Modal Diskusi Kunjungan (Balas Langsung di Sini) */}
        {waReplyTarget && (
          <VisitDiscussionThreadModal
            target={waReplyTarget}
            onClose={() => setWaReplyTarget(null)}
            customMessages={customReplies[waReplyTarget.entry.entryKey] ?? []}
            onSendReply={(msgText) => {
              const newMsg = {
                id: `reply-${Date.now()}`,
                sender: "Anda (Management)",
                role: "Management",
                message: msgText,
                time: new Date().toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                isSelf: true,
              }
              setCustomReplies((prev) => ({
                ...prev,
                [waReplyTarget.entry.entryKey]: [
                  ...(prev[waReplyTarget.entry.entryKey] ?? []),
                  newMsg,
                ],
              }))
            }}
            T={T}
          />
        )}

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

    const yongkiMember =
      MGMT_TEAM.find((m) => m.nama === "YONGKI WIDYARI") || MGMT_TEAM[0]
    const bambangMember =
      MGMT_TEAM.find((m) => m.nama === "BAMBANG BASUKI RAHMAT") ||
      MGMT_TEAM[1 % MGMT_TEAM.length]
    const suprayitnoMember =
      MGMT_TEAM.find((m) => m.nama === "SUPRAYITNO") ||
      MGMT_TEAM[2 % MGMT_TEAM.length]
    const amirMember =
      MGMT_TEAM.find((m) => m.nama === "MUHAMMAD AMIR YAHYA") ||
      MGMT_TEAM[3 % MGMT_TEAM.length]

    const topManager =
      selected.name.includes("MARKETING GALLERY") ||
      selected.manager.nama === "YONGKI WIDYARI"
        ? yongkiMember
        : selected.manager

    const sName = selected.name.toLowerCase().replace(/[^a-z0-9]/g, "")
    const matchedRkb = (rkbFullData.projects as any[]).find((p) => {
      const pName = p.name.toLowerCase().replace(/[^a-z0-9]/g, "")
      return pName === sName || pName.includes(sName) || sName.includes(pName)
    })
    const isURes2 = selected.name.toUpperCase().includes("U RESIDENCE 2")
    const rkbKode = matchedRkb?.kode || "01070113"
    const rkbCabang = matchedRkb?.cabang || selected.manager.cabang || "JAKARTA"
    const rkbMPlan = isURes2 ? 383 : matchedRkb && matchedRkb.totalRkb > 0 ? Math.round(matchedRkb.totalRkb / 12) : 383
    const rkbMDone = isURes2 ? 209 : matchedRkb && matchedRkb.totalRkb > 0 ? Math.round(rkbMPlan * (matchedRkb.totalRealisasi / matchedRkb.totalRkb)) : 209
    const rkbWPlan = isURes2 ? 88 : Math.max(1, Math.round(rkbMPlan / 4.35))
    const rkbWDone = isURes2 ? 31 : Math.max(0, Math.round(rkbMDone / 6.74))
    const rkbMPct = ((rkbMDone / rkbMPlan) * 100).toFixed(2)
    const rkbWPct = ((rkbWDone / rkbWPlan) * 100).toFixed(2)

    const projectVisitsTimeline = [
      {
        id: "visit-latest",
        manager: topManager,
        date: `${reportDay} ${monthNames[reportMonth]} 2026`,
        time: "08:00 - 15:30",
        type: "Inspection" as const,
        isLatest: true,
        activities: [
          {
            name: "Machine Condition",
            cat: "EQUIPMENT",
            time: "08:01",
            status: "Damaged",
            isOk: false,
            photoUrl: "https://picsum.photos/seed/yongki_mach1/120/80",
          },
          {
            name: "Machine Body",
            cat: "EQUIPMENT",
            time: "11:08",
            status: "Damaged",
            isOk: false,
            photoUrl: "https://picsum.photos/seed/yongki_mach2/120/80",
          },
          {
            name: "Check Attendance",
            cat: "INSPECTION",
            time: "14:15",
            status: "Non-Compliant",
            isOk: false,
            photoUrl: "https://picsum.photos/seed/yongki_att/120/80",
          },
        ],
      },
      {
        id: "visit-prev-1",
        manager: bambangMember,
        date: `12 ${monthNames[reportMonth]} 2026`,
        time: "07:30 - 16:00",
        type: "Routine" as const,
        isLatest: false,
        activities: [
          {
            name: "Machine Condition",
            cat: "EQUIPMENT",
            time: "07:30",
            status: "Good",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/bambang_sound/120/80",
          },
          {
            name: "Machine Body",
            cat: "EQUIPMENT",
            time: "10:37",
            status: "Damaged",
            isOk: false,
            photoUrl: "https://picsum.photos/seed/bambang_body/120/80",
          },
          {
            name: "Inspection Area",
            cat: "INSPECTION",
            time: "13:44",
            status: "Compliant",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/bambang_area/120/80",
          },
          {
            name: "Handover Process Monitoring",
            cat: "INSPECTION",
            time: "16:51",
            status: "Compliant",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/bambang_handover/120/80",
          },
        ],
      },
      {
        id: "visit-prev-2",
        manager: suprayitnoMember,
        date: `05 ${monthNames[reportMonth]} 2026`,
        time: "08:45 - 15:00",
        type: "Routine" as const,
        isLatest: false,
        activities: [
          {
            name: "Present at Briefing",
            cat: "SUPERVISION",
            time: "08:45",
            status: "Present",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/suprayitno_chem/120/80",
          },
          {
            name: "Check Grooming",
            cat: "SUPERVISION",
            time: "11:20",
            status: "Neat",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/suprayitno_safe/120/80",
          },
          {
            name: "Morning Shift Briefing",
            cat: "INSPECTION",
            time: "13:50",
            status: "Compliant",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/suprayitno_brief/120/80",
          },
        ],
      },
      {
        id: "visit-prev-3",
        manager: amirMember,
        date: `28 July 2026`,
        time: "09:30 - 15:30",
        type: "Meeting" as const,
        isLatest: false,
        activities: [
          {
            name: "Meeting with PIC",
            cat: "SUPERVISION",
            time: "09:30",
            status: "Done",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/amir_meet/120/80",
          },
          {
            name: "Afternoon Shift Briefing",
            cat: "INSPECTION",
            time: "14:10",
            status: "Compliant",
            isOk: true,
            photoUrl: "https://picsum.photos/seed/amir_afternoon/120/80",
          },
        ],
      },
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

    const projSeed = selected.id
      .split("")
      .reduce((sum, char) => sum + char.charCodeAt(0), 0)

    // ── Planned vs Realization (Daily tracking from Today 20 Nov down to 01 Nov 2026) ──
    const plannedBase = 19
    const dayNamesEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    const dayNamesFullEn = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]

    const dailyPlannedVsActual = Array.from({ length: 20 }, (_, index) => {
      const day = 20 - index // 20 down to 1
      const dateObj = new Date(2026, 10, day) // Nov 2026 (month 10 is November)
      const dayOfWeek = dateObj.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

      // Base schedule: 19 (weekend slightly adjusted to 17)
      const planned = isWeekend ? 17 : plannedBase

      // Realization and absent count:
      // Day 20 (Today): Exactly 19 planned, 18 realization, 1 absent (per user requirement!)
      let absent = 0
      if (day === 20) {
        absent = 1
      } else {
        const seedVal = (day * 13 + projSeed) % 10
        if (seedVal === 0 || seedVal === 5) {
          absent = 2
        } else if (seedVal === 1 || seedVal === 3 || seedVal === 7) {
          absent = 1
        } else {
          absent = 0
        }
      }

      const realization = planned - absent
      const realizationRate = Math.round((realization / planned) * 1000) / 10

      // Absent reason breakdown in English
      let absentDetail = "All personnel on duty"
      if (absent === 1) {
        absentDetail = (day % 3 === 0) ? "1 on Sick Leave" : (day % 3 === 1) ? "1 on Annual Leave" : "1 Absent (Unexcused)"
      } else if (absent === 2) {
        absentDetail = "1 on Sick Leave · 1 on Annual Leave"
      }

      const isToday = day === 20
      const isYesterday = day === 19

      return {
        day,
        dateFormatted: `${day} Nov 2026`,
        dateFull: `${String(day).padStart(2, "0")}/11/2026`,
        dayOfWeekName: dayNamesEn[dayOfWeek],
        dayOfWeekFullName: dayNamesFullEn[dayOfWeek],
        isToday,
        isYesterday,
        planned,
        realization,
        absent,
        realizationRate,
        absentDetail,
      }
    })

    const totalPeriodPlanned = dailyPlannedVsActual.reduce((acc, d) => acc + d.planned, 0)
    const totalPeriodRealization = dailyPlannedVsActual.reduce((acc, d) => acc + d.realization, 0)
    const totalPeriodAbsent = dailyPlannedVsActual.reduce((acc, d) => acc + d.absent, 0)
    const overallPeriodRate = (Math.round((totalPeriodRealization / totalPeriodPlanned) * 1000) / 10).toFixed(1)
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

    const totalManpowerCount = attendanceManpower.length
    const numTidakHadir = Math.max(1, Math.round(totalManpowerCount * 0.08))
    const numLembur = Math.max(1, Math.round(totalManpowerCount * 0.13))
    const numHadir = Math.max(0, totalManpowerCount - numTidakHadir - numLembur)

    const daySeed =
      selected.id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) +
      attendanceDay * 7

    const tidakHadirIndices = new Set<number>()
    for (let k = 0; k < numTidakHadir; k++) {
      tidakHadirIndices.add((daySeed + 7 + k * 11) % totalManpowerCount)
    }
    for (
      let i = 0;
      tidakHadirIndices.size < numTidakHadir && i < totalManpowerCount;
      i++
    ) {
      tidakHadirIndices.add((daySeed + i) % totalManpowerCount)
    }

    const lemburIndices = new Set<number>()
    for (let k = 0; k < numLembur; k++) {
      const candidate = (daySeed + 3 + k * 5) % totalManpowerCount
      if (!tidakHadirIndices.has(candidate)) {
        lemburIndices.add(candidate)
      }
    }
    for (
      let i = 0;
      lemburIndices.size < numLembur && i < totalManpowerCount;
      i++
    ) {
      const candidate = (daySeed + i) % totalManpowerCount
      if (!tidakHadirIndices.has(candidate)) {
        lemburIndices.add(candidate)
      }
    }

    const dailyManpowerList = attendanceManpower.map((person, index) => {
      const isTidakHadir = tidakHadirIndices.has(index)
      const isLembur = lemburIndices.has(index)
      const status: "hadir" | "lembur" | "tidak_hadir" = isTidakHadir
        ? "tidak_hadir"
        : isLembur
          ? "lembur"
          : "hadir"

      const absentReason = isTidakHadir
        ? index % 3 === 0
          ? "Izin"
          : index % 3 === 1
            ? "Sakit"
            : "Alpha"
        : null

      const overtimeHours = isLembur ? 2 + ((index + attendanceDay) % 3) : null

      const inTime = isTidakHadir ? "--:--" : (person.checkInTime ?? "06:00")

      let outTime = "--:--"
      if (!isTidakHadir) {
        if (isLembur) {
          const baseHour = 14
          const otHour = baseHour + (overtimeHours ?? 2)
          const otMinute = (index * 7 + 5) % 60
          outTime = `${String(otHour).padStart(2, "0")}:${String(otMinute).padStart(2, "0")}`
        } else {
          outTime = person.checkOutTime ?? "14:05"
        }
      }

      return {
        ...person,
        dailyStatus: status,
        absentReason,
        overtimeHours,
        inTime,
        outTime,
      }
    })

    const countHadir = dailyManpowerList.filter(
      (p) => p.dailyStatus === "hadir",
    ).length
    const countLembur = dailyManpowerList.filter(
      (p) => p.dailyStatus === "lembur",
    ).length
    const countTidakHadir = dailyManpowerList.filter(
      (p) => p.dailyStatus === "tidak_hadir",
    ).length

    const filteredManpower =
      manpowerFilter === "all"
        ? dailyManpowerList
        : dailyManpowerList.filter((p) => p.dailyStatus === manpowerFilter)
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
                  : projectSection === "rkb"
                    ? "Periodic Task & RKB"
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
            {projectSection === "rkb" && (
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${BLUE}14`,
                  border: `1px solid ${BLUE}30`,
                }}
              >
                <CheckCircleRoundedIcon sx={{ fontSize: 18, color: BLUE }} />
              </div>
            )}
          </div>
          <div className="px-4 pb-3">
            <div
              className="grid grid-cols-3 gap-1 p-1 rounded-xl mb-2.5"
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
                  key: "rkb" as const,
                  label: "RKB",
                  Icon: FactCheckRoundedIcon,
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
                  <item.Icon sx={{ fontSize: 13 }} />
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
                    label: "Planned vs Realization",
                    Icon: AssignmentTurnedInRoundedIcon,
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

          {projectSection !== "rkb" && (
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
          )}


          {/* Operation Visits Summary Card (Image 3) */}
          {projectSection === "visit" && (
            <div
              className="p-3 rounded-2xl mb-4"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <div
                className="flex items-center justify-between pb-2 mb-2"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <div>
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 7.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    TOTAL VISITS THIS MONTH
                  </span>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 13,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 1,
                    }}
                  >
                    November 2026
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className="px-2.5 py-1 rounded-full"
                    style={{
                      background: `${GREEN}15`,
                      color: GREEN,
                      fontSize: 8,
                      fontWeight: 900,
                    }}
                  >
                    18 Visits
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-full"
                    style={{
                      background: `${BLUE}15`,
                      color: BLUE,
                      fontSize: 8,
                      fontWeight: 900,
                    }}
                  >
                    Operation Team
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-xl"
                  style={{ background: `${GREEN}12` }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    Routine
                  </span>
                  <span style={{ color: GREEN, fontSize: 9.5, fontWeight: 900 }}>
                    10x
                  </span>
                </div>
                <div
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-xl"
                  style={{ background: `${BLUE}12` }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    Meeting
                  </span>
                  <span style={{ color: BLUE, fontSize: 9.5, fontWeight: 900 }}>
                    5x
                  </span>
                </div>
                <div
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-xl"
                  style={{ background: `${RED}12` }}
                >
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    Inspection
                  </span>
                  <span style={{ color: RED, fontSize: 9.5, fontWeight: 900 }}>
                    3x
                  </span>
                </div>
              </div>
            </div>
          )}


          {/* Chronological Visit Timeline (Newest on Top) */}
          {projectSection === "visit" && (
            <div className="space-y-4">
              {projectVisitsTimeline.map((visitItem) => {
                const mgr = visitItem.manager
                const mgrLevel = MGMT_LEVEL_SHORT[mgr.level] || mgr.level
                const mgrLevelColor =
                  mgrLevel === "GM"
                    ? PURPLE
                    : mgrLevel === "OM"
                      ? BLUE
                      : ORANGE

                const visitTypeColor =
                  visitItem.type === "Routine"
                    ? GREEN
                    : visitItem.type === "Meeting"
                      ? BLUE
                      : RED

                return (
                  <div key={visitItem.id} className="relative">
                    {/* Date & Type Header Pill */}
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded-full flex items-center gap-1"
                          style={{
                            background: visitItem.isLatest
                              ? `${ORANGE}15`
                              : T.inputBg,
                            color: visitItem.isLatest ? ORANGE : T.textSub,
                            fontSize: 7.5,
                            fontWeight: 850,
                            border: `1px solid ${
                              visitItem.isLatest ? `${ORANGE}35` : T.cardBorder
                            }`,
                          }}
                        >
                          <CalendarMonthRoundedIcon sx={{ fontSize: 10 }} />
                          {visitItem.date}
                          {visitItem.isLatest && " · Latest Visit"}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-full"
                          style={{
                            background: `${visitTypeColor}15`,
                            color: visitTypeColor,
                            fontSize: 7,
                            fontWeight: 900,
                          }}
                        >
                          {visitItem.type}
                        </span>
                      </div>
                      <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                        {visitItem.activities.length} updates
                      </span>
                    </div>

                    {/* Manager Card & Updates */}
                    <div className="flex items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => setVisitedProjectsManager(mgr)}
                        aria-label={`Open ${mgr.nama} project visits`}
                        className="hover:scale-105 active:scale-95 transition-transform"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          overflow: "hidden",
                          flexShrink: 0,
                          border: `1.5px solid ${mgrLevelColor}50`,
                        }}
                      >
                        <img
                          src={photoFromName(mgr.nama)}
                          alt={mgr.nama}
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
                            type="button"
                            onClick={() => setVisitedProjectsManager(mgr)}
                            className="hover:underline underline-offset-2 hover:text-[#F37021] transition-colors text-left"
                            style={{
                              color: T.text,
                              fontSize: 10,
                              fontWeight: 900,
                            }}
                          >
                            {mgr.nama}
                          </button>
                          <span
                            className="px-1.5 py-0.2 rounded-full"
                            style={{
                              background: `${mgrLevelColor}18`,
                              color: mgrLevelColor,
                              fontSize: 7.5,
                              fontWeight: 900,
                            }}
                          >
                            {mgrLevel}
                          </span>
                        </div>

                        <div
                          className="rounded-2xl rounded-tl-md overflow-hidden"
                          style={{
                            background: T.card,
                            border: `1px solid ${T.cardBorder}`,
                          }}
                        >
                          {visitItem.activities.map((activity, index) => {
                            const isNegative =
                              !activity.isOk ||
                              /Damaged|Problem|Non-Compliant|Absent|Not Done/i.test(
                                activity.status,
                              )
                            const statusColor = isNegative ? RED : GREEN

                            return (
                              <div
                                key={index}
                                className="flex items-center gap-2.5 p-2.5"
                                style={{
                                  borderBottom:
                                    index < visitItem.activities.length - 1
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
                                    alt={`${activity.name} visit evidence`}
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
                                      {activity.name}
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
                                    {activity.cat}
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
                                    {activity.status}
                                  </span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {projectSection === "attendance" &&
            attendanceType === "management" && (
              <div>
                {/* Header */}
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
                      Attendance: Planned vs Realization
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                      Schedule planning & daily attendance tracking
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

                {/* 1. Overall Month-to-Date Summary Card */}
                <div
                  className="p-3.5 rounded-2xl mb-3"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <AssignmentTurnedInRoundedIcon
                          sx={{ fontSize: 13, color: ORANGE }}
                        />
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 8.5,
                            fontWeight: 800,
                            letterSpacing: "0.2px",
                            textTransform: "uppercase",
                          }}
                        >
                          Total Planned vs Realization
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          style={{
                            color: T.text,
                            fontSize: 22,
                            fontWeight: 900,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {overallPeriodRate}%
                        </span>
                        <span
                          style={{
                            color: GREEN,
                            fontSize: 10,
                            fontWeight: 800,
                          }}
                        >
                          Realization Rate
                        </span>
                      </div>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 700,
                          marginTop: 3,
                        }}
                      >
                        Month-to-Date: {totalPeriodRealization} of {totalPeriodPlanned} shifts realized
                      </p>
                    </div>

                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${GREEN}15`,
                        border: `1px solid ${GREEN}30`,
                      }}
                    >
                      <CheckCircleRoundedIcon
                        sx={{ fontSize: 22, color: GREEN }}
                      />
                    </div>
                  </div>

                  {/* 3 Metric Cards: Planned, Realization, Absent */}
                  <div
                    className="grid grid-cols-3 gap-2 pt-2.5"
                    style={{ borderTop: `1px solid ${T.divider}` }}
                  >
                    {/* Planned Schedule */}
                    <div
                      className="p-2.5 rounded-xl text-center"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Total Planned
                      </p>
                      <p
                        style={{
                          color: BLUE,
                          fontSize: 15,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1.1,
                          marginTop: 2,
                        }}
                      >
                        {totalPeriodPlanned}
                      </p>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 7,
                          marginTop: 1,
                        }}
                      >
                        Schedule
                      </p>
                    </div>

                    {/* Realization */}
                    <div
                      className="p-2.5 rounded-xl text-center"
                      style={{
                        background: `${GREEN}10`,
                        border: `1px solid ${GREEN}25`,
                      }}
                    >
                      <p
                        style={{
                          color: GREEN,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Realization
                      </p>
                      <p
                        style={{
                          color: GREEN,
                          fontSize: 15,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1.1,
                          marginTop: 2,
                        }}
                      >
                        {totalPeriodRealization}
                      </p>
                      <p
                        style={{
                          color: GREEN,
                          fontSize: 7,
                          marginTop: 1,
                          fontWeight: 700,
                        }}
                      >
                        Present
                      </p>
                    </div>

                    {/* Absent */}
                    <div
                      className="p-2.5 rounded-xl text-center"
                      style={{
                        background: `${RED}10`,
                        border: `1px solid ${RED}25`,
                      }}
                    >
                      <p
                        style={{
                          color: RED,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Absent
                      </p>
                      <p
                        style={{
                          color: RED,
                          fontSize: 15,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1.1,
                          marginTop: 2,
                        }}
                      >
                        {totalPeriodAbsent}
                      </p>
                      <p
                        style={{
                          color: RED,
                          fontSize: 7,
                          marginTop: 1,
                          fontWeight: 700,
                        }}
                      >
                        Not Present
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Today's Highlight Card (Nov 20, 2026) */}
                {(() => {
                  const todayItem = dailyPlannedVsActual[0]
                  return (
                    <div
                      className="p-3.5 rounded-2xl mb-3.5"
                      style={{
                        background: `${ORANGE}0D`,
                        border: `1.5px solid ${ORANGE}35`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-full"
                            style={{
                              background: ORANGE,
                              color: "white",
                              fontSize: 8,
                              fontWeight: 900,
                              textTransform: "uppercase",
                              letterSpacing: "0.3px",
                            }}
                          >
                            Today's Schedule
                          </span>
                          <span
                            style={{
                              color: T.text,
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            {todayItem.dayOfWeekFullName}, {todayItem.dateFormatted}
                          </span>
                        </div>
                        <span
                          className="px-2 py-0.5 rounded-full"
                          style={{
                            background:
                              todayItem.absent > 0
                                ? `${RED}15`
                                : `${GREEN}15`,
                            color: todayItem.absent > 0 ? RED : GREEN,
                            fontSize: 8,
                            fontWeight: 900,
                          }}
                        >
                          {todayItem.realizationRate}% Realized
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 py-2">
                        <div
                          className="p-2 rounded-xl text-center"
                          style={{
                            background: T.card,
                            border: `1px solid ${T.cardBorder}`,
                          }}
                        >
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 7.5,
                              fontWeight: 700,
                            }}
                          >
                            Planned Schedule
                          </span>
                          <p
                            style={{
                              color: BLUE,
                              fontSize: 16,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {todayItem.planned}
                          </p>
                        </div>
                        <div
                          className="p-2 rounded-xl text-center"
                          style={{
                            background: `${GREEN}12`,
                            border: `1px solid ${GREEN}30`,
                          }}
                        >
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 7.5,
                              fontWeight: 800,
                            }}
                          >
                            Realization
                          </span>
                          <p
                            style={{
                              color: GREEN,
                              fontSize: 16,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {todayItem.realization}
                          </p>
                        </div>
                        <div
                          className="p-2 rounded-xl text-center"
                          style={{
                            background: `${RED}12`,
                            border: `1px solid ${RED}30`,
                          }}
                        >
                          <span
                            style={{
                              color: RED,
                              fontSize: 7.5,
                              fontWeight: 800,
                            }}
                          >
                            Absent
                          </span>
                          <p
                            style={{
                              color: RED,
                              fontSize: 16,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {todayItem.absent}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-1 text-[8px]">
                        <span style={{ color: T.textFaint, fontWeight: 700 }}>
                          Status: {todayItem.absent > 0 ? `⚠️ ${todayItem.absent} person not present` : "✅ 100% on duty"}
                        </span>
                        <span style={{ color: RED, fontWeight: 750 }}>
                          {todayItem.absentDetail}
                        </span>
                      </div>
                    </div>
                  )
                })()}

                {/* 3. Daily History Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <HistoryRoundedIcon sx={{ fontSize: 13, color: ORANGE }} />
                    <span
                      style={{
                        color: T.text,
                        fontSize: 10.5,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Daily History (Previous Dates)
                    </span>
                  </div>
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 750,
                    }}
                  >
                    {dailyPlannedVsActual.length} Days Tracked
                  </span>
                </div>

                {/* Daily Cards List */}
                <div className="space-y-2 mb-4">
                  {dailyPlannedVsActual.map((item) => {
                    const isPerfect = item.absent === 0
                    return (
                      <div
                        key={item.day}
                        className="p-3 rounded-2xl transition-all"
                        style={{
                          background: item.isToday ? `${ORANGE}06` : T.card,
                          border: `1px solid ${
                            item.isToday ? `${ORANGE}40` : T.cardBorder
                          }`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {/* Date Badge */}
                            <div
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl"
                              style={{
                                background: item.isToday
                                  ? ORANGE
                                  : item.isYesterday
                                    ? `${ORANGE}15`
                                    : T.inputBg,
                                color: item.isToday
                                  ? "white"
                                  : item.isYesterday
                                    ? ORANGE
                                    : T.text,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 900,
                                  fontFamily: FPOP,
                                }}
                              >
                                {String(item.day).padStart(2, "0")} Nov
                              </span>
                              <span
                                style={{
                                  fontSize: 8,
                                  fontWeight: 700,
                                  opacity: 0.85,
                                }}
                              >
                                · {item.dayOfWeekName}
                              </span>
                            </div>

                            {item.isToday && (
                              <span
                                className="px-2 py-0.5 rounded-full"
                                style={{
                                  background: `${ORANGE}18`,
                                  color: ORANGE,
                                  fontSize: 7.5,
                                  fontWeight: 900,
                                }}
                              >
                                TODAY
                              </span>
                            )}
                            {item.isYesterday && (
                              <span
                                className="px-2 py-0.5 rounded-full"
                                style={{
                                  background: T.inputBg,
                                  color: T.textFaint,
                                  fontSize: 7.5,
                                  fontWeight: 800,
                                }}
                              >
                                YESTERDAY
                              </span>
                            )}
                          </div>

                          {/* Rate badge */}
                          <span
                            className="px-2 py-0.5 rounded-full"
                            style={{
                              background: isPerfect ? `${GREEN}15` : `${RED}14`,
                              color: isPerfect ? GREEN : RED,
                              fontSize: 8,
                              fontWeight: 900,
                            }}
                          >
                            {item.realizationRate}% Realized
                          </span>
                        </div>

                        {/* 3 Values Row: Planned, Realization, Absent */}
                        <div
                          className="grid grid-cols-3 gap-2 py-1.5 px-2 rounded-xl mb-1.5"
                          style={{ background: T.inputBg }}
                        >
                          <div>
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                fontWeight: 700,
                              }}
                            >
                              Planned Schedule
                            </span>
                            <p
                              style={{
                                color: BLUE,
                                fontSize: 12,
                                fontWeight: 900,
                                fontFamily: FPOP,
                                lineHeight: 1,
                              }}
                            >
                              {item.planned}{" "}
                              <span
                                style={{
                                  fontSize: 7.5,
                                  fontWeight: 700,
                                  color: T.textFaint,
                                }}
                              >
                                shifts
                              </span>
                            </p>
                          </div>
                          <div>
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                fontWeight: 700,
                              }}
                            >
                              Realization
                            </span>
                            <p
                              style={{
                                color: GREEN,
                                fontSize: 12,
                                fontWeight: 900,
                                fontFamily: FPOP,
                                lineHeight: 1,
                              }}
                            >
                              {item.realization}{" "}
                              <span
                                style={{
                                  fontSize: 7.5,
                                  fontWeight: 700,
                                  color: GREEN,
                                }}
                              >
                                present
                              </span>
                            </p>
                          </div>
                          <div>
                            <span
                              style={{
                                color: T.textFaint,
                                fontSize: 7.5,
                                fontWeight: 700,
                              }}
                            >
                              Absent
                            </span>
                            <p
                              style={{
                                color: item.absent > 0 ? RED : T.textFaint,
                                fontSize: 12,
                                fontWeight: 900,
                                fontFamily: FPOP,
                                lineHeight: 1,
                              }}
                            >
                              {item.absent}{" "}
                              <span
                                style={{
                                  fontSize: 7.5,
                                  fontWeight: 700,
                                  color:
                                    item.absent > 0 ? RED : T.textFaint,
                                }}
                              >
                                absent
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* Note / Detail */}
                        <div className="flex items-center justify-between text-[7.5px] px-1 pt-0.5">
                          <span style={{ color: T.textFaint, fontWeight: 650 }}>
                            {item.dateFull} · {item.dayOfWeekFullName}
                          </span>
                          <span
                            style={{
                              color: isPerfect ? GREEN : RED,
                              fontWeight: 750,
                            }}
                          >
                            {item.absentDetail}
                          </span>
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

              {/* Summary Kehadiran Manpower */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[
                  {
                    key: "hadir" as const,
                    title: "Total Present",
                    count: countHadir,
                    sub: "Regular Shift",
                    color: GREEN,
                    Icon: CheckCircleRoundedIcon,
                  },
                  {
                    key: "lembur" as const,
                    title: "Total Overtime",
                    count: countLembur,
                    sub: "Overtime Shift",
                    color: ORANGE,
                    Icon: AccessTimeRoundedIcon,
                  },
                  {
                    key: "tidak_hadir" as const,
                    title: "Total Absent",
                    count: countTidakHadir,
                    sub: "Leave / Sick / Off",
                    color: RED,
                    Icon: PersonOffRoundedIcon,
                  },
                ].map((item) => {
                  const isActive = manpowerFilter === item.key
                  return (
                    <button
                      key={item.key}
                      onClick={() =>
                        setManpowerFilter((curr) =>
                          curr === item.key ? "all" : item.key,
                        )
                      }
                      className="rounded-2xl p-2.5 flex flex-col items-center justify-between text-center transition-all active:scale-95"
                      style={{
                        background: isActive ? `${item.color}15` : T.card,
                        border: `1.5px solid ${
                          isActive ? item.color : T.cardBorder
                        }`,
                        boxShadow: isActive
                          ? `0 2px 8px ${item.color}25`
                          : "none",
                        minHeight: 84,
                      }}
                    >
                      <div className="flex items-center gap-1">
                        <item.Icon sx={{ fontSize: 13, color: item.color }} />
                        <span
                          style={{
                            color: isActive ? item.color : T.text,
                            fontSize: 8,
                            fontWeight: 900,
                            lineHeight: 1.2,
                          }}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span
                        style={{
                          color: item.color,
                          fontSize: 21,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                          margin: "3px 0 2px",
                        }}
                      >
                        {item.count}
                      </span>
                      <span
                        style={{
                          color: isActive ? item.color : T.textFaint,
                          fontSize: 7,
                          fontWeight: isActive ? 800 : 600,
                        }}
                      >
                        {item.sub}
                      </span>
                    </button>
                  )
                })}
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
                    {manpowerFilter !== "all" && (
                      <span style={{ color: ORANGE, fontWeight: 800 }}>
                        {" "}
                        · Filtered ({filteredManpower.length})
                      </span>
                    )}
                  </p>
                </div>
                {manpowerFilter !== "all" ? (
                  <button
                    onClick={() => setManpowerFilter("all")}
                    className="px-2 py-0.5 rounded-full flex items-center gap-1 active:scale-95 transition-all"
                    style={{
                      background: `${ORANGE}15`,
                      color: ORANGE,
                      fontSize: 8,
                      fontWeight: 900,
                    }}
                  >
                    <span>All ({dailyManpowerList.length})</span>
                    <CloseRoundedIcon sx={{ fontSize: 10 }} />
                  </button>
                ) : (
                  <div className="flex items-center gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: GREEN }}
                    />
                    <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                      Checked in
                    </span>
                  </div>
                )}
              </div>

              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                {filteredManpower.length === 0 ? (
                  <div className="p-6 text-center">
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      Tidak ada karyawan pada kategori ini
                    </p>
                  </div>
                ) : (
                  filteredManpower.map((person, index) => {
                    const isHadir = person.dailyStatus === "hadir"
                    const isLembur = person.dailyStatus === "lembur"
                    const isTidakHadir = person.dailyStatus === "tidak_hadir"
                    const statusColor = isHadir
                      ? GREEN
                      : isLembur
                        ? ORANGE
                        : RED
                    const statusLabel = isHadir
                      ? "Hadir"
                      : isLembur
                        ? `Lembur +${person.overtimeHours}h`
                        : (person.absentReason ?? "Tidak Hadir")

                    return (
                      <div
                        key={person.nuc}
                        onClick={() => setSelectedPerson(person)}
                        role="button"
                        tabIndex={0}
                        className="flex items-center gap-2 px-3 py-2.5 active:opacity-70 transition-all text-left cursor-pointer"
                        style={{
                          borderBottom:
                            index < filteredManpower.length - 1
                              ? `1px solid ${T.divider}`
                              : "none",
                        }}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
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
                            <span
                              className="px-1.5 py-0.5 rounded-full"
                              style={{
                                background: `${statusColor}14`,
                                color: statusColor,
                                fontSize: 7,
                                fontWeight: 900,
                                flexShrink: 0,
                              }}
                            >
                              {statusLabel}
                            </span>
                          </div>
                          <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                            {person.nuc} · {person.jabatan}
                          </p>
                        </div>
                        <div className="flex items-center gap-2.5 flex-shrink-0">
                          <div className="text-right">
                            <p style={{ color: T.textFaint, fontSize: 6.5 }}>
                              IN
                            </p>
                            <p
                              style={{
                                color: isTidakHadir ? T.textFaint : GREEN,
                                fontSize: 9,
                                fontWeight: 900,
                              }}
                            >
                              {person.inTime}
                            </p>
                          </div>
                          <div>
                            <p style={{ color: T.textFaint, fontSize: 6.5 }}>
                              OUT
                            </p>
                            <p
                              style={{
                                color: isTidakHadir
                                  ? T.textFaint
                                  : isLembur
                                    ? ORANGE
                                    : BLUE,
                                fontSize: 9,
                                fontWeight: 900,
                              }}
                            >
                              {person.outTime}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          )}

          {/* ── Periodic Task & RKB Section (Image 2) ── */}
          {projectSection === "rkb" && (
            <div>
              {/* Search Bar */}
              <div className="relative mb-3.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <SearchRoundedIcon sx={{ fontSize: 17, color: T.textFaint }} />
                </div>
                <input
                  type="text"
                  value={rkbSearch}
                  onChange={(e) => setRkbSearch(e.target.value)}
                  placeholder="Search work category (e.g., Sweeping)..."
                  className="w-full pl-9 pr-8 py-2.5 rounded-2xl text-xs outline-none transition-all"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                    color: T.text,
                    fontFamily: FPOP,
                  }}
                />
                {rkbSearch && (
                  <button
                    onClick={() => setRkbSearch("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    style={{ color: T.textFaint }}
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14 }} />
                  </button>
                )}
              </div>

              {/* Project RKB Summary Card */}
              <div
                className="p-3.5 rounded-2xl mb-3.5"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "#FEF3C7" }}
                    >
                      <WorkRoundedIcon sx={{ fontSize: 16, color: "#D97706" }} />
                    </div>
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 9,
                        fontWeight: 750,
                        letterSpacing: "0.2px",
                      }}
                    >
                      {rkbKode} · {rkbCabang}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full"
                    style={{
                      background: "#FEF3C7",
                      color: "#D97706",
                      fontSize: 9.5,
                      fontWeight: 900,
                    }}
                  >
                    {rkbMPct}%
                  </span>
                </div>

                <h3
                  style={{
                    color: T.text,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                    marginBottom: 3,
                  }}
                >
                  {selected.name}
                </h3>

                <p style={{ color: T.textFaint, fontSize: 8.5, marginBottom: 8 }}>
                  Planned this month: {rkbMPlan} tasks · Completed: {rkbMDone} tasks
                </p>

                {/* Progress bar */}
                <div
                  className="rounded-full overflow-hidden mb-3.5"
                  style={{ height: 5, background: T.trackColor || "#F1F5F9" }}
                >
                  <div
                    style={{
                      width: `${rkbMPct}%`,
                      height: "100%",
                      background: ORANGE,
                      borderRadius: 9999,
                    }}
                  />
                </div>

                {/* Monthly & Weekly Grid */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-xl p-3 text-center"
                    style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
                  >
                    <p
                      style={{
                        color: PURPLE,
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {rkbMPct}%
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5, fontWeight: 800, marginTop: 4 }}>
                      Monthly
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                      {rkbMDone}/{rkbMPlan}
                    </p>
                  </div>

                  <div
                    className="rounded-xl p-3 text-center"
                    style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
                  >
                    <p
                      style={{
                        color: TEAL,
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {rkbWPct}%
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8.5, fontWeight: 800, marginTop: 4 }}>
                      Weekly
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                      {rkbWDone}/{rkbWPlan}
                    </p>
                  </div>
                </div>
              </div>

              {/* Monthly Calendar Card */}
              <div
                className="p-3.5 rounded-2xl mb-3.5"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                {/* Legend */}
                <div className="flex items-center justify-end gap-3 mb-3">
                  {[
                    { color: GREEN, label: "Completed" },
                    { color: ORANGE, label: "Partial" },
                    { color: RED, label: "Not Done" },
                  ].map((leg) => (
                    <div key={leg.label} className="flex items-center gap-1.5">
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: leg.color,
                          display: "inline-block",
                        }}
                      />
                      <span style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
                        {leg.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Day of Week Headers */}
                <div className="grid grid-cols-7 mb-2 text-center">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dayName) => (
                    <div
                      key={dayName}
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 700,
                      }}
                    >
                      {dayName}
                    </div>
                  ))}
                </div>

                {/* Days Grid (November 2026: 30 days, Nov 1 is Sunday) */}
                <div className="grid grid-cols-7 gap-y-1.5 text-center">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                    const isSelected = rkbDay === day
                    const isCompleted = day <= 17 && day !== 2
                    const dotColor = isCompleted ? GREEN : RED
                    return (
                      <button
                        key={day}
                        onClick={() => setRkbDay(day)}
                        className="flex flex-col items-center justify-center py-1 rounded-lg transition-all active:scale-90"
                        style={{
                          background: isSelected ? `${ORANGE}18` : "transparent",
                          border: isSelected ? `1.5px solid ${ORANGE}` : "1.5px solid transparent",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: isSelected ? 900 : 700,
                            color: isSelected ? ORANGE : T.text,
                            fontFamily: FPOP,
                            lineHeight: 1.2,
                          }}
                        >
                          {day}
                        </span>
                        <span
                          style={{
                            width: 3.5,
                            height: 3.5,
                            borderRadius: "50%",
                            background: dotColor,
                            marginTop: 2,
                          }}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Daily Work Section */}
              {(() => {
                const isDayDone = rkbDay <= 17 && rkbDay !== 2
                const dayCompleted = isDayDone ? 100 : 0
                const dayPending = isDayDone ? 0 : 100

                const filteredTasks = RKB_PERIODIC_TASKS.filter(
                  (t) =>
                    t.name.toLowerCase().includes(rkbSearch.toLowerCase()) ||
                    t.area.toLowerCase().includes(rkbSearch.toLowerCase()),
                )

                return (
                  <div
                    className="p-3.5 rounded-2xl mb-4"
                    style={{
                      background: T.card,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <h4
                        style={{
                          color: T.text,
                          fontSize: 11.5,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        Daily Work — {rkbDay} November 2026
                      </h4>
                      <span
                        className="px-2.5 py-0.5 rounded-full"
                        style={{
                          background: isDayDone ? `${GREEN}15` : "#FEF3C7",
                          color: isDayDone ? GREEN : "#D97706",
                          fontSize: 8.5,
                          fontWeight: 900,
                        }}
                      >
                        {dayCompleted}/100 completed
                      </span>
                    </div>

                    <div className="mt-1 mb-2.5">
                      {dayPending > 0 ? (
                        <p
                          className="flex items-center gap-1"
                          style={{ color: "#EF4444", fontSize: 8.5, fontWeight: 700 }}
                        >
                          <WarningRoundedIcon sx={{ fontSize: 12, color: "#EF4444" }} />
                          {dayPending} tasks not yet completed
                        </p>
                      ) : (
                        <p
                          className="flex items-center gap-1"
                          style={{ color: GREEN, fontSize: 8.5, fontWeight: 700 }}
                        >
                          <CheckCircleRoundedIcon sx={{ fontSize: 12, color: GREEN }} />
                          All tasks completed
                        </p>
                      )}
                    </div>

                    <div className="divide-y" style={{ borderColor: T.cardBorder }}>
                      {filteredTasks.length === 0 ? (
                        <div className="py-6 text-center">
                          <p style={{ color: T.textFaint, fontSize: 10 }}>
                            No periodic tasks found matching "{rkbSearch}"
                          </p>
                        </div>
                      ) : (
                        filteredTasks.map((task) => {
                          const isTaskDone = isDayDone
                          return (
                            <div
                              key={task.id}
                              className="py-2.5 flex items-center justify-between gap-2.5"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                                  style={{ background: isTaskDone ? GREEN : "#EF4444" }}
                                >
                                  {isTaskDone ? (
                                    <CheckCircleRoundedIcon
                                      sx={{ fontSize: 11, color: "white" }}
                                    />
                                  ) : (
                                    <CloseRoundedIcon
                                      sx={{ fontSize: 10, color: "white" }}
                                    />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p
                                    className="truncate"
                                    style={{
                                      color: T.text,
                                      fontSize: 9.5,
                                      fontWeight: 900,
                                      fontFamily: FPOP,
                                    }}
                                  >
                                    {task.name}
                                  </p>
                                  <p
                                    style={{
                                      color: T.textFaint,
                                      fontSize: 7.5,
                                      fontWeight: 700,
                                      marginTop: 1,
                                    }}
                                  >
                                    {task.area}
                                  </p>
                                </div>
                              </div>

                              <span
                                className="px-2.5 py-0.5 rounded-full flex-shrink-0"
                                style={{
                                  background: isTaskDone ? "#DCFCE7" : "#FEE2E2",
                                  color: isTaskDone ? "#16A34A" : "#EF4444",
                                  fontSize: 7.5,
                                  fontWeight: 900,
                                }}
                              >
                                {isTaskDone ? "Done" : "Pending"}
                              </span>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })()}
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

  const BRANCH_RKB_DATA = [
    {
      cabang: "Jakarta",
      pic: "Jackson Napitulu",
      projectsCount: 24,
      plan: 288,
      realisasi: 226,
      color: CABANG_COLOR["Jakarta"] ?? ORANGE,
    },
    {
      cabang: "Jawa Tengah",
      pic: "Ari Kurnianto",
      projectsCount: 5,
      plan: 96,
      realisasi: 76,
      color: CABANG_COLOR["Jawa Tengah"] ?? BLUE,
    },
    {
      cabang: "Jawa Timur",
      pic: "Jackson Naputulu",
      projectsCount: 3,
      plan: 64,
      realisasi: 50,
      color: CABANG_COLOR["Jawa Timur"] ?? PURPLE,
    },
    {
      cabang: "Cabang RRA",
      pic: "Jackson Naputulu",
      projectsCount: 2,
      plan: 48,
      realisasi: 36,
      color: CABANG_COLOR["Cabang RRA"] ?? PURPLE,
    },
    {
      cabang: "Sumatera",
      pic: "Jackson Naputulu",
      projectsCount: 1,
      plan: 32,
      realisasi: 24,
      color: CABANG_COLOR["Sumatera"] ?? TEAL,
    },
  ]

  const TODAY_VERIFIED_CHECKINS = CHECKED_IN_MANAGERS.map((item) => ({
    manager: item.name,
    role: item.role,
    cabang: item.cabang,
    project: item.project,
    time: item.checkInTime,
    photo: item.avatar,
    member:
      MGMT_TEAM.find((m) => m.nama === item.name) || {
        id: item.id,
        nama: item.name,
        level: item.role as any,
        cabang: item.cabang,
        jabatan: item.roleTitle,
        telepon: item.phone,
        email: `${item.name.toLowerCase().replace(/[^a-z]/g, "")}@management.co.id`,
        status: "active" as const,
      },
  }))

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
        <div className="px-4 pt-3 pb-2.5 flex items-center gap-3">
          <button
            onClick={() => {
              if (reportingTab === "projects") {
                setReportingTab("summary")
              } else {
                onBack()
              }
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-all"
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
              {reportingTab === "summary" ? "Visit RKB Summary" : "Visit Reporting"}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9.5 }}>
              {reportingTab === "summary"
                ? "Planning vs Realization Monitoring"
                : `${shown.length} Visit Board Projects`}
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

        {/* Top Segmented Tab Switcher */}
        <div className="px-4 pb-3">
          <div
            className="p-1 rounded-2xl flex items-center gap-1"
            style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
          >
            <button
              onClick={() => setReportingTab("summary")}
              className="flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              style={
                reportingTab === "summary"
                  ? {
                      background: ORANGE,
                      color: "#FFFFFF",
                      boxShadow: "0 2px 8px rgba(234,88,12,0.3)",
                    }
                  : { color: T.textSub }
              }
            >
              <FactCheckRoundedIcon sx={{ fontSize: 15 }} />
              <span style={{ fontSize: 11, fontWeight: 900, fontFamily: FPOP }}>
                RKB Summary
              </span>
            </button>
            <button
              onClick={() => setReportingTab("projects")}
              className="flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
              style={
                reportingTab === "projects"
                  ? {
                      background: ORANGE,
                      color: "#FFFFFF",
                      boxShadow: "0 2px 8px rgba(234,88,12,0.3)",
                    }
                  : { color: T.textSub }
              }
            >
              <WorkRoundedIcon sx={{ fontSize: 14 }} />
              <span style={{ fontSize: 11, fontWeight: 900, fontFamily: FPOP }}>
                Project Directory ({shown.length})
              </span>
            </button>
          </div>

          {/* Project search and filters - visible when in projects tab */}
          {reportingTab === "projects" && (
            <div className="mt-2.5">
              <div
                className="flex items-center gap-2 px-3 rounded-xl mb-2"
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
                  className="flex-1 py-2 bg-transparent outline-none"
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
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {reportingTab === "summary" ? (
        <div
          className="flex-1 overflow-y-auto px-4 py-3.5"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Section Hari Ini (Today's Planning vs Realization) */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <CalendarMonthRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                <span
                  style={{
                    color: T.text,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Today
                </span>
                <span style={{ color: T.textFaint, fontSize: 9.5 }}>· 10 Nov 2026</span>
              </div>
              <span
                className="px-2 py-0.5 rounded-full flex items-center gap-1"
                style={{
                  background: `${GREEN}15`,
                  color: GREEN,
                  fontSize: 8.5,
                  fontWeight: 900,
                }}
              >
                <CheckCircleRoundedIcon sx={{ fontSize: 11 }} />
                77.8% On Track
              </span>
            </div>

            {/* Metrics Card Hari Ini */}
            <div
              className="rounded-2xl p-3.5"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              {/* 3 Columns */}
              <div
                className="grid grid-cols-3 gap-2 pb-3"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                {/* Planning */}
                <div
                  className="p-2.5 rounded-xl text-center"
                  style={{ background: T.inputBg }}
                >
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                    }}
                  >
                    PLANNING (RKB)
                  </p>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 20,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 2,
                    }}
                  >
                    36
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                    Scheduled Visits
                  </p>
                </div>

                {/* Realisasi */}
                <div
                  className="p-2.5 rounded-xl text-center"
                  style={{
                    background: `${GREEN}10`,
                    border: `1px solid ${GREEN}25`,
                  }}
                >
                  <p
                    style={{
                      color: GREEN,
                      fontSize: 8.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                    }}
                  >
                    REALIZATION
                  </p>
                  <p
                    style={{
                      color: GREEN,
                      fontSize: 20,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 2,
                    }}
                  >
                    28
                  </p>
                  <p
                    style={{
                      color: GREEN,
                      fontSize: 7.5,
                      fontWeight: 700,
                      marginTop: 1,
                    }}
                  >
                    Checked-In On-Site
                  </p>
                </div>

                {/* Belum Realisasi */}
                <div
                  className="p-2.5 rounded-xl text-center"
                  style={{
                    background: `${RED}0C`,
                    border: `1px solid ${RED}20`,
                  }}
                >
                  <p
                    style={{
                      color: RED,
                      fontSize: 8.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                    }}
                  >
                    UNREALIZED
                  </p>
                  <p
                    style={{
                      color: RED,
                      fontSize: 20,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 2,
                    }}
                  >
                    8
                  </p>
                  <p
                    style={{
                      color: RED,
                      fontSize: 7.5,
                      fontWeight: 700,
                      marginTop: 1,
                    }}
                  >
                    Pending / On-The-Way
                  </p>
                </div>
              </div>

              {/* Progress Bar Hari Ini */}
              <div className="pt-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span style={{ color: T.textSub, fontSize: 9.5, fontWeight: 800 }}>
                    Today's Realization Progress
                  </span>
                  <span style={{ color: GREEN, fontSize: 10, fontWeight: 900 }}>
                    28 / 36 Visits (77.8%)
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full overflow-hidden"
                  style={{ background: T.inputBg }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: "77.8%",
                      background: `linear-gradient(90deg, ${ORANGE}, ${GREEN})`,
                    }}
                  />
                </div>

                {/* Manager Presence Indicator (Interactive: Click to view details) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setManagerAttendanceTab("pending")
                    setManagerAttendanceModalOpen(true)
                  }}
                  className="mt-3 flex items-center justify-between px-2.5 py-2 rounded-xl active:scale-[0.99] transition-all cursor-pointer group"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${RED}25`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <FingerprintRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                    <span style={{ color: T.text, fontSize: 9.5, fontWeight: 800 }}>
                      On-Site Manager Attendance:
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setManagerAttendanceTab("checkedIn")
                        setManagerAttendanceModalOpen(true)
                      }}
                      className="px-2 py-0.5 rounded text-[9.5px] font-black hover:opacity-85 transition-opacity"
                      style={{ color: GREEN, background: `${GREEN}15` }}
                    >
                      11 Checked In
                    </button>
                    <span style={{ color: T.textFaint, fontSize: 9 }}>•</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setManagerAttendanceTab("pending")
                        setManagerAttendanceModalOpen(true)
                      }}
                      className="px-2 py-0.5 rounded text-[9.5px] font-black flex items-center gap-0.5 active:scale-95 transition-all shadow-sm"
                      style={{
                        color: "#FFFFFF",
                        background: RED,
                      }}
                    >
                      <span>3 Not Checked In</span>
                      <ChevronRightRoundedIcon sx={{ fontSize: 12 }} />
                    </button>
                  </div>
                </div>

                {/* Visit Types Today */}
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  <div
                    className="px-2 py-1.5 rounded-lg flex items-center justify-between"
                    style={{ background: `${ORANGE}0E` }}
                  >
                    <span style={{ color: T.textSub, fontSize: 8.5, fontWeight: 800 }}>
                      Routine
                    </span>
                    <span style={{ color: ORANGE, fontSize: 8.5, fontWeight: 900 }}>
                      15 / 18
                    </span>
                  </div>
                  <div
                    className="px-2 py-1.5 rounded-lg flex items-center justify-between"
                    style={{ background: `${BLUE}0E` }}
                  >
                    <span style={{ color: T.textSub, fontSize: 8.5, fontWeight: 800 }}>
                      Meeting
                    </span>
                    <span style={{ color: BLUE, fontSize: 8.5, fontWeight: 900 }}>
                      8 / 10
                    </span>
                  </div>
                  <div
                    className="px-2 py-1.5 rounded-lg flex items-center justify-between"
                    style={{ background: `${RED}0E` }}
                  >
                    <span style={{ color: T.textSub, fontSize: 8.5, fontWeight: 800 }}>
                      Inspection
                    </span>
                    <span style={{ color: RED, fontSize: 8.5, fontWeight: 900 }}>
                      5 / 8
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Bulan Ini (November 2026 - Planning vs Realization) */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <TrendingUpRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                <span
                  style={{
                    color: T.text,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  This Month (November 2026)
                </span>
              </div>
              <span style={{ color: T.textFaint, fontSize: 9.5 }}>
                Target Pace: 75%
              </span>
            </div>

            {/* Monthly Highlight Summary Card */}
            <div
              className="rounded-2xl p-3.5 mb-2.5"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Monthly Planning Target
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <p
                      style={{
                        color: T.text,
                        fontSize: 22,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      528
                    </p>
                    <span style={{ color: T.textFaint, fontSize: 9.5 }}>
                      Scheduled Visits
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    style={{
                      color: GREEN,
                      fontSize: 8.5,
                      fontWeight: 800,
                      textTransform: "uppercase",
                    }}
                  >
                    Total Realization
                  </p>
                  <div className="flex items-baseline justify-end gap-1.5 mt-0.5">
                    <p
                      style={{
                        color: GREEN,
                        fontSize: 22,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      412
                    </p>
                    <span style={{ color: GREEN, fontSize: 10, fontWeight: 800 }}>
                      (78.0%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Monthly Progress Bar */}
              <div
                className="w-full h-2.5 rounded-full overflow-hidden mb-2"
                style={{ background: T.inputBg }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: "78%",
                    background: `linear-gradient(90deg, ${ORANGE}, ${GREEN})`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: GREEN }} />
                  <span style={{ color: T.textSub, fontSize: 8.5 }}>
                    Realized: 412 Visits
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: T.textFaint }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 8.5 }}>
                    Remaining Target: 116 Visits
                  </span>
                </div>
              </div>
            </div>

            {/* Branch Breakdown (Planning vs Realization) */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              <div
                className="px-3.5 py-2.5 flex items-center justify-between"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <p
                  style={{
                    color: T.text,
                    fontSize: 10.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Planning vs Realization by Branch
                </p>
                <span style={{ color: T.textFaint, fontSize: 8.5 }}>
                  Click branch to view projects
                </span>
              </div>

              {/* List of 5 branches */}
              {BRANCH_RKB_DATA.map((item, idx) => {
                const pct = Math.round((item.realisasi / item.plan) * 100)
                return (
                  <button
                    key={item.cabang}
                    onClick={() => {
                      setBranch(item.cabang)
                      setZone("All")
                      setReportingTab("projects")
                    }}
                    className="w-full px-3.5 py-2.5 text-left active:opacity-70 transition-all flex flex-col gap-1.5"
                    style={{
                      borderBottom:
                        idx < BRANCH_RKB_DATA.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${item.color}15` }}
                        >
                          <LocationOnRoundedIcon
                            sx={{ fontSize: 14, color: item.color }}
                          />
                        </div>
                        <div>
                          <p style={{ color: T.text, fontSize: 10.5, fontWeight: 900 }}>
                            {item.cabang}
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 8 }}>
                            PIC:{" "}
                            <span style={{ color: T.textSub, fontWeight: 800 }}>
                              {item.pic}
                            </span>{" "}
                            · {item.projectsCount} Projects
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span
                          className="px-2 py-0.5 rounded-full"
                          style={{
                            background: pct >= 78 ? `${GREEN}15` : `${ORANGE}15`,
                            color: pct >= 78 ? GREEN : ORANGE,
                            fontSize: 8.5,
                            fontWeight: 900,
                          }}
                        >
                          {pct}%
                        </span>
                        <p
                          style={{
                            color: T.textSub,
                            fontSize: 8.5,
                            fontWeight: 800,
                            marginTop: 2,
                          }}
                        >
                          {item.realisasi} / {item.plan}
                        </p>
                      </div>
                    </div>

                    {/* Micro Progress Bar */}
                    <div
                      className="w-full h-1.5 rounded-full overflow-hidden"
                      style={{ background: T.inputBg }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, background: item.color }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Level Breakdown: GM / OM / FM */}
            <div
              className="rounded-2xl p-3 mt-2.5"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              <p
                style={{
                  color: T.text,
                  fontSize: 10,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginBottom: 8,
                }}
              >
                Realization by Management Level (This Month)
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div
                  className="p-2 rounded-xl text-center"
                  style={{ background: T.inputBg }}
                >
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black"
                    style={{ background: `${PURPLE}18`, color: PURPLE }}
                  >
                    GM
                  </span>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 12,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 4,
                    }}
                  >
                    42 / 48
                  </p>
                  <p style={{ color: GREEN, fontSize: 8, fontWeight: 800 }}>
                    87.5% Realized
                  </p>
                </div>

                <div
                  className="p-2 rounded-xl text-center"
                  style={{ background: T.inputBg }}
                >
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black"
                    style={{ background: `${BLUE}18`, color: BLUE }}
                  >
                    OM
                  </span>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 12,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 4,
                    }}
                  >
                    154 / 192
                  </p>
                  <p style={{ color: GREEN, fontSize: 8, fontWeight: 800 }}>
                    80.2% Realized
                  </p>
                </div>

                <div
                  className="p-2 rounded-xl text-center"
                  style={{ background: T.inputBg }}
                >
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black"
                    style={{ background: `${TEAL}18`, color: TEAL }}
                  >
                    FM
                  </span>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 12,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      marginTop: 4,
                    }}
                  >
                    216 / 288
                  </p>
                  <p style={{ color: ORANGE, fontSize: 8, fontWeight: 800 }}>
                    75.0% Realized
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Check-ins Today */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <FingerprintRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                <span
                  style={{
                    color: T.text,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Today's Live Visit Attendance
                </span>
              </div>
              <span style={{ color: GREEN, fontSize: 9, fontWeight: 800 }}>
                ● Live Verified ({TODAY_VERIFIED_CHECKINS.length})
              </span>
            </div>

            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              {TODAY_VERIFIED_CHECKINS.map((item, idx) => (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => setVisitedProjectsManager(item.member)}
                  className="px-3.5 py-2.5 flex items-center gap-2.5 active:opacity-70 transition-all cursor-pointer"
                  style={{
                    borderBottom:
                      idx < TODAY_VERIFIED_CHECKINS.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      overflow: "hidden",
                      flexShrink: 0,
                      border: `1.5px solid ${ORANGE}35`,
                    }}
                  >
                    <img
                      src={item.photo}
                      alt={item.manager}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span style={{ color: T.text, fontSize: 10, fontWeight: 900 }}>
                        {item.manager}
                      </span>
                      <span
                        className="px-1 py-0.2 rounded"
                        style={{
                          background: item.role === "GM" ? `${PURPLE}15` : `${BLUE}15`,
                          color: item.role === "GM" ? PURPLE : BLUE,
                          fontSize: 7.5,
                          fontWeight: 900,
                        }}
                      >
                        {item.role}
                      </span>
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          marginLeft: "auto",
                        }}
                      >
                        {item.time}
                      </span>
                    </div>
                    <p
                      style={{
                        color: T.textSub,
                        fontSize: 8.5,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.project}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                      {item.cabang} ·{" "}
                      <span style={{ color: GREEN, fontWeight: 800 }}>
                        ✓ Attendance Check-In Verified
                      </span>
                    </p>
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 13, color: T.textFaint }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Primary CTA */}
          <div className="pt-1 pb-4">
            <button
              onClick={() => setReportingTab("projects")}
              className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 font-black text-white active:scale-98 transition-all"
              style={{
                background: `linear-gradient(135deg, ${ORANGE}, #D97706)`,
                boxShadow: "0 4px 14px rgba(234, 88, 12, 0.35)",
                fontFamily: FPOP,
                fontSize: 12.5,
              }}
            >
              <WorkRoundedIcon sx={{ fontSize: 17 }} />
              <span>
                View Visit Board Project Directory ({VISIT_REPORT_PROJECTS.length} Projects)
              </span>
              <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
            </button>
          </div>
        </div>
      ) : (
        /* Project Directory List Tab */
        <div
          className="flex-1 overflow-y-auto px-4 py-3"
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
      )}

      {visitedProjectsManager && (
        <ManagerProjectVisitsModal
          manager={visitedProjectsManager}
          onClose={() => setVisitedProjectsManager(null)}
          T={T}
        />
      )}

      {managerAttendanceModalOpen && (
        <ManagerAttendanceDetailModal
          isOpen={managerAttendanceModalOpen}
          initialTab={managerAttendanceTab}
          onClose={() => setManagerAttendanceModalOpen(false)}
          T={T}
        />
      )}
    </div>
  )
}

// ── REGIONAL & PROJECT ATTENDANCE EVALUATION (Hierarchy: Manpower ➔ Project ➔ Regional) ──
interface ProjectAttendanceStat {
  projectName: string
  cabang: string
  omName: string
  totalManpower: number
  hadirCount: number
  terlambatCount: number
  belumCount: number
  avgAttendance: number
  hadirPct: number
  terlambatPct: number
  belumPct: number
  manpowerList: RankedPerson[]
}

interface RegionalAttendanceSummary {
  cabang: string
  displayName: string
  color: string
  totalManpower: number
  totalProjects: number
  hadirCount: number
  terlambatCount: number
  belumCount: number
  avgAttendance: number
  hadirPct: number
  terlambatPct: number
  belumPct: number
  bestProject: ProjectAttendanceStat
  worstProject: ProjectAttendanceStat
  projects: ProjectAttendanceStat[]
  manpowerList: RankedPerson[]
}

function getProjectOperationManager(projectName: string, cabang: string): string {
  const norm = projectName.toLowerCase().replace(/[^a-z0-9]/g, "")
  const match = (rkbFullData as any).projects?.find((p: any) => {
    const pNorm = (p.name || "").toLowerCase().replace(/[^a-z0-9]/g, "")
    return pNorm.includes(norm) || norm.includes(pNorm)
  })
  if (match) {
    const ops = [match.op1, match.op2, match.op3, match.op4, match.op5].filter(Boolean)
    const om = ops.find((o: any) => o.role === "OM")
    if (om && om.name) return om.name
  }
  const branchOMs: Record<string, string[]> = {
    Jakarta: ["SUMARTONO", "HERI EKA PUTRA", "BODI KENCANA", "NURHASAN"],
    "Jawa Barat": ["RISMAN EFENDY", "ADE ANA"],
    "Jawa Tengah": ["A MASDAR IRAWAN", "SUHERMAN"],
    "Jawa Timur": ["DOEDIK", "SLAMET ARIANTO"],
    Sumatera: ["MUHAMMAD ARIZAL BUSJRO", "AGUNG ERNAWANTO"],
    Bali: ["I KADEK FRADITA ADRIANA", "I MADE GUNAWAN ADI SAPUTRA"],
    "Cabang RRA": ["YONGKI WIDYARI", "BODI KENCANA"],
    RRA: ["YONGKI WIDYARI", "BODI KENCANA"],
  }
  const list = branchOMs[cabang] || branchOMs["Jakarta"]
  const hash = projectName.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return list[hash % list.length]
}

function RegionalAttendanceDetailView({
  regional,
  rank,
  totalRegionals,
  onBack,
  onSelectPerson,
  T,
}: {
  regional: RegionalAttendanceSummary
  rank: number
  totalRegionals: number
  onBack: () => void
  onSelectPerson: (person: MPData) => void
  T: any
}) {
  const [tab, setTab] = useState<"projects" | "manpower">("projects")
  const [projectSort, setProjectSort] = useState<"worst" | "best">("worst")
  const [projectSearch, setProjectSearch] = useState("")
  const [mpFilter, setMpFilter] = useState<"all" | "hadir" | "terlambat" | "belum">("all")
  const [mpSearch, setMpSearch] = useState("")
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  const isBest = rank === 1
  const isWorst = rank === totalRegionals
  const rankColor = isBest ? GREEN : isWorst ? RED : rank <= 3 ? ORANGE : T.textSub

  // Filtered projects inside this regional
  const filteredProjects = useMemo(() => {
    let list = [...regional.projects]
    if (projectSearch.trim()) {
      const q = projectSearch.toLowerCase()
      list = list.filter((p) => p.projectName.toLowerCase().includes(q))
    }
    list.sort((a, b) =>
      projectSort === "worst"
        ? a.avgAttendance - b.avgAttendance
        : b.avgAttendance - a.avgAttendance,
    )
    return list
  }, [regional.projects, projectSearch, projectSort])

  // Filtered manpower inside this regional
  const filteredManpower = useMemo(() => {
    let list = [...regional.manpowerList]
    if (mpFilter !== "all") {
      list = list.filter((item) => item.person.absenStatus === mpFilter)
    }
    if (mpSearch.trim()) {
      const q = mpSearch.toLowerCase()
      list = list.filter(
        (item) =>
          item.person.nama.toLowerCase().includes(q) ||
          item.person.nuc.toLowerCase().includes(q) ||
          item.person.project.toLowerCase().includes(q),
      )
    }
    return list
  }, [regional.manpowerList, mpFilter, mpSearch])

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Header */}
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={12} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-all"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p
                className="truncate"
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                {regional.displayName}
              </p>
              <span
                className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider flex-shrink-0"
                style={{
                  background: `${rankColor}18`,
                  color: rankColor,
                  border: `1px solid ${rankColor}35`,
                }}
              >
                Rank #{rank} of {totalRegionals}
              </span>
            </div>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              Project & Manpower Attendance Analysis Details
            </p>
          </div>
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs"
            style={{
              background: `${regional.color}18`,
              color: regional.color,
              border: `1px solid ${regional.color}35`,
            }}
          >
            #{rank}
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        className="flex-1 overflow-y-auto pb-10"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Compact Summary Card (Keterangan atas lebih kecil, Hirarki dihapus) */}
        <div className="px-4 pt-3 pb-1">
          <div
            className="p-2.5 rounded-2xl"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 8,
                    fontWeight: 850,
                    letterSpacing: "0.06em",
                  }}
                  className="uppercase"
                >
                  REGIONAL AVG ATTENDANCE
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    style={{
                      color:
                        regional.avgAttendance >= 90
                          ? GREEN
                          : regional.avgAttendance >= 85
                            ? ORANGE
                            : RED,
                      fontSize: 22,
                      fontWeight: 900,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {regional.avgAttendance}%
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase"
                    style={{
                      background:
                        regional.avgAttendance >= 90
                          ? `${GREEN}18`
                          : regional.avgAttendance >= 85
                            ? `${ORANGE}18`
                            : `${RED}18`,
                      color:
                        regional.avgAttendance >= 90
                          ? GREEN
                          : regional.avgAttendance >= 85
                            ? ORANGE
                            : RED,
                    }}
                  >
                    {regional.avgAttendance >= 90
                      ? "Excellent"
                      : regional.avgAttendance >= 85
                        ? "Good"
                        : "Needs Attention"}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p style={{ color: T.text, fontSize: 10, fontWeight: 900 }}>
                  {regional.totalProjects} Projects · {regional.totalManpower} MP
                </p>
                <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                  Branch Coverage
                </p>
              </div>
            </div>

            {/* Micro Multi-segmented Bar */}
            <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-800 mt-2">
              <div style={{ width: `${regional.hadirPct}%`, background: GREEN }} />
              <div style={{ width: `${regional.terlambatPct}%`, background: ORANGE }} />
              <div style={{ width: `${regional.belumPct}%`, background: RED }} />
            </div>

            {/* Inline Presence Breakdown */}
            <div className="flex items-center justify-between text-[7.5px] mt-1.5 font-bold">
              <span style={{ color: GREEN }}>● Present: {regional.hadirCount} ({regional.hadirPct}%)</span>
              <span style={{ color: ORANGE }}>● Late: {regional.terlambatCount} ({regional.terlambatPct}%)</span>
              <span style={{ color: RED }}>● Absent: {regional.belumCount} ({regional.belumPct}%)</span>
            </div>

            {/* Mini Callout: Best vs Lowest Project in this Regional */}
            <div className="grid grid-cols-2 gap-1.5 mt-2 pt-2 border-t" style={{ borderColor: T.divider }}>
              {regional.worstProject && (
                <div
                  className="p-1.5 rounded-lg flex items-center justify-between gap-1"
                  style={{ background: `${RED}08`, border: `1px solid ${RED}20` }}
                >
                  <div className="min-w-0">
                    <p className="text-[7px] font-black uppercase text-red-600 truncate">
                      ⚠️ Lowest
                    </p>
                    <p className="font-extrabold text-[8.5px] truncate" style={{ color: T.text }}>
                      {regional.worstProject.projectName}
                    </p>
                  </div>
                  <span className="font-black text-[9.5px] text-red-600 flex-shrink-0">
                    {regional.worstProject.avgAttendance}%
                  </span>
                </div>
              )}

              {regional.bestProject && (
                <div
                  className="p-1.5 rounded-lg flex items-center justify-between gap-1"
                  style={{ background: `${GREEN}08`, border: `1px solid ${GREEN}20` }}
                >
                  <div className="min-w-0">
                    <p className="text-[7px] font-black uppercase text-emerald-600 truncate">
                      ⭐ Highest
                    </p>
                    <p className="font-extrabold text-[8.5px] truncate" style={{ color: T.text }}>
                      {regional.bestProject.projectName}
                    </p>
                  </div>
                  <span className="font-black text-[9.5px] text-emerald-600 flex-shrink-0">
                    {regional.bestProject.avgAttendance}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tab Navigation: Projects Breakdown vs Manpower List */}
        <div className="px-4 pt-2.5 pb-2">
          <div
            className="grid grid-cols-2 p-1 rounded-xl"
            style={{ background: T.inputBg }}
          >
            <button
              onClick={() => setTab("projects")}
              className="py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-[10.5px] font-black transition-all"
              style={{
                background: tab === "projects" ? ORANGE : "transparent",
                color: tab === "projects" ? "white" : T.textFaint,
              }}
            >
              <WorkRoundedIcon sx={{ fontSize: 13 }} />
              <span>Project Directory ({regional.totalProjects})</span>
            </button>
            <button
              onClick={() => setTab("manpower")}
              className="py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-[10.5px] font-black transition-all"
              style={{
                background: tab === "manpower" ? ORANGE : "transparent",
                color: tab === "manpower" ? "white" : T.textFaint,
              }}
            >
              <GroupsRoundedIcon sx={{ fontSize: 13 }} />
              <span>Manpower Directory ({regional.totalManpower})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Projects Breakdown (Thinner spacing between list items) */}
        {tab === "projects" && (
          <div className="px-4 py-1 space-y-1.5">
            {/* Search and Sort controls */}
            <div className="flex items-center gap-2">
              <div
                className="flex-1 flex items-center gap-1.5 px-2.5 py-1 rounded-xl border"
                style={{ background: T.card, borderColor: T.cardBorder }}
              >
                <SearchRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                <input
                  type="text"
                  placeholder="Search project name..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  className="w-full bg-transparent outline-none text-[11px]"
                  style={{ color: T.text }}
                />
                {projectSearch && (
                  <button
                    onClick={() => setProjectSearch("")}
                    className="text-xs text-gray-400"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Sort worst / best toggle */}
              <button
                onClick={() =>
                  setProjectSort((s) => (s === "worst" ? "best" : "worst"))
                }
                className="px-2 py-1 rounded-xl text-[8px] font-black border flex items-center gap-1 flex-shrink-0"
                style={{
                  background:
                    projectSort === "worst" ? `${RED}14` : `${GREEN}14`,
                  color: projectSort === "worst" ? RED : GREEN,
                  borderColor:
                    projectSort === "worst" ? `${RED}30` : `${GREEN}30`,
                }}
              >
                <span>
                  {projectSort === "worst" ? "↓ Lowest First" : "↑ Highest First"}
                </span>
              </button>
            </div>

            {/* List of projects: Compact List View with thinner spacing */}
            <div
              className="rounded-2xl overflow-hidden divide-y"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
                borderColor: T.divider,
              }}
            >
              {filteredProjects.map((p, idx) => {
                const isWorstProj =
                  p.projectName === regional.worstProject.projectName
                const isBestProj =
                  p.projectName === regional.bestProject.projectName
                const isExpanded = expandedProject === p.projectName

                const sudahAbsenList = p.manpowerList.filter(
                  (m) =>
                    m.person.absenStatus === "hadir" ||
                    m.person.absenStatus === "terlambat",
                )
                const alfaList = p.manpowerList.filter(
                  (m) =>
                    m.person.absenStatus === "belum" ||
                    !m.person.absenStatus,
                )

                return (
                  <div key={p.projectName} className="transition-all">
                    {/* Clickable project row header (Thinner vertical spacing) */}
                    <div
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : p.projectName)
                      }
                      className="px-3 py-1.5 cursor-pointer active:bg-black/5 dark:active:bg-white/5 transition-colors"
                    >
                      {/* Line 1: Rank, Project Name, and Attendance % */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex items-center gap-1.5">
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 8,
                              fontWeight: 800,
                            }}
                          >
                            #{idx + 1}
                          </span>
                          <p
                            className="font-extrabold text-[10.5px] truncate"
                            style={{ color: T.text, fontFamily: FPOP }}
                          >
                            {p.projectName}
                          </p>
                          {isWorstProj && (
                            <span
                              className="px-1 py-0.2 rounded text-[6.5px] font-black uppercase flex-shrink-0"
                              style={{ background: `${RED}18`, color: RED }}
                            >
                              Lowest
                            </span>
                          )}
                          {isBestProj && (
                            <span
                              className="px-1 py-0.2 rounded text-[6.5px] font-black uppercase flex-shrink-0"
                              style={{ background: `${GREEN}18`, color: GREEN }}
                            >
                              Highest
                            </span>
                          )}
                        </div>

                        <div className="text-right flex items-center gap-1.5 flex-shrink-0">
                          <span
                            style={{
                              color:
                                p.avgAttendance >= 95
                                    ? GREEN
                                    : p.avgAttendance >= 85
                                      ? ORANGE
                                      : RED,
                              fontSize: 11.5,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {p.avgAttendance}%
                          </span>
                          <ChevronRightRoundedIcon
                            sx={{
                              fontSize: 13,
                              color: T.textFaint,
                              transform: isExpanded ? "rotate(90deg)" : "none",
                              transition: "transform 0.2s",
                            }}
                          />
                        </div>
                      </div>

                      {/* Line 2: Operation Manager (OM), Manpower count & Presence status */}
                      <div className="flex items-center justify-between mt-0.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className="px-1.5 py-0.2 rounded text-[6.5px] font-black uppercase flex-shrink-0"
                            style={{ background: `${BLUE}18`, color: BLUE }}
                          >
                            OM
                          </span>
                          <span
                            className="text-[8px] font-extrabold truncate"
                            style={{ color: T.textSub }}
                          >
                            {p.omName}
                          </span>
                          <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                            · {p.totalManpower} MP
                          </span>
                        </div>

                        {/* Presence summary badges */}
                        <div className="flex items-center gap-1.5 text-[7px] font-extrabold flex-shrink-0">
                          <span style={{ color: GREEN }}>
                            {p.hadirCount} Present
                          </span>
                          {p.terlambatCount > 0 && (
                            <span style={{ color: ORANGE }}>
                              · {p.terlambatCount} Late
                            </span>
                          )}
                          {p.belumCount > 0 ? (
                            <span
                              className="px-1 py-0.2 rounded text-[6.5px] font-black uppercase"
                              style={{ background: `${RED}18`, color: RED }}
                            >
                              {p.belumCount} Absent
                            </span>
                          ) : (
                            <span style={{ color: GREEN }}>· 0 Absent</span>
                          )}
                        </div>
                      </div>

                      {/* Line 3: Ultra-thin progress bar */}
                      <div className="w-full h-1 rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-800 mt-1">
                        <div
                          style={{
                            width: `${p.hadirPct}%`,
                            background: GREEN,
                          }}
                        />
                        <div
                          style={{
                            width: `${p.terlambatPct}%`,
                            background: ORANGE,
                          }}
                        />
                        <div
                          style={{
                            width: `${p.belumPct}%`,
                            background: RED,
                          }}
                        />
                      </div>
                    </div>

                    {/* Expanded Project Details: List Manpower Checked In & Absent */}
                    {isExpanded && (
                      <div
                        className="border-t divide-y"
                        style={{
                          borderColor: T.divider,
                          background: `${T.inputBg}60`,
                        }}
                      >
                        {/* Section 1: ABSENT / UNRECORDED (Highlighted first for management intervention) */}
                        <div className="p-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className="px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-wider flex items-center gap-1"
                              style={{
                                background: alfaList.length > 0 ? `${RED}20` : `${GREEN}18`,
                                color: alfaList.length > 0 ? RED : GREEN,
                              }}
                            >
                              <span>{alfaList.length > 0 ? "⚠️" : "✓"}</span>
                              <span>
                                {alfaList.length > 0
                                  ? `Absent / Unrecorded (${alfaList.length} People)`
                                  : "No Absenteeism (100% Present)"}
                              </span>
                            </span>
                            <span style={{ color: T.textFaint, fontSize: 7 }}>
                              Project: {p.projectName}
                            </span>
                          </div>

                          {alfaList.length > 0 ? (
                            <div
                              className="rounded-xl overflow-hidden divide-y border"
                              style={{
                                background: T.card,
                                borderColor: `${RED}30`,
                              }}
                            >
                              {alfaList.map((mpItem, mIdx) => (
                                <div
                                  key={mpItem.person.nuc}
                                  onClick={() => onSelectPerson(mpItem.person)}
                                  className="px-2.5 py-1.2 flex items-center justify-between gap-2 active:bg-black/5 dark:active:bg-white/5 cursor-pointer text-[8px]"
                                >
                                  <div className="min-w-0 flex items-center gap-1.5">
                                    <span style={{ color: RED, fontSize: 7, fontWeight: 900 }}>
                                      #{mIdx + 1}
                                    </span>
                                    <span
                                      className="font-extrabold truncate"
                                      style={{ color: RED }}
                                    >
                                      {mpItem.person.nama}
                                    </span>
                                    <span
                                      style={{
                                        color: PURPLE,
                                        fontWeight: 800,
                                      }}
                                    >
                                      {mpItem.person.nuc}
                                    </span>
                                    <span style={{ color: T.textFaint }}>
                                      · {mpItem.person.jabatan} (Shift {mpItem.person.shift || "Morning"})
                                    </span>
                                  </div>
                                  <div className="text-right flex items-center gap-1.5 flex-shrink-0">
                                    <span
                                      className="px-1.5 py-0.2 rounded text-[6.5px] font-black uppercase"
                                      style={{
                                        background: `${RED}18`,
                                        color: RED,
                                      }}
                                    >
                                      ABSENT
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p
                              className="text-[7.5px] font-bold px-1"
                              style={{ color: GREEN }}
                            >
                              All {p.totalManpower} personnel in this project have recorded their attendance.
                            </p>
                          )}
                        </div>

                        {/* Section 2: CHECKED IN (Present & Late) */}
                        <div className="p-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className="px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-wider flex items-center gap-1"
                              style={{ background: `${GREEN}18`, color: GREEN }}
                            >
                              <span>✓</span>
                              <span>Checked In ({sudahAbsenList.length} People)</span>
                            </span>
                            <span style={{ color: T.textFaint, fontSize: 7 }}>
                              Present: {p.hadirCount} · Late: {p.terlambatCount}
                            </span>
                          </div>

                          <div
                            className="rounded-xl overflow-hidden divide-y border"
                            style={{
                              background: T.card,
                              borderColor: T.cardBorder,
                            }}
                          >
                            {sudahAbsenList.map((mpItem, mIdx) => (
                              <div
                                key={mpItem.person.nuc}
                                onClick={() => onSelectPerson(mpItem.person)}
                                className="px-2.5 py-1.2 flex items-center justify-between gap-2 active:bg-black/5 dark:active:bg-white/5 cursor-pointer text-[8px]"
                              >
                                <div className="min-w-0 flex items-center gap-1.5">
                                  <span style={{ color: T.textFaint, fontSize: 7 }}>
                                    #{mIdx + 1}
                                  </span>
                                  <span
                                    className="font-extrabold truncate"
                                    style={{ color: T.text }}
                                  >
                                    {mpItem.person.nama}
                                  </span>
                                  <span
                                    style={{
                                      color: PURPLE,
                                      fontWeight: 800,
                                    }}
                                  >
                                    {mpItem.person.nuc}
                                  </span>
                                  <span style={{ color: T.textFaint }}>
                                    · {mpItem.person.jabatan}
                                  </span>
                                </div>
                                <div className="text-right flex items-center gap-1.5 flex-shrink-0">
                                  {mpItem.person.checkInTime && (
                                    <span style={{ color: T.textFaint, fontSize: 7 }}>
                                      {mpItem.person.checkInTime}
                                    </span>
                                  )}
                                  <span
                                    className="px-1.5 py-0.2 rounded text-[6.5px] font-black uppercase"
                                    style={{
                                      background:
                                        mpItem.person.absenStatus === "hadir"
                                          ? `${GREEN}18`
                                          : `${ORANGE}18`,
                                      color:
                                        mpItem.person.absenStatus === "hadir"
                                          ? GREEN
                                          : ORANGE,
                                    }}
                                  >
                                    {mpItem.person.absenStatus === "terlambat"
                                      ? "LATE"
                                      : "PRESENT"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* TAB 2: Manpower List (List daftar manpower tanpa foto profile, lebih tipis spasi antar list) */}
        {tab === "manpower" && (
          <div className="px-4 py-1 space-y-1.5">
            {/* Search and status filters */}
            <div className="space-y-1">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl border"
                style={{ background: T.card, borderColor: T.cardBorder }}
              >
                <SearchRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                <input
                  type="text"
                  placeholder="Search name, NUC, or project..."
                  value={mpSearch}
                  onChange={(e) => setMpSearch(e.target.value)}
                  className="w-full bg-transparent outline-none text-[11px]"
                  style={{ color: T.text }}
                />
                {mpSearch && (
                  <button
                    onClick={() => setMpSearch("")}
                    className="text-xs text-gray-400"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Status Pills */}
              <div
                className="flex items-center gap-1 overflow-x-auto pb-0.5"
                style={{ scrollbarWidth: "none" }}
              >
                {[
                  {
                    key: "all" as const,
                    label: `All (${regional.totalManpower})`,
                  },
                  {
                    key: "hadir" as const,
                    label: `Present (${regional.hadirCount})`,
                  },
                  {
                    key: "terlambat" as const,
                    label: `Late (${regional.terlambatCount})`,
                  },
                  {
                    key: "belum" as const,
                    label: `Absent (${regional.belumCount})`,
                  },
                ].map((pill) => {
                  const active = mpFilter === pill.key
                  const color =
                    pill.key === "hadir"
                      ? GREEN
                      : pill.key === "terlambat"
                        ? ORANGE
                        : pill.key === "belum"
                          ? RED
                          : PURPLE
                  return (
                    <button
                      key={pill.key}
                      onClick={() => setMpFilter(pill.key)}
                      className="px-2 py-0.5 rounded-full text-[8px] font-black transition-all whitespace-nowrap"
                      style={{
                        background: active ? color : T.card,
                        color: active ? "white" : T.textSub,
                        border: `1px solid ${active ? color : T.cardBorder}`,
                      }}
                    >
                      {pill.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* List of manpower: Compact List View (NO PROFILE PHOTO & Thinner spacing) */}
            <div
              className="rounded-2xl overflow-hidden divide-y"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
                borderColor: T.divider,
              }}
            >
              {filteredManpower.length ? (
                filteredManpower.map((mpItem, mIdx) => {
                  const p = mpItem.person
                  const isAlfa = p.absenStatus === "belum" || !p.absenStatus
                  const isLate = p.absenStatus === "terlambat"
                  const personScore = isAlfa ? 0 : isLate ? 90 : 100

                  return (
                    <div
                      key={p.nuc}
                      onClick={() => onSelectPerson(p)}
                      className="px-3 py-1.5 flex items-center justify-between gap-2 active:bg-black/5 dark:active:bg-white/5 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          style={{
                            color: isAlfa ? RED : T.textFaint,
                            fontSize: 7.5,
                            fontWeight: 800,
                            width: 16,
                            flexShrink: 0,
                            textAlign: "center",
                          }}
                        >
                          #{mIdx + 1}
                        </span>
                        <div className="min-w-0">
                          <p
                            className="truncate text-[10px] font-extrabold"
                            style={{
                              color: isAlfa ? RED : T.text,
                              fontFamily: FPOP,
                            }}
                          >
                            {p.nama}
                          </p>
                          <p
                            className="truncate text-[7px]"
                            style={{ color: T.textFaint, marginTop: 0.5 }}
                          >
                            <span
                              style={{
                                color: PURPLE,
                                fontWeight: 800,
                              }}
                            >
                              {p.nuc}
                            </span>{" "}
                            · <span>{p.jabatan}</span> ·{" "}
                            <span style={{ color: T.textSub }}>{p.project}</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0 flex items-center gap-2">
                        <div>
                          <p
                            style={{
                              color:
                                personScore >= 95
                                  ? GREEN
                                  : personScore >= 85
                                    ? ORANGE
                                    : RED,
                              fontSize: 10.5,
                              fontWeight: 900,
                              fontFamily: FPOP,
                              lineHeight: 1,
                            }}
                          >
                            {personScore}%
                          </p>
                          <span
                            className="px-1 py-0.2 rounded text-[6.5px] font-black uppercase mt-0.5 inline-block"
                            style={{
                              background:
                                p.absenStatus === "hadir"
                                  ? `${GREEN}18`
                                  : p.absenStatus === "terlambat"
                                    ? `${ORANGE}18`
                                    : `${RED}18`,
                              color:
                                p.absenStatus === "hadir"
                                  ? GREEN
                                  : p.absenStatus === "terlambat"
                                    ? ORANGE
                                    : RED,
                            }}
                          >
                            {p.absenStatus === "hadir"
                              ? "PRESENT"
                              : p.absenStatus === "terlambat"
                                ? "LATE"
                                : "ABSENT"}
                          </span>
                        </div>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 13, color: T.textFaint }}
                        />
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="py-8 text-center text-xs text-gray-400">
                  No manpower matches your search criteria
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function PeopleInsightDashboard({
  onClose,
  onViewAll,
  onReporting,
  onBranchRkb,
  onBodReport,
  T,
}: {
  onClose: () => void
  onViewAll: (mode: PeopleRankingMode) => void
  onReporting: (branch?: string) => void
  onBranchRkb?: (branchName: string) => void
  onBodReport?: () => void
  T: any
}) {
  const bodPreview = useMemo(
    () => computeBodAttendanceReport(BOD_MONTH_START_ISO, BOD_TODAY_ISO),
    [],
  )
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
  const [selectedRegionalSummary, setSelectedRegionalSummary] =
    useState<RegionalAttendanceSummary | null>(null)
  const [regionalFilter, setRegionalFilter] = useState<
    "ALL" | "BEST" | "WORST"
  >("ALL")

  const regionalAttendanceSummaries = useMemo<RegionalAttendanceSummary[]>(() => {
    const branchMap: Record<
      string,
      {
        projectsMap: Record<string, RankedPerson[]>
        allPeople: RankedPerson[]
      }
    > = {}

    BRANCHES.forEach((b) => {
      branchMap[b] = { projectsMap: {}, allPeople: [] }
    })

    ACTIVE_PEOPLE.forEach((item) => {
      const rawBranch = item.person.cabang
      const b = branchMap[rawBranch]
        ? rawBranch
        : rawBranch === "Cabang RRA"
          ? "RRA"
          : "Jakarta"
      if (!branchMap[b]) {
        branchMap[b] = { projectsMap: {}, allPeople: [] }
      }
      branchMap[b].allPeople.push(item)
      const projName = item.person.project || "General Onsite"
      if (!branchMap[b].projectsMap[projName]) {
        branchMap[b].projectsMap[projName] = []
      }
      branchMap[b].projectsMap[projName].push(item)
    })

    const list: RegionalAttendanceSummary[] = Object.entries(branchMap).map(
      ([branchKey, data]) => {
        const displayName = branchKey === "RRA" ? "Cabang RRA" : branchKey
        const color =
          CABANG_COLOR[displayName] ?? CABANG_COLOR[branchKey] ?? ORANGE
        const allPeople = data.allPeople
        const totalManpower = allPeople.length

        let hadirCount = 0
        let terlambatCount = 0
        let belumCount = 0

        allPeople.forEach((p) => {
          if (p.person.absenStatus === "hadir") hadirCount++
          else if (p.person.absenStatus === "terlambat") terlambatCount++
          else belumCount++
        })

        // Perhitungan Bulan Ini (This Month): Manpower ➔ Project ➔ Regional
        const avgAttendance =
          totalManpower > 0
            ? Math.round(
                (allPeople.reduce((sum, p) => sum + p.attendance, 0) /
                  totalManpower) *
                  10,
              ) / 10
            : 0
        const hadirPct =
          totalManpower > 0
            ? Math.round((hadirCount / totalManpower) * 100)
            : 0
        const terlambatPct =
          totalManpower > 0
            ? Math.round((terlambatCount / totalManpower) * 100)
            : 0
        const belumPct =
          totalManpower > 0
            ? Math.max(0, 100 - hadirPct - terlambatPct)
            : 0

        const projects: ProjectAttendanceStat[] = Object.entries(
          data.projectsMap,
        )
          .map(([projectName, projPeople]) => {
            const pTotal = projPeople.length
            let pHadir = 0
            let pLate = 0
            let pBelum = 0
            projPeople.forEach((p) => {
              if (p.person.absenStatus === "hadir") pHadir++
              else if (p.person.absenStatus === "terlambat") pLate++
              else pBelum++
            })
            // Perhitungan Bulan Ini untuk Proyek: rata-rata kehadiran personil bulan ini
            const pAvg =
              pTotal > 0
                ? Math.round(
                    (projPeople.reduce((sum, p) => sum + p.attendance, 0) /
                      pTotal) *
                      10,
                  ) / 10
                : 0
            const pHadirPct =
              pTotal > 0 ? Math.round((pHadir / pTotal) * 100) : 0
            const pLatePct =
              pTotal > 0 ? Math.round((pLate / pTotal) * 100) : 0
            const pBelumPct =
              pTotal > 0 ? Math.max(0, 100 - pHadirPct - pLatePct) : 0

            const omName = getProjectOperationManager(projectName, displayName)

            return {
              projectName,
              cabang: displayName,
              omName,
              totalManpower: pTotal,
              hadirCount: pHadir,
              terlambatCount: pLate,
              belumCount: pBelum,
              avgAttendance: pAvg,
              hadirPct: pHadirPct,
              terlambatPct: pLatePct,
              belumPct: pBelumPct,
              manpowerList: projPeople.sort(
                (a, b) => {
                  const order: Record<string, number> = { belum: 0, terlambat: 1, hadir: 2 }
                  const sA = order[a.person.absenStatus || "belum"] ?? 0
                  const sB = order[b.person.absenStatus || "belum"] ?? 0
                  return sA - sB
                },
              ),
            }
          })
          .sort((a, b) => a.avgAttendance - b.avgAttendance)

        const worstProject = projects[0] || {
          projectName: "No Project",
          cabang: displayName,
          omName: "-",
          totalManpower: 0,
          hadirCount: 0,
          terlambatCount: 0,
          belumCount: 0,
          avgAttendance: 0,
          hadirPct: 0,
          terlambatPct: 0,
          belumPct: 0,
          manpowerList: [],
        }

        const bestProject = projects[projects.length - 1] || worstProject

        return {
          cabang: branchKey,
          displayName,
          color,
          totalManpower,
          totalProjects: projects.length,
          hadirCount,
          terlambatCount,
          belumCount,
          avgAttendance,
          hadirPct,
          terlambatPct,
          belumPct,
          bestProject,
          worstProject,
          projects,
          manpowerList: allPeople.sort(
            (a, b) => a.attendance - b.attendance,
          ),
        }
      },
    )

    return list.sort((a, b) => b.avgAttendance - a.avgAttendance)
  }, [])

  const bestRegional = regionalAttendanceSummaries[0]
  const worstRegional =
    regionalAttendanceSummaries[regionalAttendanceSummaries.length - 1]

  const displayedRegionals = useMemo(() => {
    if (regionalFilter === "BEST") {
      return [...regionalAttendanceSummaries].sort(
        (a, b) => b.avgAttendance - a.avgAttendance,
      )
    }
    if (regionalFilter === "WORST") {
      return [...regionalAttendanceSummaries].sort(
        (a, b) => a.avgAttendance - b.avgAttendance,
      )
    }
    return regionalAttendanceSummaries
  }, [regionalAttendanceSummaries, regionalFilter])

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

  if (selectedRegionalSummary) {
    const regRank =
      regionalAttendanceSummaries.findIndex(
        (r) => r.cabang === selectedRegionalSummary.cabang,
      ) + 1
    return (
      <RegionalAttendanceDetailView
        regional={selectedRegionalSummary}
        rank={regRank}
        totalRegionals={regionalAttendanceSummaries.length}
        onBack={() => setSelectedRegionalSummary(null)}
        onSelectPerson={(person) => setSelectedPerson(person)}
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
        {/* BOD Branch & PIC Attendance Report - Top Executive Entry */}
        <div className="px-4 pt-3.5">
          <button
            onClick={() => onBodReport?.()}
            className="w-full text-left rounded-2xl p-3 active:scale-[0.99] transition-all"
            style={{
              background: `linear-gradient(135deg, ${RED}14 0%, ${ORANGE}10 55%, ${T.card} 100%)`,
              border: `1.5px solid ${RED}35`,
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase tracking-wide flex-shrink-0"
                  style={{ background: RED, color: "white" }}
                >
                  BOD REPORT
                </span>
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 13,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Branch & PIC Attendance
                </p>
              </div>
              <span
                className="flex items-center gap-0.5 px-2 py-1 rounded-full flex-shrink-0"
                style={{ background: `${ORANGE}18`, color: ORANGE, fontSize: 8.5, fontWeight: 900 }}
              >
                Open 1-Page
                <ChevronRightRoundedIcon sx={{ fontSize: 12 }} />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div
                className="px-2.5 py-2 rounded-xl"
                style={{ background: `${T.card}CC`, border: `1px solid ${RED}25` }}
              >
                <p style={{ color: RED, fontSize: 7.5, fontWeight: 900, letterSpacing: 0.3 }}>
                  WORST BRANCH #1
                </p>
                <p
                  className="truncate"
                  style={{ color: T.text, fontSize: 11, fontWeight: 900, fontFamily: FPOP }}
                >
                  {bodPreview.worstBranch.cabang}
                </p>
                <p style={{ color: RED, fontSize: 13, fontWeight: 900, fontFamily: FPOP }}>
                  {bodPreview.worstBranch.attendancePct}%{" "}
                  <span style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
                    ({bodPreview.worstBranch.absent.toLocaleString()} abs)
                  </span>
                </p>
              </div>

              <div
                className="px-2.5 py-2 rounded-xl flex items-center gap-2"
                style={{ background: `${T.card}CC`, border: `1px solid ${ORANGE}25` }}
              >
                <img
                  src={photoFromName(bodPreview.worstPic.name)}
                  alt={bodPreview.worstPic.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  style={{ border: `1.5px solid ${RED}` }}
                />
                <div className="min-w-0 flex-1">
                  <p style={{ color: ORANGE, fontSize: 7.5, fontWeight: 900, letterSpacing: 0.3 }}>
                    WORST PIC #1
                  </p>
                  <p
                    className="truncate"
                    style={{ color: T.text, fontSize: 9.5, fontWeight: 900, fontFamily: FPOP }}
                  >
                    {bodPreview.worstPic.name}
                  </p>
                  <p style={{ color: RED, fontSize: 11.5, fontWeight: 900, fontFamily: FPOP }}>
                    {bodPreview.worstPic.attendancePct}%
                  </p>
                </div>
              </div>
            </div>

            <p style={{ color: T.textFaint, fontSize: 8.5, marginTop: 6 }}>
              Worst → Best ranking · Today, This Month, Single Date & Custom Range
            </p>
          </button>
        </div>

        {/* Visit Reporting - Top Section */}
        <div className="px-4 pt-4">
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
                const color = CABANG_COLOR[branchName] ?? ORANGE
                const managerName =
                  branchName === "Jakarta"
                    ? "Jackson Napitulu"
                    : branchName === "Jawa Tengah"
                      ? "Ari Kurnianto"
                      : branchName === "Jawa Timur"
                        ? "Jackson Naputulu"
                        : branchName === "Cabang RRA"
                          ? "Jackson Naputulu"
                          : branchName === "Sumatera"
                            ? "Jackson Naputulu"
                            : index === 0
                              ? "Jackson Napitulu"
                              : index === 1
                                ? "Ari Kurnianto"
                                : "Jackson Naputulu"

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
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span
                        className="px-2 py-0.5 rounded-full"
                        style={{
                          background: `${color}15`,
                          color,
                          fontSize: 8,
                          fontWeight: 850,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {managerName}
                      </span>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 12, color: T.textFaint }}
                      />
                    </div>
                  </button>
                )
              })}
          </div>
        </div>

        {/* ── Periodic RKB Branch Analysis ── */}
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <AssessmentRoundedIcon sx={{ fontSize: 17, color: ORANGE }} />
              <p
                style={{
                  color: T.text,
                  fontSize: 14,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                Periodic RKB Branch Analysis
              </p>
            </div>
            <span
              className="px-2 py-0.5 rounded-full"
              style={{
                background: `${ORANGE}15`,
                color: ORANGE,
                fontSize: 8,
                fontWeight: 900,
              }}
            >
              Periode : Bulan Ini (Juli 2026)
            </span>
          </div>
          <p style={{ color: T.textFaint, fontSize: 9, marginBottom: 12 }}>
            Executive summary of Monthly RKB ownership & realization rates by branch
          </p>

          {/* Top 3 Executive Highlight Cards */}
          <div className="flex flex-col gap-2 mb-3">
            {/* Highlight 1: Top Branch by Periodic RKB Ownership */}
            <div
              className="p-3 rounded-2xl cursor-pointer active:opacity-80 transition-all"
              onClick={() => onBranchRkb && onBranchRkb("JAKARTA")}
              style={{
                background: `linear-gradient(135deg, ${ORANGE}14, ${T.card})`,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black text-white"
                    style={{ background: ORANGE }}
                  >
                    1
                  </span>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 8,
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                    }}
                  >
                    Top Branch by Periodic RKB Ownership
                  </p>
                </div>
                <span style={{ color: ORANGE, fontSize: 9.5, fontWeight: 900 }}>
                  52.83%
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <p
                  style={{
                    color: T.text,
                    fontSize: 13.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  JAKARTA{" "}
                  <span style={{ color: ORANGE, fontSize: 11 }}>
                    (215 of 407 Projects)
                  </span>
                </p>
                <ChevronRightRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
              </div>
              <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
                Rank 2: West Java (47 Projects) | Rank 3: East Java & Sumatra (45 Projects)
              </p>
            </div>

            {/* Highlight 2 & 3 in 2 Columns */}
            <div className="grid grid-cols-2 gap-2">
              {/* Highlight 2: Highest RKB Volume */}
              <div
                className="p-2.5 rounded-2xl cursor-pointer active:opacity-80 transition-all"
                onClick={() => onBranchRkb && onBranchRkb("JAKARTA")}
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-1 mb-1">
                  <span
                    className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-black text-white"
                    style={{ background: BLUE }}
                  >
                    2
                  </span>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 7.5,
                      fontWeight: 900,
                      textTransform: "uppercase",
                    }}
                  >
                    Top RKB Volume
                  </p>
                </div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 11,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  JAKARTA
                </p>
                <p
                  style={{
                    color: BLUE,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  509,140{" "}
                  <span style={{ fontSize: 8, fontWeight: 700, color: T.textFaint }}>
                    RKB
                  </span>
                </p>
                <p style={{ color: T.textFaint, fontSize: 7, marginTop: 1 }}>
                  Rank 2: East Java (70,494 RKB)
                </p>
              </div>

              {/* Highlight 3: Highest Realization */}
              <div
                className="p-2.5 rounded-2xl cursor-pointer active:opacity-80 transition-all"
                onClick={() => onBranchRkb && onBranchRkb("JAKARTA")}
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center gap-1 mb-1">
                  <span
                    className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-black text-white"
                    style={{ background: GREEN }}
                  >
                    3
                  </span>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 7.5,
                      fontWeight: 900,
                      textTransform: "uppercase",
                    }}
                  >
                    Top Realization
                  </p>
                </div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 11,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  JAKARTA
                </p>
                <p
                  style={{
                    color: GREEN,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  449,124{" "}
                  <span style={{ fontSize: 8, fontWeight: 700, color: GREEN }}>
                    (88.21%)
                  </span>
                </p>
                <p style={{ color: T.textFaint, fontSize: 7, marginTop: 1 }}>
                  Highest %: Bali (91.40%)
                </p>
              </div>
            </div>
          </div>

          {/* National Grand Total Pill */}
          <div
            className="p-3 rounded-2xl mb-3 flex items-center justify-between"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <div>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 7.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                National Consolidated Total
              </p>
              <p
                style={{
                  color: T.text,
                  fontSize: 12,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginTop: 1,
                }}
              >
                1,053 Projects ·{" "}
                <span style={{ color: GREEN }}>395 With RKB (37.5%)</span>
              </p>
            </div>
            <div className="text-right">
              <span
                className="px-2 py-0.5 rounded-full"
                style={{
                  background: `${GREEN}18`,
                  color: GREEN,
                  fontSize: 8.5,
                  fontWeight: 900,
                }}
              >
                85.58% Realized
              </span>
              <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
                581,015 / 678,930 Volume
              </p>
            </div>
          </div>

          {/* Table of Branch RKB Ownership & Realization */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <div
              className="px-3.5 py-2 flex items-center justify-between"
              style={{
                borderBottom: `1px solid ${T.divider}`,
                background: `${T.inputBg}80`,
              }}
            >
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 900,
                  textTransform: "uppercase",
                }}
              >
                Branch & RKB Ownership
              </span>
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 8,
                  fontWeight: 900,
                  textTransform: "uppercase",
                }}
              >
                Realization / Volume
              </span>
            </div>

            {BRANCH_RKB_SUMMARY.map((item, index) => {
              const isTop3 = index < 3
              return (
                <button
                  key={item.cabang}
                  onClick={() => onBranchRkb && onBranchRkb(item.cabang)}
                  className="w-full flex items-center gap-3 px-3.5 py-3 text-left active:opacity-70 transition-all hover:bg-black/5"
                  style={{
                    borderBottom:
                      index < BRANCH_RKB_SUMMARY.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    style={{
                      color: isTop3 ? ORANGE : T.textFaint,
                      fontWeight: 900,
                      fontSize: 10,
                      width: 16,
                      textAlign: "center",
                    }}
                  >
                    {item.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p
                        style={{
                          color: T.text,
                          fontSize: 11.5,
                          fontWeight: 900,
                        }}
                      >
                        {item.cabang}
                      </p>
                      {item.projectMemilikiRkb > 0 && (
                        <span
                          className="px-1.5 py-0.2 rounded text-[7px] font-black"
                          style={{
                            background: `${item.color}15`,
                            color: item.color,
                          }}
                        >
                          {item.pctProjectMemilikiRkb}% With RKB
                        </span>
                      )}
                    </div>
                    <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                      {item.projectMemilikiRkb} of {item.totalProject} Projects with RKB ({item.totalProject - item.projectMemilikiRkb} without)
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center justify-end gap-1">
                      <span
                        style={{
                          color:
                            item.pctRealisasiVolume >= 85
                              ? GREEN
                              : item.pctRealisasiVolume > 0
                                ? ORANGE
                                : T.textFaint,
                          fontWeight: 900,
                          fontSize: 12,
                          fontFamily: FPOP,
                        }}
                      >
                        {item.pctRealisasiVolume > 0
                          ? `${item.pctRealisasiVolume}%`
                          : "0%"}
                      </span>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 13, color: T.textFaint }}
                      />
                    </div>
                    <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                      {item.totalRealisasiRkb.toLocaleString()} RKB
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Quick CTA to View Detail */}
          <div className="mt-2.5 text-center">
            <button
              onClick={() => onBranchRkb && onBranchRkb("ALL")}
              className="text-xs font-bold text-orange-600 active:underline py-1"
            >
              View All Projects & Operation PIC Details →
            </button>
          </div>
        </div>

        {/* ── National People Pulse (Dipindah ke paling bawah) ── */}
        <div className="px-4 pt-5">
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

        {/* ── Best Attendance ── */}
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

        {/* ── Needs Attention ── */}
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

        {/* ── Regional Attendance Ranking (Evaluasi: Manpower ➔ Project ➔ Regional) ── */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AssessmentRoundedIcon sx={{ fontSize: 19, color: ORANGE }} />
              <div>
                <div className="flex items-center gap-1.5">
                  <p
                    style={{
                      color: T.text,
                      fontSize: 14,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    Regional Attendance Ranking
                  </p>
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase tracking-wider"
                    style={{ background: `${ORANGE}15`, color: ORANGE }}
                  >
                    This Month
                  </span>
                </div>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                  Evaluation: Manpower ➔ Project ➔ Regional (This Month)
                </p>
              </div>
            </div>

            {/* Filter Pills */}
            <div
              className="flex items-center gap-1 p-0.5 rounded-full"
              style={{ background: T.inputBg }}
            >
              {(["ALL", "BEST", "WORST"] as const).map((tab) => {
                const active = regionalFilter === tab
                const label =
                  tab === "ALL"
                    ? "All"
                    : tab === "BEST"
                      ? "Best"
                      : "Lowest"
                return (
                  <button
                    key={tab}
                    onClick={() => setRegionalFilter(tab)}
                    className="px-2 py-0.5 rounded-full text-[8.5px] font-extrabold transition-all"
                    style={{
                      background: active
                        ? tab === "WORST"
                          ? RED
                          : tab === "BEST"
                            ? GREEN
                            : ORANGE
                        : "transparent",
                      color: active ? "white" : T.textFaint,
                    }}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 2 Highlight Cards: Regional Best & Regional Lowest */}
          <div className="grid grid-cols-2 gap-2 mb-2.5">
            {/* Regional Best */}
            {bestRegional && (
              <button
                onClick={() => setSelectedRegionalSummary(bestRegional)}
                className="p-2.5 rounded-2xl text-left transition-all active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${GREEN}12 0%, ${GREEN}05 100%)`,
                  border: `1.5px solid ${GREEN}30`,
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase tracking-wider flex items-center gap-0.5"
                    style={{ background: `${GREEN}22`, color: GREEN }}
                  >
                    🏆 Best #1
                  </span>
                  <span style={{ fontSize: 9.5, color: GREEN, fontWeight: 900 }}>
                    {bestRegional.avgAttendance}%
                  </span>
                </div>
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 12,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {bestRegional.displayName}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                  {bestRegional.totalProjects} Projects · {bestRegional.totalManpower} MP
                </p>
                <div
                  className="mt-1.5 pt-1.5 border-t flex items-center justify-between text-[7.5px]"
                  style={{ borderColor: `${GREEN}25` }}
                >
                  <span style={{ color: GREEN, fontWeight: 750 }}>
                    Present: {bestRegional.hadirPct}%
                  </span>
                  <span style={{ color: T.textFaint }}>Details ➔</span>
                </div>
              </button>
            )}

            {/* Regional Lowest */}
            {worstRegional && (
              <button
                onClick={() => setSelectedRegionalSummary(worstRegional)}
                className="p-2.5 rounded-2xl text-left transition-all active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${RED}12 0%, ${RED}05 100%)`,
                  border: `1.5px solid ${RED}30`,
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase tracking-wider flex items-center gap-0.5"
                    style={{ background: `${RED}22`, color: RED }}
                  >
                    ⚠️ Lowest #{regionalAttendanceSummaries.length}
                  </span>
                  <span style={{ fontSize: 9.5, color: RED, fontWeight: 900 }}>
                    {worstRegional.avgAttendance}%
                  </span>
                </div>
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 12,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {worstRegional.displayName}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                  {worstRegional.totalProjects} Projects · {worstRegional.totalManpower} MP
                </p>
                <div
                  className="mt-1.5 pt-1.5 border-t flex items-center justify-between text-[7.5px]"
                  style={{ borderColor: `${RED}25` }}
                >
                  <span style={{ color: RED, fontWeight: 750 }}>
                    Needs Attention
                  </span>
                  <span style={{ color: T.textFaint }}>Details ➔</span>
                </div>
              </button>
            )}
          </div>

          {/* Regional Ranked List - Lebih tipis spasi antar list */}
          <div
            className="rounded-2xl overflow-hidden divide-y"
            style={{
              background: T.card,
              border: `1px solid ${T.cardBorder}`,
              borderColor: T.divider,
            }}
          >
            {displayedRegionals.map((reg) => {
              const actualRank =
                regionalAttendanceSummaries.findIndex(
                  (r) => r.cabang === reg.cabang,
                ) + 1
              const isBest = actualRank === 1
              const isWorst =
                actualRank === regionalAttendanceSummaries.length
              const rankColor = isBest
                ? GREEN
                : isWorst
                  ? RED
                  : actualRank <= 3
                    ? ORANGE
                    : T.textSub

              return (
                <button
                  key={reg.cabang}
                  onClick={() => setSelectedRegionalSummary(reg)}
                  className="w-full px-3.5 py-2.2 text-left transition-all active:bg-black/5 dark:active:bg-white/5 block"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Rank badge */}
                      <div
                        className="w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs flex-shrink-0"
                        style={{
                          background: `${rankColor}15`,
                          color: rankColor,
                          border: `1px solid ${rankColor}30`,
                        }}
                      >
                        #{actualRank}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 12,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {reg.displayName}
                          </p>
                          {isBest && (
                            <span
                              className="px-1.5 py-0.2 rounded text-[7px] font-black uppercase"
                              style={{ background: `${GREEN}18`, color: GREEN }}
                            >
                              Best
                            </span>
                          )}
                          {isWorst && (
                            <span
                              className="px-1.5 py-0.2 rounded text-[7px] font-black uppercase"
                              style={{ background: `${RED}18`, color: RED }}
                            >
                              Lowest
                            </span>
                          )}
                        </div>
                        <p
                          style={{
                            color: T.textFaint,
                            fontSize: 7.5,
                            marginTop: 0.5,
                          }}
                        >
                          {reg.totalProjects} Projects · {reg.totalManpower} Manpower
                        </p>
                      </div>
                    </div>

                    {/* Attendance Score */}
                    <div className="text-right flex-shrink-0">
                      <p
                        style={{
                          color:
                            reg.avgAttendance >= 90
                              ? GREEN
                              : reg.avgAttendance >= 85
                                ? ORANGE
                                : RED,
                          fontSize: 13.5,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {reg.avgAttendance}%
                      </p>
                      <p
                        style={{
                          color: T.textFaint,
                          fontSize: 7,
                          marginTop: 1.5,
                        }}
                      >
                        Avg Attendance
                      </p>
                    </div>
                  </div>

                  {/* Multi-segmented Attendance Bar */}
                  <div className="w-full h-1 rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-800 mt-1.5">
                    <div
                      style={{ width: `${reg.hadirPct}%`, background: GREEN }}
                      title={`Present ${reg.hadirPct}%`}
                    />
                    <div
                      style={{
                        width: `${reg.terlambatPct}%`,
                        background: ORANGE,
                      }}
                      title={`Late ${reg.terlambatPct}%`}
                    />
                    <div
                      style={{ width: `${reg.belumPct}%`, background: RED }}
                      title={`Absent ${reg.belumPct}%`}
                    />
                  </div>

                  {/* Presence stats summary pills */}
                  <div className="flex items-center justify-between text-[7px] mt-1">
                    <div className="flex items-center gap-1.5">
                      <span style={{ color: GREEN, fontWeight: 750 }}>
                        ● Present: {reg.hadirCount} ({reg.hadirPct}%)
                      </span>
                      <span style={{ color: ORANGE, fontWeight: 750 }}>
                        ● Late: {reg.terlambatCount} ({reg.terlambatPct}%)
                      </span>
                      <span style={{ color: RED, fontWeight: 750 }}>
                        ● Absent: {reg.belumCount} ({reg.belumPct}%)
                      </span>
                    </div>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 12, color: T.textFaint }}
                    />
                  </div>

                  {/* Root Cause / Project Insight Preview */}
                  {reg.worstProject && (
                    <div
                      className="mt-1.5 pt-1.5 border-t flex items-center justify-between gap-2"
                      style={{ borderColor: T.divider }}
                    >
                      <div className="min-w-0 flex items-center gap-1.5">
                        <span
                          className="px-1.5 py-0.2 rounded text-[6.5px] font-black uppercase flex-shrink-0"
                          style={{ background: `${RED}12`, color: RED }}
                        >
                          Lowest Project
                        </span>
                        <span
                          className="truncate text-[7.5px] font-bold"
                          style={{ color: T.textSub }}
                        >
                          {reg.worstProject.projectName}
                        </span>
                      </div>
                      <span
                        className="text-[8px] font-black flex-shrink-0"
                        style={{ color: RED }}
                      >
                        {reg.worstProject.avgAttendance}%
                      </span>
                    </div>
                  )}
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
    useState<
      | "dashboard"
      | "branch"
      | "project"
      | "section"
      | "periodic"
      | "achievement"
      | "employees"
      | "empProfile"
      | "peopleRanking"
      | "visitReporting"
      | "branchRkbDetail"
      | "bodReport"
    >("dashboard")
  const [selRkbBranch, setSelRkbBranch] = useState("JAKARTA")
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
  if (view === "branchRkbDetail")
    return (
      <BranchRKBPeriodicDetailScreen
        initialBranch={selRkbBranch}
        onBack={goBack}
        T={T}
      />
    )
  if (view === "bodReport")
    return <BodBranchAttendanceScreen onBack={goBack} T={T} />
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
        onBranchRkb={(branchName = "JAKARTA") => {
          setSelRkbBranch(branchName)
          setView("branchRkbDetail")
        }}
        onBodReport={() => setView("bodReport")}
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
