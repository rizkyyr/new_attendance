import { useState, useEffect, useId, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import {
  AppTheme,
  DARK_THEME,
  LIGHT_THEME,
  ORANGE,
  ORANGE2,
  GREEN,
  BLUE,
  RED,
  PURPLE,
  TEAL,
  PINK,
  ThemeCtx,
  useTheme,
  Tab,
  fmt2,
  FPOP,
  FJAK,
} from "./theme"
import { BatikBand, ArcGauge } from "./shared"
import KalenderScreen from "./KalenderScreen"
import LaporanScreen, { CFtalkChartCard, CFtalkScreen } from "./LaporanScreen"
import {
  MgmtScheduleCard,
  MgmtSchedulePage,
  MGMT_TEAM,
  MGMT_LEVEL_COLOR,
  MGMT_LEVEL_SHORT,
  MGMT_LEVEL_TARGET,
  type MgmtMember,
  type MgmtLevel,
} from "./MgmtScreen"
import PeoplePulseScreen from "./PeoplePulseScreen"
import ProfilScreen from "./ProfilScreen"

// MUI icons
import HomeRoundedIcon from "@/icons/HomeRounded"
import CalendarMonthRoundedIcon from "@/icons/CalendarMonthRounded"
import BarChartRoundedIcon from "@/icons/BarChartRounded"
import AccountCircleRoundedIcon from "@/icons/AccountCircleRounded"
import NotificationsRoundedIcon from "@/icons/NotificationsRounded"
import SendRoundedIcon from "@/icons/SendRounded"
import DoneAllRoundedIcon from "@/icons/DoneAllRounded"
import HourglassEmptyRoundedIcon from "@/icons/HourglassEmptyRounded"
import AddPhotoAlternateRoundedIcon from "@/icons/AddPhotoAlternateRounded"
import LoginRoundedIcon from "@/icons/LoginRounded"
import LogoutRoundedIcon from "@/icons/LogoutRounded"
import CheckCircleRoundedIcon from "@/icons/CheckCircleRounded"
import QrCodeScannerRoundedIcon from "@/icons/QrCodeScannerRounded"
import WorkRoundedIcon from "@/icons/WorkRounded"
import Groups2RoundedIcon from "@/icons/Groups2Rounded"
import ForumRoundedIcon from "@/icons/ForumRounded"
import LocationCityRoundedIcon from "@/icons/LocationCityRounded"
import SchoolRoundedIcon from "@/icons/SchoolRounded"
import AccessTimeRoundedIcon from "@/icons/AccessTimeRounded"
import ElectricBoltRoundedIcon from "@/icons/ElectricBoltRounded"
import TrendingUpRoundedIcon from "@/icons/TrendingUpRounded"
import EmojiEventsRoundedIcon from "@/icons/EmojiEventsRounded"
import FingerprintRoundedIcon from "@/icons/FingerprintRounded"
import AssignmentTurnedInRoundedIcon from "@/icons/AssignmentTurnedInRounded"
import FactCheckRoundedIcon from "@/icons/FactCheckRounded"
import Inventory2RoundedIcon from "@/icons/Inventory2Rounded"
import ChevronRightRoundedIcon from "@/icons/ChevronRightRounded"
import ChevronLeftRoundedIcon from "@/icons/ChevronLeftRounded"
import WbSunnyRoundedIcon from "@/icons/WbSunnyRounded"
import LocalFireDepartmentRoundedIcon from "@/icons/LocalFireDepartmentRounded"
import AddRoundedIcon from "@/icons/AddRounded"
import CloseRoundedIcon from "@/icons/CloseRounded"
import EditCalendarRoundedIcon from "@/icons/EditCalendarRounded"
import SearchRoundedIcon from "@/icons/SearchRounded"
import PeopleAltRoundedIcon from "@/icons/PeopleAltRounded"
import PersonAddRoundedIcon from "@/icons/PersonAddRounded"
import PersonOffRoundedIcon from "@/icons/PersonOffRounded"
import DonutLargeRoundedIcon from "@/icons/DonutLargeRounded"
import CameraAltRoundedIcon from "@/icons/CameraAltRounded"
import GpsFixedRoundedIcon from "@/icons/GpsFixedRounded"
import NavigationRoundedIcon from "@/icons/NavigationRounded"
import ScheduleRoundedIcon from "@/icons/ScheduleRounded"
import LocationOnRoundedIcon from "@/icons/LocationOnRounded"
import CheckRoundedIcon from "@/icons/CheckRounded"
import GroupAddRoundedIcon from "@/icons/GroupAddRounded"
import AppsRoundedIcon from "@/icons/AppsRounded"
import QrCode2RoundedIcon from "@/icons/QrCode2Rounded"
import MonitorHeartRoundedIcon from "@/icons/MonitorHeartRounded"
import EditRoundedIcon from "@/icons/EditRounded"

// AppTheme, ThemeCtx, useTheme, colors, fmt2, FPOP, FJAK imported from ./theme
// BatikBand, ArcGauge imported from ./shared
// KalenderScreen imported from ./KalenderScreen
// LaporanScreen imported from ./LaporanScreen
// AppTheme is a type import — used via the imports above
import {
  HC_DATA,
  CIPUTRA_WORLD_PENGAWAS,
  _PROJ_HC,
  HC_CABANG,
  CABANG_COLORS,
  ABSENSI_NASIONAL,
  SHIFT_LABELS,
  SHIFT_COLORS,
  SHIFT_ICONS_TXT,
  gen1YearStats,
  type MPData,
  MPAvatar,
  JabTag,
  JAB_CFG,
  photoFromNuc,
} from "./appData"
import { WorkScopeCard, WorkScopeScreen } from "./WorkScopeScreens"
import ProyekListScreen from "./ProjectListScreen"
import AbsensiHistoriScreen from "./AbsensiHistoriScreen"
import PeriodicRekapScreen from "./PeriodicScreens"
import ApprovalScreen from "./ApprovalScreen"
import NotificationScreen from "./NotificationScreen"
import CarefastStarsScreen from "./CarefastStarsScreen"
import AnnouncementsScreen from "./AnnouncementsScreen"
import CampaignRoundedIcon from "@/icons/CampaignRounded"
import MyAttendanceScreen from "./MyAttendanceScreen"
import ManagementInsightScreen, { getProjectPic } from "./ManagementInsightScreen" // reload
import EventAvailableRoundedIcon from "@/icons/EventAvailableRounded"
import AssessmentRoundedIcon from "@/icons/AssessmentRounded"
import WcRoundedIcon from "@/icons/WcRounded"
import ToiletScreen from "./ToiletScreen"
import WhatsAppIcon from "@/icons/WhatsApp"
import ManageAccountsRoundedIcon from "@/icons/ManageAccountsRounded"

function StatRow({
  label,
  value,
  color,
}: {
  label: string
  value: string
  color: string
}) {
  const { T } = useTheme()
  return (
    <div className="text-center">
      <p
        style={{
          color,
          fontWeight: 900,
          fontSize: 15,
          fontFamily: FPOP,
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      <p
        style={{
          color: T.textFaint,
          fontSize: 9,
          fontWeight: 600,
          fontFamily: FJAK,
        }}
      >
        {label}
      </p>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

interface LostFoundItem {
  id: string
  project: string
  itemName: string
  category: string
  location: string
  finderName: string
  finderJabatan: string
  date: string
  time: string
  description?: string
  imageUrl?: string
  status: "pending" | "verified" | "claimed"
  verifiedBy?: string
  verifiedAt?: string
  claimedBy?: string
  claimedHandedOverBy?: string
  claimedAt?: string
  claimedPhotoUrl?: string
}

const DEFAULT_LOST_FOUND: LostFoundItem[] = [
  {
    id: "lf-01",
    project: "SEQUIS TOWER",
    itemName: "Dompet Kulit Coklat Braun Buffel",
    category: "Dompet",
    location: "Area Restroom Lantai 3",
    finderName: "Fitri Kusuma",
    finderJabatan: "Cleaner",
    date: "19 Nov 2026",
    time: "09:30 WIB",
    description: "Berisi KTP a.n. Hendra Wijaya dan kartu akses kantor",
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=300&q=80",
    status: "verified",
    verifiedBy: "Yuni Susanti (SPV)",
    verifiedAt: "19 Nov 2026, 10:05 WIB",
  },
  {
    id: "lf-02",
    project: "SEQUIS TOWER",
    itemName: "Kunci Mobil Honda HRV",
    category: "Kunci",
    location: "Lobby Drop-off Tower B",
    finderName: "Dina Sanjaya",
    finderJabatan: "Team Leader",
    date: "19 Nov 2026",
    time: "11:15 WIB",
    description: "Gantungan kunci kulit warna hitam berlogo Honda",
    imageUrl: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=300&q=80",
    status: "pending",
  },
  {
    id: "lf-03",
    project: "SEQUIS TOWER",
    itemName: "Tumbler Hydro Flask Biru Navy",
    category: "Aksesoris",
    location: "Pantry Lantai 8",
    finderName: "Susi Heryanto",
    finderJabatan: "Cleaner",
    date: "18 Nov 2026",
    time: "14:20 WIB",
    description: "Tertinggal di dekat microwave pantry lantai 8",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=300&q=80",
    status: "verified",
    verifiedBy: "Yuni Susanti (SPV)",
    verifiedAt: "18 Nov 2026, 15:00 WIB",
  },
  {
    id: "lf-04",
    project: "SEQUIS TOWER",
    itemName: "Kartu Flazz BCA & Emoney",
    category: "Dokumen",
    location: "Kantin Basement 1",
    finderName: "Dina Hartono",
    finderJabatan: "Cleaner",
    date: "17 Nov 2026",
    time: "13:00 WIB",
    description: "Telah diserahkan ke pemilik saat jam makan siang",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=300&q=80",
    status: "claimed",
    verifiedBy: "Yuni Susanti (SPV)",
    verifiedAt: "17 Nov 2026, 13:10 WIB",
    claimedBy: "Bpk. Rahmat (Tenant Lt 5)",
    claimedHandedOverBy: "Yuni Susanti (SPV)",
    claimedAt: "17 Nov 2026, 14:00 WIB",
    claimedPhotoUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "lf-05",
    project: "CIPUTRA WORLD JAKARTA ESTATE",
    itemName: "AirPods Pro Gen 2",
    category: "Elektronik",
    location: "Area Food Court Lt 3",
    finderName: "Nela Pratama",
    finderJabatan: "Cleaner",
    date: "19 Nov 2026",
    time: "13:45 WIB",
    description: "Case warna putih dengan casing silicone hitam",
    imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=300&q=80",
    status: "verified",
    verifiedBy: "FIRMANSAH (CS-Leader)",
    verifiedAt: "19 Nov 2026, 14:15 WIB",
  },
  {
    id: "lf-06",
    project: "CIPUTRA WORLD JAKARTA ESTATE",
    itemName: "Kacamata Baca Frame Titanium",
    category: "Aksesoris",
    location: "Toilet Pria Lantai Ground",
    finderName: "Lukman Prabowo",
    finderJabatan: "Senior Cleaner",
    date: "19 Nov 2026",
    time: "15:10 WIB",
    description: "Tertinggal di dekat wastafel",
    imageUrl: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=300&q=80",
    status: "pending",
  },
]

interface MgmtVisitRecord {
  date: string
  name: string
  role: string
  type: "Routine" | "Meeting" | "Inspection"
  typeCol: string
  in: string
  out: string
  note: string
}

const VISIT_MONTHS: { key: string; full: string; count: number; cur?: boolean }[] = [
  { key: "Jan", full: "January", count: 4 },
  { key: "Feb", full: "February", count: 4 },
  { key: "Mar", full: "March", count: 4 },
  { key: "Apr", full: "April", count: 4 },
  { key: "May", full: "May", count: 4 },
  { key: "Jun", full: "June", count: 4 },
  { key: "Jul", full: "July", count: 3 },
  { key: "Aug", full: "August", count: 3 },
  { key: "Sep", full: "September", count: 3 },
  { key: "Oct", full: "October", count: 3 },
  { key: "Nov", full: "November", count: 10, cur: true },
]

const MGMT_VISITS_BY_MONTH: Record<string, MgmtVisitRecord[]> = {
  Nov: [
    { date: "19/11/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:15", out: "14:00", note: "Routine floor cleanliness & manpower briefing check" },
    { date: "15/11/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:00", out: "15:30", note: "Monthly operational KPI review with client management" },
    { date: "10/11/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "07:30", out: "13:00", note: "General site inspection & safety compliance audit" },
    { date: "07/11/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:30", out: "14:30", note: "Weekly chemical & equipment inventory verification" },
    { date: "04/11/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:00", out: "15:00", note: "Restroom & food court hygiene quality inspection" },
    { date: "01/11/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "09:15", out: "16:00", note: "Early month shift scheduling & attendance alignment" },
    { date: "01/11/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "10:00", out: "13:30", note: "Coordination meeting for November periodic deep clean" },
    { date: "01/11/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "07:45", out: "12:15", note: "Morning briefing & uniform grooming check" },
    { date: "01/11/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "13:00", out: "17:00", note: "Lobby & VIP area service standard walkthrough" },
    { date: "01/11/2026", name: "ANGRI SASETIO", role: "OM", type: "Routine", typeCol: GREEN, in: "08:20", out: "14:10", note: "Supervisor handover & RKB progress monitoring" },
  ],
  Oct: [
    { date: "24/10/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:10", out: "14:20", note: "End-of-month RKB completion check" },
    { date: "16/10/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "08:00", out: "13:30", note: "Q4 facility readiness & safety inspection" },
    { date: "08/10/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:30", out: "15:00", note: "Client SLA evaluation meeting" },
  ],
  Sep: [
    { date: "22/09/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:15", out: "14:45", note: "Periodic marble crystallization quality check" },
    { date: "14/09/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:00", out: "14:00", note: "Manpower attendance & shift rotation check" },
    { date: "05/09/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "09:00", out: "15:30", note: "Equipment maintenance & machine log audit" },
  ],
  Aug: [
    { date: "26/08/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:00", out: "14:30", note: "Monthly operational performance review" },
    { date: "18/08/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:20", out: "14:15", note: "Routine area cleanliness & consumable stock check" },
    { date: "07/08/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "07:45", out: "13:15", note: "Executive site walkthrough & client courtesy call" },
  ],
  Jul: [
    { date: "25/07/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:15", out: "14:00", note: "Routine floor inspection & team briefing" },
    { date: "15/07/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:30", out: "15:00", note: "Basement & loading dock sanitation audit" },
    { date: "04/07/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "09:00", out: "15:30", note: "Mid-year manpower competency assessment" },
  ],
  Jun: [
    { date: "26/06/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "08:00", out: "13:30", note: "Mid-year general inspection & SLA review" },
    { date: "19/06/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:15", out: "15:00", note: "Quarterly client management alignment" },
    { date: "11/06/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:00", out: "14:00", note: "Routine cleanliness & chemical dilution check" },
    { date: "03/06/2026", name: "ANGRI SASETIO", role: "OM", type: "Routine", typeCol: GREEN, in: "08:30", out: "14:30", note: "RKB periodic execution verification" },
  ],
  May: [
    { date: "27/05/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:15", out: "14:15", note: "Routine area walkthrough & grooming check" },
    { date: "19/05/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "09:00", out: "15:00", note: "Safety gear & PPE compliance check" },
    { date: "12/05/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:30", out: "14:45", note: "Operational coordination & budget review" },
    { date: "04/05/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "07:30", out: "13:00", note: "High-traffic zone & lobby inspection" },
  ],
  Apr: [
    { date: "24/04/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:00", out: "14:30", note: "Restroom hygiene & odor control audit" },
    { date: "17/04/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:20", out: "14:10", note: "Routine shift monitoring & attendance check" },
    { date: "09/04/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:00", out: "15:00", note: "Monthly client feedback & action plan" },
    { date: "02/04/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "08:45", out: "15:15", note: "Periodic glass & facade cleaning supervision" },
  ],
  Mar: [
    { date: "25/03/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "08:00", out: "13:15", note: "Q1 closing operational inspection" },
    { date: "18/03/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:15", out: "14:00", note: "Routine floor check & manpower coaching" },
    { date: "10/03/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:30", out: "14:45", note: "Food court & pantry sanitation check" },
    { date: "03/03/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:00", out: "14:30", note: "Monthly review with building management" },
  ],
  Feb: [
    { date: "23/02/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:10", out: "14:00", note: "Routine site check & RKB tracking" },
    { date: "16/02/2026", name: "SUPRAYITNO", role: "FM", type: "Routine", typeCol: GREEN, in: "09:00", out: "15:30", note: "Machine maintenance & supply audit" },
    { date: "09/02/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:15", out: "15:00", note: "Service quality alignment meeting" },
    { date: "02/02/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "07:45", out: "13:00", note: "Site standard & safety compliance check" },
  ],
  Jan: [
    { date: "26/01/2026", name: "ANGRI SASETIO", role: "OM", type: "Inspection", typeCol: RED, in: "08:00", out: "14:30", note: "New year facility cleanliness audit" },
    { date: "19/01/2026", name: "ALPIAN", role: "FM", type: "Routine", typeCol: GREEN, in: "08:15", out: "14:15", note: "Routine morning briefing & area check" },
    { date: "12/01/2026", name: "BAMBANG BASUKI RAHMAT", role: "OM", type: "Meeting", typeCol: BLUE, in: "09:00", out: "15:00", note: "2026 annual operational kick-off meeting" },
    { date: "05/01/2026", name: "YONGKI WIDYARI", role: "GM", type: "Inspection", typeCol: RED, in: "08:00", out: "13:30", note: "First week 2026 executive site visit" },
  ],
}

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [tab, setTab] = useState<Tab>("beranda")
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState<string | null>(null)
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null)
  const [now, setNow] = useState(new Date())
  const [cftalkOpen, setCftalkOpen] = useState(false)
  const [cftalkInitType, setCftalkInitType] = useState<"cf" | "ct">("cf")
  const [cftalkInitDrill, setCftalkInitDrill] =
    useState<"none" | "feed" | "respon" | "customers">("none")
  const [cftalkInitFilter, setCftalkInitFilter] =
    useState<"semua" | "menunggu" | "proses" | "selesai" | "finish">("semua")
  const [cftalkInitReport, setCftalkInitReport] = useState<string | undefined>(
    undefined,
  )
  const [approvalInitLeave, setApprovalInitLeave] =
    useState<string | undefined>(undefined)
  const [absensiOpen, setAbsensiOpen] = useState(false)
  const [proyekOpen, setProyekOpen] = useState(false)
  const [hcOpen, setHcOpen] = useState(false)
  const [absensiDrillOpen, setAbsensiDrillOpen] = useState(false)
  const [checkinPageOpen, setCheckinPageOpen] = useState(false)
  const [checkinMode, setCheckinMode] = useState<"in" | "out">("in")
  const [mgmtPageOpen, setMgmtPageOpen] = useState(false)
  const [periodicOpen, setPeriodicOpen] = useState(false)
  const [workScopeOpen, setWorkScopeOpen] = useState(false)
  const [approvalOpen, setApprovalOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [starsOpen, setStarsOpen] = useState(false)
  const [announcOpen, setAnnounceOpen] = useState(false)
  const [myAttendOpen, setMyAttendOpen] = useState(false)
  const [mgmtInsightOpen, setMgmtInsightOpen] = useState(false)
  const [toiletOpen, setToiletOpen] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const T = isDark ? DARK_THEME : LIGHT_THEME
  const hh = fmt2(now.getHours())
  const mm = fmt2(now.getMinutes())
  const ss = fmt2(now.getSeconds())
  const ampm = now.getHours() >= 12 ? "PM" : "AM"

  // Always late: fix check-in to 08:28, schedule is 07:00 → 88m terlambat
  const onIn = () => {
    setCheckInTime("08:28")
    setCheckedIn(true)
  }
  const onOut = () => {
    setCheckOutTime(`${hh}:${mm}`)
    setCheckedIn(false)
  }

  function openCftalk(
    type: "cf" | "ct" = "cf",
    drillView: "none" | "feed" | "respon" | "customers" = "none",
    filter: "semua" | "menunggu" | "proses" | "selesai" | "finish" = "semua",
    reportId?: string,
  ) {
    setCftalkInitType(type)
    setCftalkInitDrill(drillView)
    setCftalkInitFilter(filter)
    if (reportId !== undefined) setCftalkInitReport(reportId)
    setCftalkOpen(true)
  }

  const navItems = [
    { id: "beranda" as Tab, label: "Beranda", Icon: HomeRoundedIcon },
    {
      id: "kalender" as Tab,
      label: "Kalender",
      Icon: CalendarMonthRoundedIcon,
    },
    { id: "laporan" as Tab, label: "Reports", Icon: BarChartRoundedIcon },
    { id: "profil" as Tab, label: "Profil", Icon: AccountCircleRoundedIcon },
  ]

  const outerBg = isDark
    ? "linear-gradient(135deg,#050505 0%,#0A0A14 100%)"
    : "linear-gradient(135deg,#E8821A 0%,#FBBF24 100%)"

  return (
    <ThemeCtx.Provider
      value={{ T, isDark, toggle: () => setIsDark((d) => !d) }}
    >
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{
          background: outerBg,
          fontFamily: FJAK,
          transition: "background 0.4s",
        }}
      >
        <div
          className="relative w-[390px] h-[844px] rounded-[44px] overflow-hidden flex flex-col"
          style={{
            background: T.bg,
            border: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(249,115,22,0.2)",
            boxShadow: isDark
              ? "0 0 0 8px #111, 0 40px 80px rgba(0,0,0,0.9), 0 0 60px rgba(249,115,22,0.12)"
              : "0 0 0 8px #F97316, 0 40px 80px rgba(249,115,22,0.4)",
            transition: "all 0.35s ease",
          }}
        >
          {/* Status bar */}
          <div
            className="flex items-center justify-between px-7 pt-3 pb-1.5 flex-shrink-0"
            style={{ background: T.statusBg, transition: "background 0.35s" }}
          >
            <span
              style={{
                fontFamily: FPOP,
                fontWeight: 800,
                fontSize: 12,
                color: T.text,
              }}
            >
              {hh}:{mm}
            </span>
            <div className="flex gap-1.5 items-center">
              <div className="flex gap-[2px] items-end h-3">
                {[2, 3, 4, 5, 4].map((v, i) => (
                  <div
                    key={i}
                    style={{
                      height: v * 2.2,
                      background: T.isDark ? "rgba(255,255,255,0.45)" : ORANGE,
                    }}
                    className="w-[2px] rounded-sm"
                  />
                ))}
              </div>
              <div
                className="w-5 h-2.5 rounded-sm p-px"
                style={{
                  border: `1px solid ${
                    T.isDark ? "rgba(255,255,255,0.3)" : ORANGE
                  }`,
                }}
              >
                <div
                  className="w-3/4 h-full rounded-[1px]"
                  style={{ background: ORANGE }}
                />
              </div>
            </div>
          </div>

          {/* Global batik accent */}
          <BatikBand height={18} opacity={0.9} />

          {/* Screens — always Beranda; Laporan/Kalender/Profil open as overlays */}
          <div className="flex-1 overflow-hidden flex flex-col">
            <div
              className="flex-1 overflow-y-auto"
              style={{ scrollbarWidth: "none" }}
            >
              <BerandaScreen
                hh={hh}
                mm={mm}
                ss={ss}
                checkedIn={checkedIn}
                checkInTime={checkInTime}
                checkOutTime={checkOutTime}
                onIn={onIn}
                onOut={onOut}
                onCftalk={() => openCftalk()}
                onCftalkWithState={openCftalk}
                onAbsensi={() => setAbsensiOpen(true)}
                onProyek={() => setProyekOpen(true)}
                onHC={() => setHcOpen(true)}
                onAbsensiDrill={() => setAbsensiDrillOpen(true)}
                onMgmtPage={() => setMgmtPageOpen(true)}
                onGoProfile={() => setTab("profil")}
                onGoLaporan={() => setTab("laporan")}
                onPeriodic={() => setPeriodicOpen(true)}
                onWorkScope={() => setWorkScopeOpen(true)}
                onApproval={() => setApprovalOpen(true)}
                onNotif={() => setNotifOpen(true)}
                onStars={() => setStarsOpen(true)}
                onAnnouncement={() => setAnnounceOpen(true)}
                onAttendance={() => setMyAttendOpen(true)}
                onMgmtInsight={() => setMgmtInsightOpen(true)}
                onToilet={() => setToiletOpen(true)}
                onCheckinPage={(mode) => {
                  setCheckinMode(mode)
                  setCheckinPageOpen(true)
                }}
              />
            </div>
          </div>

          {/* Laporan overlay */}
          <AnimatePresence>
            {tab === "laporan" && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-40"
                style={{ background: T.bg }}
              >
                <div
                  className="flex items-center gap-3 px-4 pt-4 pb-2 flex-shrink-0"
                  style={{
                    background: T.card,
                    borderBottom: `1px solid ${T.divider}`,
                  }}
                >
                  <button
                    onClick={() => setTab("beranda")}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <ChevronLeftRoundedIcon
                      sx={{ fontSize: 20, color: T.textSub }}
                    />
                  </button>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                    }}
                  >
                    Reports
                  </p>
                </div>
                <div
                  className="flex-1 overflow-y-auto"
                  style={{ scrollbarWidth: "none" }}
                >
                  <LaporanScreen />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Kalender overlay */}
          <AnimatePresence>
            {tab === "kalender" && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-40"
                style={{ background: T.bg }}
              >
                <div
                  className="flex items-center gap-3 px-4 pt-4 pb-2 flex-shrink-0"
                  style={{
                    background: T.card,
                    borderBottom: `1px solid ${T.divider}`,
                  }}
                >
                  <button
                    onClick={() => setTab("beranda")}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <ChevronLeftRoundedIcon
                      sx={{ fontSize: 20, color: T.textSub }}
                    />
                  </button>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                    }}
                  >
                    Attendance Calendar
                  </p>
                </div>
                <div
                  className="flex-1 overflow-y-auto"
                  style={{ scrollbarWidth: "none" }}
                >
                  <KalenderScreen />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Profil overlay */}
          <AnimatePresence>
            {tab === "profil" && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-40"
                style={{ background: T.bg }}
              >
                <div
                  className="flex items-center gap-3 px-4 pt-4 pb-2 flex-shrink-0"
                  style={{
                    background: T.card,
                    borderBottom: `1px solid ${T.divider}`,
                  }}
                >
                  <button
                    onClick={() => setTab("beranda")}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <ChevronLeftRoundedIcon
                      sx={{ fontSize: 20, color: T.textSub }}
                    />
                  </button>
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 16,
                      fontFamily: FPOP,
                    }}
                  >
                    Profil
                  </p>
                </div>
                <div
                  className="flex-1 overflow-y-auto"
                  style={{ scrollbarWidth: "none" }}
                >
                  <ProfilScreen />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Check In/Out Page overlay */}
          <AnimatePresence>
            {checkinPageOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <CheckInPage
                  mode={checkinMode}
                  hh={hh}
                  mm={mm}
                  ss={ss}
                  onConfirm={() => {
                    if (checkinMode === "in") onIn()
                    else onOut()
                    setCheckinPageOpen(false)
                  }}
                  onClose={() => setCheckinPageOpen(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* People Pulse overlay */}
          <AnimatePresence>
            {hcOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <PeoplePulseScreen
                  onClose={() => setHcOpen(false)}
                  HC_DATA={HC_DATA}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Proyek List overlay */}
          <AnimatePresence>
            {proyekOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <ProyekListScreen onClose={() => setProyekOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Absensi Histori overlay */}
          <AnimatePresence>
            {absensiOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <AbsensiHistoriScreen onClose={() => setAbsensiOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Absensi Drill overlay */}
          <AnimatePresence>
            {absensiDrillOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <AbsensiDrillScreen
                  onClose={() => setAbsensiDrillOpen(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Management Schedule Page overlay */}
          <AnimatePresence>
            {mgmtPageOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <MgmtSchedulePage onClose={() => setMgmtPageOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* CFtalk overlay */}
          <AnimatePresence>
            {cftalkOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <CFtalkScreen
                  onClose={() => {
                    setCftalkOpen(false)
                    setCftalkInitReport(undefined)
                  }}
                  initialType={cftalkInitType}
                  initialDrillView={cftalkInitDrill}
                  initialFilter={cftalkInitFilter}
                  initialReportId={cftalkInitReport}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Periodic Rekap overlay */}
          <AnimatePresence>
            {periodicOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <PeriodicRekapScreen onClose={() => setPeriodicOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Work Scope overlay */}
          <AnimatePresence>
            {workScopeOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <WorkScopeScreen onClose={() => setWorkScopeOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notification overlay */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <NotificationScreen
                  onClose={() => setNotifOpen(false)}
                  onNavigate={(target, itemId) => {
                    setNotifOpen(false)
                    if (target === "leave") {
                      setApprovalInitLeave(itemId)
                      setApprovalOpen(true)
                    }
                    if (target === "approval") {
                      setApprovalInitLeave(undefined)
                      setApprovalOpen(true)
                    }
                    if (target === "ctalk") {
                      setCftalkInitReport(itemId)
                      openCftalk("ct")
                    }
                    if (target === "cftalk") {
                      setCftalkInitReport(itemId)
                      openCftalk("cf")
                    }
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Approval overlay */}
          <AnimatePresence>
            {approvalOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <ApprovalScreen
                  onClose={() => {
                    setApprovalOpen(false)
                    setApprovalInitLeave(undefined)
                  }}
                  initialLeaveId={approvalInitLeave}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Carefast Stars overlay */}
          <AnimatePresence>
            {starsOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <CarefastStarsScreen onClose={() => setStarsOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Announcements overlay */}
          <AnimatePresence>
            {announcOpen && (
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <AnnouncementsScreen onClose={() => setAnnounceOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* My Attendance overlay */}
          <AnimatePresence>
            {myAttendOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <MyAttendanceScreen onClose={() => setMyAttendOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Management Insight overlay */}
          <AnimatePresence>
            {mgmtInsightOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <ManagementInsightScreen
                  onClose={() => setMgmtInsightOpen(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toilet availability overlay */}
          <AnimatePresence>
            {toiletOpen && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                className="absolute inset-0 flex flex-col z-50"
                style={{ background: T.bg }}
              >
                <ToiletScreen onClose={() => setToiletOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom nav removed — navigation via overlays */}
        </div>
      </div>
    </ThemeCtx.Provider>
  )
}

// ── Quick menu data ───────────────────────────────────────────────────────────
const quickMenu = [
  { Icon: WorkRoundedIcon, label: "Project", color: BLUE, key: "project" },
  { Icon: ForumRoundedIcon, label: "CFtalk", color: GREEN, key: "cftalk" },
  {
    Icon: PeopleAltRoundedIcon,
    label: "Human Capital",
    color: PURPLE,
    key: "hc",
  },
  {
    Icon: DonutLargeRoundedIcon,
    label: "Monitoring",
    color: TEAL,
    key: "monitoring",
  },
  {
    Icon: GroupAddRoundedIcon,
    label: "Req. Manpower",
    color: RED,
    key: "reqmp",
  },
  { Icon: SchoolRoundedIcon, label: "CF Academy", color: PINK, key: "academy" },
]

// ── CHECK IN / OUT PAGE ────────────────────────────────────────────────────────
// SVG fake-map that looks like a real street map tile
function FakeMapSVG({ isDark }: { isDark: boolean }) {
  const bg = isDark ? "#1A2A1A" : "#E8EFD8"
  const road1 = isDark ? "#2A3A2A" : "#FFFFFF"
  const road2 = isDark ? "#243424" : "#F5F0E8"
  const park = isDark ? "#1E3020" : "#C8DCAC"
  const water = isDark ? "#1A2535" : "#B8D4E8"
  const block = isDark ? "#222E22" : "#EAE4D4"
  const label = isDark ? "#4A6A4A" : "#8CA870"
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 390 420"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block" }}
    >
      {/* background */}
      <rect width="390" height="420" fill={bg} />
      {/* water body top-right */}
      <ellipse cx="340" cy="50" rx="90" ry="40" fill={water} opacity=".7" />
      {/* city blocks */}
      {[
        [10, 80, 80, 55],
        [10, 145, 80, 55],
        [10, 210, 80, 55],
        [10, 275, 80, 55],
        [10, 340, 80, 65],
        [100, 80, 70, 55],
        [100, 145, 70, 55],
        [100, 210, 70, 55],
        [100, 275, 70, 55],
        [100, 340, 70, 65],
        [180, 140, 60, 55],
        [180, 205, 60, 55],
        [180, 270, 60, 55],
        [180, 335, 60, 65],
        [250, 140, 60, 55],
        [250, 205, 60, 55],
        [250, 270, 60, 55],
        [250, 335, 60, 65],
        [320, 140, 60, 55],
        [320, 205, 60, 55],
        [320, 270, 60, 55],
        [320, 335, 60, 65],
      ].map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="3"
          fill={block}
          opacity=".9"
        />
      ))}
      {/* park blobs */}
      <rect
        x="180"
        y="80"
        width="130"
        height="50"
        rx="8"
        fill={park}
        opacity=".8"
      />
      <rect
        x="100"
        y="350"
        width="70"
        height="50"
        rx="8"
        fill={park}
        opacity=".6"
      />
      {/* major roads (wide) */}
      <rect x="0" y="130" width="390" height="10" fill={road1} />
      <rect x="0" y="195" width="390" height="10" fill={road1} />
      <rect x="0" y="260" width="390" height="10" fill={road1} />
      <rect x="0" y="325" width="390" height="10" fill={road1} />
      <rect x="0" y="65" width="390" height="8" fill={road1} />
      <rect x="90" y="0" width="10" height="420" fill={road1} />
      <rect x="170" y="0" width="10" height="420" fill={road1} />
      <rect x="240" y="0" width="10" height="420" fill={road1} />
      <rect x="310" y="0" width="10" height="420" fill={road1} />
      {/* minor roads */}
      <rect x="0" y="162" width="390" height="5" fill={road2} opacity=".7" />
      <rect x="0" y="228" width="390" height="5" fill={road2} opacity=".7" />
      <rect x="0" y="293" width="390" height="5" fill={road2} opacity=".7" />
      <rect x="130" y="0" width="5" height="420" fill={road2} opacity=".7" />
      <rect x="200" y="0" width="5" height="420" fill={road2} opacity=".7" />
      <rect x="270" y="0" width="5" height="420" fill={road2} opacity=".7" />
      <rect x="350" y="0" width="5" height="420" fill={road2} opacity=".7" />
      {/* road labels */}
      <text x="20" y="127" fontSize="7" fill={label} fontWeight="600">
        Jl. Latumenren Raya
      </text>
      <text x="20" y="192" fontSize="7" fill={label} fontWeight="600">
        Jl. Prof. Dr. Latumeten
      </text>
      <text x="20" y="257" fontSize="7" fill={label} fontWeight="600">
        Jl. Daan Mogot
      </text>
      <text
        x="95"
        y="50"
        fontSize="7"
        fill={label}
        fontWeight="600"
        transform="rotate(90,95,50)"
      >
        Jl. Perjuangan
      </text>
      <text
        x="175"
        y="50"
        fontSize="7"
        fill={label}
        fontWeight="600"
        transform="rotate(90,175,50)"
      >
        Jl. Grogol
      </text>
      {/* park label */}
      <text
        x="220"
        y="112"
        fontSize="8"
        fill={isDark ? "#4A7050" : "#5A8060"}
        fontWeight="700"
        textAnchor="middle"
      >
        Taman Grogol
      </text>
    </svg>
  )
}

// Pulsing location accuracy ring
function PulseRing({ color }: { color: string }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {[1, 2].map((i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: 64,
            height: 64,
            borderRadius: "50%",
            border: `2px solid ${color}`,
            opacity: 0,
          }}
          animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}

const CHECKIN_PROJECTS = [
  "Carefast HO",
  "Apartemen Taman Rasuna",
  "THE MANSION BOUGENVILLE",
  "SHOPEE XPRESS - CAKUNG 6 DC",
]

function CheckInPage({
  mode,
  hh,
  mm,
  ss,
  onConfirm,
  onClose,
}: {
  mode: "in" | "out"
  hh: string
  mm: string
  ss: string
  onConfirm: () => void
  onClose: () => void
}) {
  const { T, isDark } = useTheme()
  const [selfieStep, setSelfieStep] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [selProject, setSelProject] = useState("Carefast HO")
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerSearch, setPickerSearch] = useState("")

  const accentColor = mode === "in" ? ORANGE : RED
  const dayNames = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ]
  const today = new Date(2026, 6, 20)
  const dayStr = `${dayNames[today.getDay()]}, 20 Juli 2026`

  const handleConfirm = () => {
    setConfirmed(true)
    setTimeout(() => onConfirm(), 1200)
  }

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ── Map area (top ~55%) ───────────────────────── */}
      <div
        style={{ flex: "0 0 55%", position: "relative", overflow: "hidden" }}
      >
        <FakeMapSVG isDark={isDark} />

        {/* Semi-transparent top bar over map */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            padding: "14px 16px 10px",
            background:
              "linear-gradient(to bottom,rgba(0,0,0,0.45) 0%,transparent 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.20)",
                backdropFilter: "blur(6px)",
              }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: "white" }} />
            </button>
            <div className="flex-1">
              <p
                style={{
                  color: "white",
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                  textShadow: "0 1px 4px rgba(0,0,0,0.4)",
                }}
              >
                Attendance Location
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 10,
                  textShadow: "0 1px 3px rgba(0,0,0,0.4)",
                }}
              >
                {dayStr} · {hh}:{mm} WIB
              </p>
            </div>
            {/* GPS button */}
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.90)",
                backdropFilter: "blur(6px)",
              }}
            >
              <GpsFixedRoundedIcon sx={{ fontSize: 18, color: ORANGE }} />
            </button>
          </div>
        </div>

        {/* Centre location pin */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <PulseRing color={accentColor} />
          {/* Accuracy circle */}
          <div
            style={{
              position: "absolute",
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: `${accentColor}25`,
              border: `1.5px solid ${accentColor}60`,
            }}
          />
          {/* Pin */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "white",
                boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `3px solid ${accentColor}`,
              }}
            >
              <LocationOnRoundedIcon
                sx={{ fontSize: 22, color: accentColor }}
              />
            </div>
            {/* Pin tail */}
            <div
              style={{
                width: 3,
                height: 10,
                background: accentColor,
                borderRadius: "0 0 3px 3px",
              }}
            />
          </div>
          {/* Label bubble */}
          <div
            style={{
              marginTop: 6,
              background: "white",
              borderRadius: 20,
              padding: "3px 10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              zIndex: 10,
            }}
          >
            <span style={{ color: "#333", fontSize: 9, fontWeight: 800 }}>
              Lokasi Kerja
            </span>
          </div>
        </div>

        {/* In-area status badge */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: GREEN,
              }}
            />
            <span style={{ color: "#1A1A1A", fontSize: 11, fontWeight: 800 }}>
              You are in the attendance zone
            </span>
          </div>
        </div>
      </div>

      {/* ── Info sheet (bottom ~45%) ──────────────────── */}
      <div
        style={{
          flex: "0 0 45%",
          background: T.card,
          borderRadius: "24px 24px 0 0",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.12)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-2.5 pb-1">
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: T.divider,
            }}
          />
        </div>

        {/* Live time + status */}
        <div
          className="px-5 pt-1 pb-3 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: GREEN,
                flexShrink: 0,
              }}
            />
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {dayStr}
              </p>
              <p style={{ color: T.textFaint, fontSize: 11 }}>
                {hh}.{mm}.{ss} WIB
              </p>
            </div>
          </div>
          <div
            className="px-3 py-1.5 rounded-full"
            style={{ background: `${GREEN}18`, border: `1px solid ${GREEN}30` }}
          >
            <span style={{ color: GREEN, fontWeight: 800, fontSize: 11 }}>
              Di Dalam Area
            </span>
          </div>
        </div>

        {/* Info grid */}
        <div className="px-5 py-3 flex-1" style={{ position: "relative" }}>
          {/* Project row — editable */}
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${ORANGE}15` }}
            >
              <WorkRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
            </div>
            <div className="flex-1 min-w-0">
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                }}
              >
                PROJECT
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                    flex: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {selProject}
                </p>
                <button
                  onClick={() => setPickerOpen(true)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 active:scale-90 transition-all"
                  style={{
                    background: `${ORANGE}15`,
                    border: `1px solid ${ORANGE}30`,
                  }}
                >
                  <EditRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
                </button>
              </div>
            </div>
          </div>

          {/* Static rows */}
          {[
            {
              Icon: ScheduleRoundedIcon,
              color: BLUE,
              label: "Shift Name",
              val: "WEEKDAYS",
            },
            {
              Icon: AccessTimeRoundedIcon,
              color: PURPLE,
              label: "Waktu Kerja",
              val: "08:30 – 17:00 WIB",
            },
            {
              Icon: NavigationRoundedIcon,
              color: GREEN,
              label: "Status",
              val: "Di Dalam Area",
            },
          ].map((r) => (
            <div
              key={r.label}
              className="flex items-start gap-3 mb-3 last:mb-0"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: `${r.color}15` }}
              >
                <r.Icon sx={{ fontSize: 16, color: r.color }} />
              </div>
              <div className="flex-1">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  {r.label.toUpperCase()}
                </p>
                <p
                  style={{
                    color: r.label === "Status" ? GREEN : T.text,
                    fontWeight: 800,
                    fontSize: 12,
                    fontFamily: FPOP,
                    marginTop: 1,
                  }}
                >
                  {r.val}
                </p>
              </div>
            </div>
          ))}

          {/* Project picker overlay */}
          {pickerOpen && (
            <div style={{ position: "absolute", inset: 0, zIndex: 30 }}>
              {/* Tap-outside backdrop */}
              <div
                style={{ position: "absolute", inset: 0 }}
                onClick={() => {
                  setPickerOpen(false)
                  setPickerSearch("")
                }}
              />
              {/* Bottom sheet */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: -20,
                  right: -20,
                  background: T.card,
                  borderRadius: "20px 20px 0 0",
                  boxShadow: "0 -6px 28px rgba(0,0,0,0.18)",
                }}
              >
                {/* Sheet header */}
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: `1px solid ${T.divider}` }}
                >
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 13,
                      fontFamily: FPOP,
                    }}
                  >
                    Select Project
                  </p>
                  <button
                    onClick={() => {
                      setPickerOpen(false)
                      setPickerSearch("")
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center active:scale-90 transition-all"
                    style={{ background: T.inputBg }}
                  >
                    <CloseRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </button>
                </div>
                {/* Search bar */}
                <div
                  className="flex items-center gap-2 mx-4 my-2.5 px-3 py-2 rounded-xl"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <SearchRoundedIcon
                    sx={{ fontSize: 15, color: T.textFaint }}
                  />
                  <input
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="Cari nama project..."
                    autoFocus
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
                  {pickerSearch.length > 0 && (
                    <button onClick={() => setPickerSearch("")}>
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 14,
                          lineHeight: 1,
                        }}
                      >
                        ×
                      </span>
                    </button>
                  )}
                </div>
                {/* Project list */}
                {(() => {
                  const filtered = CHECKIN_PROJECTS.filter((p) =>
                    p.toLowerCase().includes(pickerSearch.toLowerCase()),
                  )
                  return filtered.length === 0 ? (
                    <div className="py-6 text-center">
                      <p style={{ color: T.textFaint, fontSize: 11 }}>
                        No project found for "{pickerSearch}"
                      </p>
                    </div>
                  ) : (
                    filtered.map((p, i) => {
                      const active = p === selProject
                      return (
                        <button
                          key={p}
                          onClick={() => {
                            setSelProject(p)
                            setPickerOpen(false)
                            setPickerSearch("")
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 active:opacity-70 transition-all"
                          style={{
                            borderTop:
                              i === 0 ? "none" : `1px solid ${T.divider}`,
                            background: active ? `${ORANGE}0C` : "transparent",
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{
                              background: active ? `${ORANGE}20` : T.inputBg,
                            }}
                          >
                            <WorkRoundedIcon
                              sx={{
                                fontSize: 15,
                                color: active ? ORANGE : T.textFaint,
                              }}
                            />
                          </div>
                          <p
                            style={{
                              flex: 1,
                              textAlign: "left",
                              color: active ? ORANGE : T.text,
                              fontWeight: active ? 900 : 700,
                              fontSize: 12,
                              fontFamily: FPOP,
                            }}
                          >
                            {p}
                          </p>
                          {active && (
                            <CheckCircleRoundedIcon
                              sx={{ fontSize: 18, color: ORANGE }}
                            />
                          )}
                        </button>
                      )
                    })
                  )
                })()}
                <div style={{ height: 8 }} />
              </div>
            </div>
          )}
        </div>

        {/* Selfie / Confirm button */}
        <div className="px-5 pb-5 pt-2">
          {confirmed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full py-3.5 rounded-xl flex items-center justify-center gap-2"
              style={{
                background: `${GREEN}18`,
                border: `1px solid ${GREEN}30`,
              }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 20, color: GREEN }} />
              <span
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {mode === "in" ? "Check In Berhasil!" : "Check Out Berhasil!"}
              </span>
            </motion.div>
          ) : selfieStep ? (
            <div className="flex gap-2">
              <button
                onClick={() => setSelfieStep(false)}
                className="flex-1 py-3.5 rounded-xl font-bold text-sm active:scale-95 transition-all"
                style={{
                  background: T.inputBg,
                  color: T.textSub,
                  fontFamily: FPOP,
                }}
              >
                Batal
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-3.5 rounded-xl font-black text-white text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                style={{
                  background: `linear-gradient(135deg,${accentColor} 0%,${
                    mode === "in" ? "#FBBF24" : "#DC2626"
                  } 100%)`,
                  fontFamily: FPOP,
                  boxShadow: `0 4px 16px ${accentColor}50`,
                }}
              >
                <CheckRoundedIcon sx={{ fontSize: 18 }} /> Confirm{" "}
                {mode === "in" ? "Check-In" : "Check-Out"}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSelfieStep(true)}
              className="w-full py-3.5 rounded-xl font-black text-white text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
              style={{
                background: `linear-gradient(135deg,${accentColor} 0%,${
                  mode === "in" ? "#FBBF24" : "#DC2626"
                } 100%)`,
                fontFamily: FPOP,
                boxShadow: `0 4px 18px ${accentColor}45`,
              }}
            >
              <CameraAltRoundedIcon sx={{ fontSize: 18 }} />
              {mode === "in"
                ? "Tap to Take Selfie & Check In"
                : "Tap to Take Selfie & Check Out"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ── RANK CARD (compact 1-row) ─────────────────────────────────────────────────
// Rank computed correctly: cabang/nasional rank must always be ≥ project rank.
// Formula: ahead_in_project + proportional_ahead_from_other_pool + 1
const _PROJ_RANK = 41
const _PROJ_TOTAL = 289
const _CAB_TOTAL = 480
const _NAS_TOTAL = 1750
const _ahead = _PROJ_RANK - 1 // 40 people beat you in project
const _cabRank =
  _ahead + Math.round((_ahead / _PROJ_TOTAL) * (_CAB_TOTAL - _PROJ_TOTAL)) + 1 // 67
const _nasRank =
  _ahead + Math.round((_ahead / _PROJ_TOTAL) * (_NAS_TOTAL - _PROJ_TOTAL)) + 1 // 243

const RANK_DATA = {
  project: {
    rank: _PROJ_RANK,
    total: _PROJ_TOTAL,
    name: "Ciputra World Jakarta Estate",
  },
  cabang: { rank: _cabRank, total: _CAB_TOTAL, name: "Jakarta" },
  nasional: { rank: _nasRank, total: _NAS_TOTAL },
}

function RankCard({ checkInTime }: { checkInTime: string | null }) {
  const { T } = useTheme()
  if (!checkInTime) return null

  // Schedule 07:00 → 08:28 = 88m terlambat
  const scheduleH = 7
  const [h, m] = checkInTime.split(":").map(Number)
  const earlinessMins = scheduleH * 60 - (h * 60 + m)

  return (
    <div className="px-4 mb-3">
      <div
        className="rounded-2xl px-3 py-2.5 flex items-center gap-2"
        style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
      >
        {/* Trophy icon */}
        <EmojiEventsRoundedIcon sx={{ fontSize: 18, color: ORANGE }} />
        {/* Late badge */}
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-lg flex-shrink-0"
          style={{ background: `${RED}18` }}
        >
          <ElectricBoltRoundedIcon sx={{ fontSize: 11, color: RED }} />
          <span
            style={{
              color: RED,
              fontWeight: 900,
              fontSize: 10,
              fontFamily: FPOP,
            }}
          >
            {Math.abs(earlinessMins)}m late
          </span>
        </div>
        <div style={{ flex: 1 }} />
        {/* 3 rank numbers in FPOP font */}
        {[
          {
            label: "PROJECT",
            rank: RANK_DATA.project.rank,
            total: RANK_DATA.project.total,
          },
          {
            label: "BRANCH",
            rank: RANK_DATA.cabang.rank,
            total: RANK_DATA.cabang.total,
          },
          {
            label: "NATIONAL",
            rank: RANK_DATA.nasional.rank,
            total: RANK_DATA.nasional.total,
          },
        ].map((r) => (
          <div
            key={r.label}
            className="flex flex-col items-center"
            style={{ minWidth: 44 }}
          >
            <div
              className="flex items-baseline gap-0"
              style={{ lineHeight: 1 }}
            >
              <span
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {r.rank}
              </span>
              <span
                style={{
                  color: T.textFaint,
                  fontWeight: 700,
                  fontSize: 9,
                  fontFamily: FPOP,
                }}
              >
                /{r.total}
              </span>
            </div>
            <span
              style={{
                color: T.textFaint,
                fontSize: 7,
                fontWeight: 800,
                letterSpacing: "0.05em",
                marginTop: 1,
              }}
            >
              {r.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── ABSENSI DRILL SCREEN (Nasional → Cabang → Project → MP) ──────────────────
function AbsensiDrillScreen({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const [level, setLevel] = useState<"nasional" | "cabang" | "project" | "mp">(
    "nasional",
  )
  const [selShift, setSelShift] = useState<"pagi" | "siang" | "malam">("pagi")
  const [selCabang, setSelCabang] = useState<string>("")
  const [selProject, setSelProject] = useState<string>("")
  const [projectSection, setProjectSection] = useState<
    "visit" | "rkb" | "attendance" | "lostfound"
  >("attendance")
  const [showShiftMenu, setShowShiftMenu] = useState(false)
  const [lostFoundList, setLostFoundList] =
    useState<LostFoundItem[]>(DEFAULT_LOST_FOUND)
  const [lostFoundFilter, setLostFoundFilter] = useState<
    "all" | "verified" | "pending" | "claimed"
  >("all")
  const [lostFoundModalOpen, setLostFoundModalOpen] = useState(false)
  const [absentPopupItem, setAbsentPopupItem] = useState<{
    date: string
    day: string
    planned: number
    realized: number
    absentCount: number
    absentMembers: {
      name: string
      nuc: string
      role: string
      shiftName: string
      shiftHours: string
      shiftBadgeCol: string
      reason: string
      status: string
    }[]
  } | null>(null)
  const [lfItemName, setLfItemName] = useState("")
  const [lfCategory, setLfCategory] = useState("Aksesoris")
  const [lfLocation, setLfLocation] = useState("")
  const [lfFinder, setLfFinder] = useState("")
  const [lfDesc, setLfDesc] = useState("")
  const [lfImage, setLfImage] = useState("")
  const [lfImageError, setLfImageError] = useState("")
  const [lfPhotoPreview, setLfPhotoPreview] = useState<{
    url: string
    title: string
    subtitle?: string
  } | null>(null)
  const [lfSuccessAlert, setLfSuccessAlert] = useState<string | null>(null)

  // State untuk Modal Update Claim / Penyerahan Barang
  const [lfClaimModalItem, setLfClaimModalItem] = useState<LostFoundItem | null>(null)
  const [lfClaimRecipient, setLfClaimRecipient] = useState("")
  const [lfClaimHandoverBy, setLfClaimHandoverBy] = useState("")
  const [lfClaimDate, setLfClaimDate] = useState("")
  const [lfClaimTime, setLfClaimTime] = useState("")
  const [lfClaimPhoto, setLfClaimPhoto] = useState("")
  const [lfClaimError, setLfClaimError] = useState("")

  const handleOpenClaimModal = (item: LostFoundItem, defaultSpv: string) => {
    setLfClaimModalItem(item)
    setLfClaimRecipient("")
    setLfClaimHandoverBy(defaultSpv)
    setLfClaimDate("")
    setLfClaimTime("")
    setLfClaimPhoto("")
    setLfClaimError("")
  }

  const handleSetClaimNow = () => {
    const now = new Date()
    const yyyy = now.getFullYear()
    const mm = String(now.getMonth() + 1).padStart(2, "0")
    const dd = String(now.getDate()).padStart(2, "0")
    const hh = String(now.getHours()).padStart(2, "0")
    const min = String(now.getMinutes()).padStart(2, "0")
    setLfClaimDate(`${yyyy}-${mm}-${dd}`)
    setLfClaimTime(`${hh}:${min}`)
    setLfClaimError("")
  }

  const handleLfClaimFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setLfClaimError("Ukuran foto bukti maksimal 5MB")
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setLfClaimPhoto(reader.result as string)
        setLfClaimError("")
      }
      reader.readAsDataURL(file)
    }
  }

  const formatClaimDateTime = (dateStr: string, timeStr: string) => {
    if (!dateStr && !timeStr) return ""
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
    let formattedDate = dateStr
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      const [y, m, d] = dateStr.split("-")
      const mIdx = parseInt(m, 10) - 1
      formattedDate = `${d} ${months[mIdx] || m} ${y}`
    }
    return timeStr ? `${formattedDate}, ${timeStr} WIB` : formattedDate
  }

  const handleSubmitClaimLostFound = (e: React.FormEvent) => {
    e.preventDefault()
    if (!lfClaimModalItem) return
    if (!lfClaimRecipient.trim()) {
      setLfClaimError("Nama penerima / diserahkan kepada siapa wajib diisi!")
      return
    }
    if (!lfClaimDate || !lfClaimTime) {
      setLfClaimError("Tanggal dan jam penyerahan wajib diisi (atau klik Sekarang)!")
      return
    }
    if (!lfClaimPhoto) {
      setLfClaimError("Wajib mengunggah 1 foto bukti penyerahan!")
      return
    }

    const formattedClaimedAt = formatClaimDateTime(lfClaimDate, lfClaimTime)

    setLostFoundList((prev) =>
      prev.map((item) =>
        item.id === lfClaimModalItem.id
          ? {
              ...item,
              status: "claimed",
              claimedBy: lfClaimRecipient.trim(),
              claimedHandedOverBy: lfClaimHandoverBy.trim() || undefined,
              claimedAt: formattedClaimedAt,
              claimedPhotoUrl: lfClaimPhoto,
            }
          : item,
      ),
    )

    setLfClaimModalItem(null)
    setLfClaimRecipient("")
    setLfClaimHandoverBy("")
    setLfClaimDate("")
    setLfClaimTime("")
    setLfClaimPhoto("")
    setLfClaimError("")
    setLfSuccessAlert("Update claim berhasil! Barang sudah ditandai diambil.")
    setTimeout(() => setLfSuccessAlert(null), 3500)
  }

  const handleLfFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setLfImageError("Ukuran foto maksimal 5MB")
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setLfImage(reader.result as string)
        setLfImageError("")
      }
      reader.readAsDataURL(file)
    }
  }

  const handleApproveLostFound = (id: string, spvName: string) => {
    setLostFoundList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "verified",
              verifiedBy: `${spvName} (SPV)`,
              verifiedAt: "19 Nov 2026, 16:30 WIB",
            }
          : item,
      ),
    )
    setLfSuccessAlert("Item berhasil diverifikasi & diapprove!")
    setTimeout(() => setLfSuccessAlert(null), 3000)
  }

  const handleCreateLostFound = (e: React.FormEvent) => {
    e.preventDefault()
    if (!lfItemName.trim()) return
    if (!lfImage) {
      setLfImageError("Foto temuan barang wajib diunggah!")
      return
    }
    const newItem: LostFoundItem = {
      id: `lf-${Date.now()}`,
      project: selProject || "SEQUIS TOWER",
      itemName: lfItemName.trim(),
      category: lfCategory,
      location: lfLocation.trim() || "Area Proyek",
      finderName: lfFinder.trim() || "Manpower Proyek",
      finderJabatan: "Cleaner",
      date: "19 Nov 2026",
      time: "16:30 WIB",
      description: lfDesc.trim() || undefined,
      imageUrl: lfImage,
      status: "pending",
    }
    setLostFoundList((prev) => [newItem, ...prev])
    setLfItemName("")
    setLfLocation("")
    setLfFinder("")
    setLfDesc("")
    setLfImage("")
    setLfImageError("")
    setLostFoundModalOpen(false)
    setLfSuccessAlert("Laporan berhasil dibuat! Menunggu verifikasi SPV.")
    setTimeout(() => setLfSuccessAlert(null), 3500)
  }
  const [attendanceSubtab, setAttendanceSubtab] = useState<
    "planned" | "manpower"
  >("manpower")
  const [mgmtVisitFilter, setMgmtVisitFilter] = useState<"all" | "monthly">("monthly")
  const [selectedVisitMonth, setSelectedVisitMonth] = useState<string>("Nov")
  const [selectedVisitorPopup, setSelectedVisitorPopup] = useState<{
    name: string
    role: string
    clickedDate: string
  } | null>(null)
  const [detailMP, setDetailMP] = useState<MPData | null>(null)
  const [mpFilter, setMpFilter] =
    useState<"semua" | "hadir" | "terlambat" | "belum">("semua")
  const [showNasionalProj, setShowNasionalProj] = useState(false)
  const [nasSearch, setNasSearch] = useState("")
  const [showNasSearch, setShowNasSearch] = useState(false)
  const [cabSearch, setCabSearch] = useState("")
  const [showCabSearch, setShowCabSearch] = useState(false)
  const [branchProjSearch, setBranchProjSearch] = useState("")
  const [mpSearch, setMpSearch] = useState("")
  const [scheduleSummaryOpen, setScheduleSummaryOpen] = useState(false)
  const [attendHistOpen, setAttendHistOpen] = useState(false)
  const [attendPhotoPopup, setAttendPhotoPopup] = useState<{
    photo: string
    date: string
    checkIn: string
    checkOut: string | null
  } | null>(null)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  const _BRANCH_CODE: Record<string, string> = {
    Jakarta: "01",
    "Jawa Barat": "02",
    "Jawa Tengah": "03",
    "Jawa Timur": "04",
    Sumatera: "05",
    Bali: "06",
    RRA: "07",
  }

  const chartNasional = ABSENSI_NASIONAL.map((s) => ({
    name: SHIFT_LABELS[s.sh],
    sudah: s.sudah,
    belum: s.belum,
    total: s.total,
    color: SHIFT_COLORS[s.sh],
  }))

  const cabangNames = HC_CABANG
  const getCabangStats = (cab: string) => {
    const list = HC_DATA.filter(
      (m) => m.shift === selShift && m.cabang === cab && m.status !== "resign",
    )
    const hadir = list.filter((m) => m.absenStatus === "hadir").length
    const terlambat = list.filter((m) => m.absenStatus === "terlambat").length
    return {
      total: list.length,
      sudah: hadir + terlambat,
      belum: list.filter((m) => m.absenStatus === "belum").length,
      hadir,
      terlambat,
    }
  }
  const getProjectNames = (cab: string) => _PROJ_HC[cab] ?? []
  const getProjectStats = (proj: string) => {
    const list = HC_DATA.filter(
      (m) =>
        m.shift === selShift && m.project === proj && m.status !== "resign",
    )
    const hadir = list.filter((m) => m.absenStatus === "hadir").length
    const terlambat = list.filter((m) => m.absenStatus === "terlambat").length
    return {
      total: list.length,
      sudah: hadir + terlambat,
      belum: list.filter((m) => m.absenStatus === "belum").length,
      hadir,
      terlambat,
      list,
    }
  }

  const goBack = () => {
    if (scheduleSummaryOpen) {
      setScheduleSummaryOpen(false)
      return
    }
    if (attendHistOpen) {
      setAttendHistOpen(false)
      setAttendPhotoPopup(null)
      return
    }
    if (detailMP) {
      setDetailMP(null)
      setAttendHistOpen(false)
      return
    }
    if (level === "mp") {
      setLevel("project")
      setMpSearch("")
      return
    }
    if (level === "project") {
      setLevel("cabang")
      setBranchProjSearch("")
      return
    }
    if (level === "cabang") {
      setLevel("nasional")
      setCabSearch("")
      setBranchProjSearch("")
      return
    }
    onClose()
  }

  const shiftCol = SHIFT_COLORS[selShift]

  // ── MP detail ────────────────────────────────────────────────────────────────
  if (detailMP) {
    const h = detailMP.nuc
      .split("")
      .reduce((a, c) => (a * 31 + c.charCodeAt(0)) & 0xffff, 0)

    // ── Attendance history screen ──────────────────────────────────────────────
    if (attendHistOpen) {
      // Generate last 30 working-day records
      const records: {
        date: string
        photo: string
        checkIn: string
        checkOut: string | null
      }[] = []
      const base = new Date(2026, 9, 16)
      let offset = 0
      while (records.length < 30) {
        const d = new Date(base)
        d.setDate(base.getDate() - offset)
        offset++
        if (d.getDay() === 0 || d.getDay() === 6) continue
        const idx = records.length
        const seed = (h * (idx + 1) * 31 + idx * 997) & 0xffff
        const photo = photoFromNuc(`FAKE${seed % 20}`)
        const ciH = 6 + (seed % 3)
        const ciM = seed % 60
        const checkIn = `0${ciH}:${ciM.toString().padStart(2, "0")}`
        const hasOut = (seed >> 2) % 5 > 0
        const coH = 14 + (seed % 4)
        const coM = (seed >> 4) % 60
        const checkOut = hasOut
          ? `${coH.toString().padStart(2, "0")}:${coM.toString().padStart(2, "0")}`
          : null
        const DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
        const MN = [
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
        records.push({
          date: `${DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}`,
          photo,
          checkIn,
          checkOut,
        })
      }

      return (
        <div
          style={{
            background: T.bg,
            minHeight: "100%",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Header */}
          <div className="flex-shrink-0" style={{ background: T.card }}>
            <BatikBand height={14} opacity={0.85} />
            <div className="px-4 pt-3 pb-3 flex items-center gap-3">
              <button
                onClick={() => setAttendHistOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: T.inputBg }}
              >
                <ChevronLeftRoundedIcon
                  sx={{ fontSize: 22, color: T.textSub }}
                />
              </button>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  overflow: "hidden",
                  flexShrink: 0,
                  border: `2px solid ${ORANGE}30`,
                }}
              >
                <img
                  src={photoFromNuc(detailMP.nuc)}
                  alt={detailMP.nama}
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
                    fontSize: 14,
                    fontFamily: FPOP,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {detailMP.nama}
                </p>
                <div className="flex items-center gap-1">
                  <JabTag jabatan={detailMP.jabatan} />
                  <span style={{ color: T.textFaint, fontSize: 9 }}>
                    {detailMP.nuc} · Attendance Log
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* List */}
          <div
            className="flex-1 overflow-y-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {records.map((rec, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4"
                style={{
                  paddingTop: 10,
                  paddingBottom: 10,
                  borderBottom: `1px solid ${T.divider}`,
                }}
              >
                {/* Date */}
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9.5,
                    fontWeight: 600,
                    width: 60,
                    flexShrink: 0,
                  }}
                >
                  {rec.date}
                </span>
                {/* Selfie photo - small, clickable */}
                <button
                  onClick={() => setAttendPhotoPopup(rec)}
                  className="relative active:scale-90 transition-all flex-shrink-0"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 8,
                    overflow: "hidden",
                    border: `1.5px solid ${ORANGE}30`,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={rec.photo}
                    alt="selfie"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center top",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      background: ORANGE,
                      width: 14,
                      height: 14,
                      borderRadius: "6px 0 0 0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CameraAltRoundedIcon
                      sx={{ fontSize: 9, color: "white" }}
                    />
                  </div>
                </button>
                {/* Times */}
                <div className="flex-1 flex items-center gap-1.5 justify-end">
                  <div
                    className="flex items-center gap-0.5 px-2 py-1 rounded-full"
                    style={{ background: `${GREEN}15` }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{ fontSize: 10, color: GREEN }}
                    />
                    <span
                      style={{ color: GREEN, fontSize: 9.5, fontWeight: 900 }}
                    >
                      {rec.checkIn}
                    </span>
                  </div>
                  {rec.checkOut ? (
                    <div
                      className="flex items-center gap-0.5 px-2 py-1 rounded-full"
                      style={{ background: `${RED}12` }}
                    >
                      <LogoutRoundedIcon sx={{ fontSize: 10, color: RED }} />
                      <span
                        style={{ color: RED, fontSize: 9.5, fontWeight: 900 }}
                      >
                        {rec.checkOut}
                      </span>
                    </div>
                  ) : (
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 8.5,
                        fontStyle: "italic",
                      }}
                    >
                      no checkout
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div style={{ height: 32 }} />
          </div>

          {/* Photo popup */}
          {attendPhotoPopup && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.6)", zIndex: 60 }}
              onClick={() => setAttendPhotoPopup(null)}
            >
              <div
                className="rounded-3xl overflow-hidden mx-6"
                style={{
                  background: T.card,
                  width: "100%",
                  maxWidth: 280,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src={attendPhotoPopup.photo}
                    alt="attendance selfie"
                    style={{
                      width: "100%",
                      aspectRatio: "3/4",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div style={{ position: "absolute", top: 10, right: 10 }}>
                    <button
                      onClick={() => setAttendPhotoPopup(null)}
                      className="w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all"
                      style={{
                        background: "rgba(0,0,0,0.45)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      <CloseRoundedIcon sx={{ fontSize: 16, color: "white" }} />
                    </button>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
                      padding: "16px 14px 12px",
                    }}
                  >
                    <p
                      style={{
                        color: "white",
                        fontWeight: 900,
                        fontSize: 14,
                        fontFamily: FPOP,
                      }}
                    >
                      {detailMP.nama}
                    </p>
                    <p
                      style={{ color: "rgba(255,255,255,0.75)", fontSize: 10 }}
                    >
                      {detailMP.nuc} · {detailMP.jabatan}
                    </p>
                  </div>
                </div>
                <div className="px-4 pt-3 pb-4">
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    {attendPhotoPopup.date}
                  </p>
                  <div className="flex gap-2">
                    <div
                      className="flex-1 rounded-xl py-2.5 flex flex-col items-center gap-0.5"
                      style={{
                        background: `${GREEN}12`,
                        border: `1px solid ${GREEN}20`,
                      }}
                    >
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 700,
                        }}
                      >
                        CHECK IN
                      </span>
                      <span
                        style={{
                          color: GREEN,
                          fontWeight: 900,
                          fontSize: 14,
                          fontFamily: FPOP,
                        }}
                      >
                        {attendPhotoPopup.checkIn}
                      </span>
                    </div>
                    {attendPhotoPopup.checkOut ? (
                      <div
                        className="flex-1 rounded-xl py-2.5 flex flex-col items-center gap-0.5"
                        style={{
                          background: `${RED}10`,
                          border: `1px solid ${RED}15`,
                        }}
                      >
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 8,
                            fontWeight: 700,
                          }}
                        >
                          CHECK OUT
                        </span>
                        <span
                          style={{
                            color: RED,
                            fontWeight: 900,
                            fontSize: 14,
                            fontFamily: FPOP,
                          }}
                        >
                          {attendPhotoPopup.checkOut}
                        </span>
                      </div>
                    ) : (
                      <div
                        className="flex-1 rounded-xl py-2.5 flex flex-col items-center justify-center gap-0.5"
                        style={{ background: T.inputBg }}
                      >
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 8,
                            fontStyle: "italic",
                            textAlign: "center",
                            lineHeight: 1.3,
                          }}
                        >
                          No checkout{"\n"}available
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )
    }

    // Generate attendance stats (same logic as PeoplePulseScreen)
    const totalWorkDays = 197
    const absentDays = (h % 8) + (detailMP.status === "newcomer" ? 5 : 0)
    const leaveDays = (h >> 2) % 6
    const sickDays = (h >> 4) % 4
    const lateTimes = (h >> 3) % 10
    const lateMinutes = lateTimes === 0 ? 0 : lateTimes * (7 + ((h >> 11) % 22))
    const doneDays = Math.max(
      totalWorkDays - absentDays - leaveDays - sickDays,
      160,
    )
    const permitDays = (h >> 9) % 5
    const mDone = Math.max(20 - ((h >> 5) % 4), 15)
    const mLate = (h >> 6) % 3
    const mLeave = (h >> 7) % 2
    const mSick = (h >> 8) % 2
    const mAbsent = Math.max(20 - mDone - mLeave - mSick, 0)
    const mPermit = (h >> 10) % 2
    const attend = {
      year: {
        workDays: totalWorkDays,
        done: doneDays,
        late: lateTimes,
        lateMinutes,
        leave: leaveDays,
        sick: sickDays,
        absent: absentDays,
        permit: permitDays,
      },
      month: {
        workDays: 20,
        done: mDone,
        late: mLate,
        leave: mLeave,
        sick: mSick,
        absent: mAbsent,
        permit: mPermit,
      },
    }
    const yrPct = Math.round((attend.year.done / attend.year.workDays) * 100)
    const moPct = Math.round((attend.month.done / attend.month.workDays) * 100)
    const isBelumD = detailMP.absenStatus === "belum"
    const isTelatD = detailMP.absenStatus === "terlambat"
    const stColD = isBelumD ? RED : isTelatD ? ORANGE : GREEN
    const shiftLabel = SHIFT_LABELS[selShift] ?? selShift
    const shiftHours =
      selShift === "pagi"
        ? "08:00 – 17:00"
        : selShift === "siang"
          ? "14:00 – 23:00"
          : "22:00 – 06:00"
    const startH = selShift === "pagi" ? 8 : selShift === "siang" ? 14 : 22
    const isOnTrack = yrPct >= 92

    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {/* Header with photo */}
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
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                overflow: "hidden",
                flexShrink: 0,
                border: `2px solid ${ORANGE}40`,
              }}
            >
              <img
                src={photoFromNuc(detailMP.nuc)}
                alt={detailMP.nama}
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
                  fontSize: 15,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {detailMP.nama}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span
                  style={{
                    color: JAB_CFG[detailMP.jabatan].bg,
                    fontWeight: 800,
                    fontSize: 10,
                  }}
                >
                  {detailMP.nuc}
                </span>
                <span style={{ color: T.textFaint, fontSize: 10 }}>
                  · {detailMP.jabatan}
                </span>
              </div>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  marginTop: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {detailMP.cabang} · {detailMP.project}
              </p>
            </div>
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Shift info card */}
          <div
            className="rounded-2xl px-4 py-3 mb-3"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {[
              { label: "Today Shift", value: shiftLabel },
              { label: "Shift Hours", value: shiftHours },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2 mb-1.5">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    fontWeight: 700,
                    width: 80,
                    flexShrink: 0,
                  }}
                >
                  {row.label}
                </span>
                <span style={{ color: T.text, fontSize: 11, fontWeight: 800 }}>
                  {row.value}
                </span>
              </div>
            ))}
            {detailMP.checkInTime &&
              (() => {
                const [hh2, mm2] = detailMP.checkInTime!.split(":").map(Number)
                const delta = startH * 60 - (hh2 * 60 + mm2)
                const tag =
                  delta > 0
                    ? `+${delta} min early`
                    : delta < 0
                      ? `${Math.abs(delta)} min late`
                      : "On time"
                const tagCol = delta >= 0 ? GREEN : RED
                return (
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 10,
                        fontWeight: 700,
                        width: 80,
                        flexShrink: 0,
                      }}
                    >
                      Check-in Time
                    </span>
                    <span
                      style={{ color: T.text, fontSize: 11, fontWeight: 800 }}
                    >
                      {detailMP.checkInTime}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        color: tagCol,
                        background: `${tagCol}15`,
                        padding: "1px 6px",
                        borderRadius: 8,
                      }}
                    >
                      {tag}
                    </span>
                  </div>
                )
              })()}
            {isBelumD && (
              <div className="flex items-center gap-2">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    fontWeight: 700,
                    width: 80,
                    flexShrink: 0,
                  }}
                >
                  Check-in Time
                </span>
                <span style={{ color: RED, fontSize: 11, fontWeight: 800 }}>
                  Not checked in
                </span>
              </div>
            )}
          </div>

          {/* Orange attendance circular card */}
          <div className="rounded-2xl p-4 mb-3" style={{ background: ORANGE }}>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Work Day Attendance · 2026
            </p>
            <div className="flex items-center">
              {/* Year gauge — clickable → history */}
              <button
                className="flex-1 flex flex-col items-center active:opacity-70 transition-all"
                onClick={() => {
                  setAttendHistOpen(true)
                  setAttendPhotoPopup(null)
                }}
              >
                <div style={{ position: "relative", width: 80, height: 80 }}>
                  <svg width={80} height={80} viewBox="0 0 80 80">
                    <circle
                      cx={40}
                      cy={40}
                      r={32}
                      fill="none"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth={6}
                    />
                    <circle
                      cx={40}
                      cy={40}
                      r={32}
                      fill="none"
                      stroke="white"
                      strokeWidth={6}
                      strokeDasharray={`${(2 * Math.PI * 32 * yrPct) / 100} ${2 * Math.PI * 32}`}
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        color: "white",
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {yrPct}%
                    </span>
                    <span
                      style={{
                        color: "rgba(255,255,255,0.7)",
                        fontSize: 7,
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      YEAR
                    </span>
                  </div>
                </div>
                <p
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                    marginTop: 8,
                  }}
                >
                  {attend.year.done}
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
                  of {attend.year.workDays} days
                </p>
              </button>
              {/* Divider */}
              <div
                style={{
                  width: 1,
                  height: 90,
                  background: "rgba(255,255,255,0.25)",
                  flexShrink: 0,
                }}
              />
              {/* Month gauge — clickable → history */}
              <button
                className="flex-1 flex flex-col items-center active:opacity-70 transition-all"
                onClick={() => {
                  setAttendHistOpen(true)
                  setAttendPhotoPopup(null)
                }}
              >
                <div style={{ position: "relative", width: 80, height: 80 }}>
                  <svg width={80} height={80} viewBox="0 0 80 80">
                    <circle
                      cx={40}
                      cy={40}
                      r={32}
                      fill="none"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth={6}
                    />
                    <circle
                      cx={40}
                      cy={40}
                      r={32}
                      fill="none"
                      stroke="white"
                      strokeWidth={6}
                      strokeDasharray={`${(2 * Math.PI * 32 * moPct) / 100} ${2 * Math.PI * 32}`}
                      strokeLinecap="round"
                      transform="rotate(-90 40 40)"
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        color: "white",
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {moPct}%
                    </span>
                    <span
                      style={{
                        color: "rgba(255,255,255,0.7)",
                        fontSize: 7,
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      MONTH
                    </span>
                  </div>
                </div>
                <p
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                    marginTop: 8,
                  }}
                >
                  {attend.month.done}
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
                  of {attend.month.workDays} · Sep
                </p>
              </button>
            </div>
          </div>

          {/* Stat rows card */}
          <div
            className="rounded-2xl overflow-hidden mb-3"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {/* Column headers */}
            <div
              className="flex items-center px-4 pt-2 pb-1 gap-3"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <div style={{ width: 28, flexShrink: 0 }} />
              <span style={{ flex: 1 }} />
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  minWidth: 40,
                  textAlign: "center",
                }}
              >
                Year
              </span>
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  minWidth: 44,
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
                className="flex items-center px-4 py-2 gap-3"
                style={{
                  borderBottom:
                    i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    flexShrink: 0,
                    width: 28,
                    textAlign: "center",
                  }}
                >
                  {row.icon}
                </span>
                <span
                  style={{
                    flex: 1,
                    color: T.text,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {row.label}
                </span>
                {/* Year value */}
                <div
                  className="flex flex-col items-center"
                  style={{ minWidth: 40 }}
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
                  <span style={{ color: T.textFaint, fontSize: 8 }}>year</span>
                </div>
                {/* Month value */}
                <div
                  className="flex flex-col items-center"
                  style={{ minWidth: 44 }}
                >
                  <span
                    style={{
                      color: row.mo > 0 ? row.color : T.text,
                      fontWeight: 900,
                      fontSize: 15,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {row.mo}
                  </span>
                  <span style={{ color: T.textFaint, fontSize: 8 }}>month</span>
                </div>
              </div>
            ))}
          </div>

          {/* On Track card */}
          <div
            className="rounded-2xl px-4 py-3 flex items-center gap-3"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: isOnTrack ? `${GREEN}18` : `${RED}18` }}
            >
              {isOnTrack ? (
                <CheckCircleRoundedIcon sx={{ fontSize: 18, color: GREEN }} />
              ) : (
                <AccessTimeRoundedIcon sx={{ fontSize: 18, color: RED }} />
              )}
            </div>
            <div>
              <p
                style={{
                  color: isOnTrack ? GREEN : RED,
                  fontWeight: 900,
                  fontSize: 12,
                  fontFamily: FPOP,
                }}
              >
                {isOnTrack ? "Attendance On Track" : "Attendance Below Target"}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {yrPct}% this year · Company target: 92%
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Project MP list ────────────────────────────────────────────────────────
  if (level === "project" && selProject) {
    const ps = getProjectStats(selProject)
    const projectPic = getProjectPic(selProject)
    const isCiputraWorld =
      selProject.toUpperCase() === "CIPUTRA WORLD JAKARTA ESTATE"
    const projectAllMp = HC_DATA.filter(
      (m) => m.project === selProject && m.status !== "resign",
    )
    const spvInProject =
      ps.list.find((m) => m.jabatan === "SPV" || m.jabatan === "Chief SPV") ||
      projectAllMp.find(
        (m) => m.jabatan === "SPV" || m.jabatan === "Chief SPV",
      ) || {
        nama: isCiputraWorld ? "FIRMANSAH" : "Budi Santoso",
        jabatan: "SPV" as const,
        checkInTime: isCiputraWorld ? "06:02" : "06:05",
        absenStatus: "hadir" as const,
        nuc: isCiputraWorld ? "1015204" : "JKT-0005",
      }

    const tlInProject =
      ps.list.find((m) => m.jabatan === "Team Leader") ||
      projectAllMp.find((m) => m.jabatan === "Team Leader") || {
        nama: isCiputraWorld ? "FIRMANSAH" : "Rudi Putra",
        jabatan: "Team Leader" as const,
        checkInTime: isCiputraWorld ? "06:02" : "06:14",
        absenStatus: "hadir" as const,
        nuc: isCiputraWorld ? "1015204" : "JKT-0011",
      }

    const schedStart =
      selShift === "pagi" ? "06:00" : selShift === "siang" ? "14:00" : "22:00"
    const getSupervisorStatus = (inTime?: string, status?: string) => {
      if (!inTime || status === "belum") {
        return {
          inTime: "--:--",
          isLate: false,
          diffMin: 0,
          badgeText: "Not In",
          badgeBg: `${RED}15`,
          badgeCol: RED,
        }
      }
      const [shH, shM] = schedStart.split(":").map(Number)
      const [inH, inM] = inTime.split(":").map(Number)
      const diff = inH * 60 + inM - (shH * 60 + shM)
      if (diff > 0) {
        return {
          inTime,
          isLate: true,
          diffMin: diff,
          badgeText: `${diff}m Late`,
          badgeBg: `${ORANGE}15`,
          badgeCol: ORANGE,
        }
      } else {
        return {
          inTime,
          isLate: false,
          diffMin: 0,
          badgeText: "On Time",
          badgeBg: `${GREEN}15`,
          badgeCol: GREEN,
        }
      }
    }
    const spvStatus = getSupervisorStatus(
      spvInProject.checkInTime,
      spvInProject.absenStatus,
    )
    const tlStatus = getSupervisorStatus(
      tlInProject.checkInTime,
      tlInProject.absenStatus,
    )

    const getAbsentDetails = (row: {
      date: string
      day: string
      planned: number
      realized: number
      absent: number
    }) => {
      const pool =
        projectAllMp.length > 0
          ? projectAllMp
          : [
              {
                nama: "Dina Hartono",
                nuc: "JKT-0062",
                jabatan: "Cleaner" as const,
                shift: "pagi" as const,
              },
              {
                nama: "Mulyadi Nugroho",
                nuc: "JKT-0009",
                jabatan: "CS Senior Cleaner" as const,
                shift: "siang" as const,
              },
              {
                nama: "Yuni Zaini",
                nuc: "JKT-0012",
                jabatan: "Operator" as const,
                shift: "malam" as const,
              },
              {
                nama: "Agus Pratama",
                nuc: "JKT-0121",
                jabatan: "Cleaner" as const,
                shift: "pagi" as const,
              },
              {
                nama: "Fitri Kusuma",
                nuc: "JKT-0002",
                jabatan: "Cleaner" as const,
                shift: "siang" as const,
              },
            ]

      const dayNum = parseInt(row.date.replace(/\D/g, "")) || 19
      const reasons = [
        "Unexcused Absence (No Show / Alpa)",
        "Sick Leave (Medical Certificate Pending)",
        "Personal Emergency Without Prior Notice",
        "Family Matter / Urgent Permit",
      ]
      const shiftHoursMap: Record<string, string> = {
        pagi: "06:00 – 14:00",
        siang: "14:00 – 22:00",
        malam: "22:00 – 06:00",
      }
      const shiftLabelMap: Record<string, string> = {
        pagi: "Morning",
        siang: "Afternoon",
        malam: "Night",
      }
      const shiftColorMap: Record<string, string> = {
        pagi: ORANGE,
        siang: BLUE,
        malam: PURPLE,
      }

      const members = []
      for (let i = 0; i < row.absent; i++) {
        const candidate = pool[(dayNum * 7 + i * 11) % pool.length]
        const sh = candidate.shift || (i === 0 ? "pagi" : "siang")
        members.push({
          name: candidate.nama,
          nuc: candidate.nuc,
          role: candidate.jabatan,
          shiftName: `Shift ${shiftLabelMap[sh] || "Morning"}`,
          shiftHours: shiftHoursMap[sh] || "06:00 – 14:00",
          shiftBadgeCol: shiftColorMap[sh] || ORANGE,
          reason: reasons[(dayNum + i) % reasons.length],
          status: "Not Checked In",
        })
      }

      return {
        date: row.date,
        day: row.day,
        planned: row.planned,
        realized: row.realized,
        absentCount: row.absent,
        absentMembers: members,
      }
    }

    const statusFiltered =
      mpFilter === "hadir"
        ? ps.list.filter((m) => m.absenStatus === "hadir")
        : mpFilter === "terlambat"
          ? ps.list.filter((m) => m.absenStatus === "terlambat")
          : mpFilter === "belum"
            ? ps.list.filter((m) => m.absenStatus === "belum")
            : ps.list

    const displayList = mpSearch.trim()
      ? statusFiltered.filter(
          (m) =>
            m.nama.toLowerCase().includes(mpSearch.toLowerCase()) ||
            m.nuc.toLowerCase().includes(mpSearch.toLowerCase()) ||
            m.jabatan.toLowerCase().includes(mpSearch.toLowerCase()),
        )
      : statusFiltered
    const pct = ps.total > 0 ? Math.round((ps.sudah / ps.total) * 100) : 0

    const shiftSummaryData = (["pagi", "siang", "malam"] as const).map((sh) => {
      const list = HC_DATA.filter(
        (m) => m.shift === sh && m.project === selProject && m.status !== "resign",
      )
      const hadir = list.filter((m) => m.absenStatus === "hadir").length
      const terlambat = list.filter((m) => m.absenStatus === "terlambat").length
      const belum = list.filter((m) => m.absenStatus === "belum").length
      const total = list.length
      const sudah = hadir + terlambat
      const shiftPct = total > 0 ? Math.round((sudah / total) * 100) : 0
      const hours =
        sh === "pagi"
          ? "06:00 – 14:00"
          : sh === "siang"
            ? "14:00 – 22:00"
            : "22:00 – 06:00"
      return {
        key: sh,
        label: `Shift ${SHIFT_LABELS[sh]}`,
        icon: SHIFT_ICONS_TXT[sh],
        color: SHIFT_COLORS[sh],
        hours,
        total,
        hadir,
        terlambat,
        belum,
        sudah,
        pct: shiftPct,
      }
    })

    const totalProjectMP = shiftSummaryData.reduce((acc, s) => acc + s.total, 0)
    const totalProjectSudah = shiftSummaryData.reduce((acc, s) => acc + s.sudah, 0)
    const totalProjectHadir = shiftSummaryData.reduce((acc, s) => acc + s.hadir, 0)
    const totalProjectLate = shiftSummaryData.reduce((acc, s) => acc + s.terlambat, 0)
    const totalProjectAbsent = shiftSummaryData.reduce((acc, s) => acc + s.belum, 0)
    const totalProjectPct =
      totalProjectMP > 0 ? Math.round((totalProjectSudah / totalProjectMP) * 100) : 0

    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={14} opacity={0.85} />
          <div className="px-4 pt-3 pb-2 flex items-center gap-3">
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
                  fontSize: 14,
                  fontFamily: FPOP,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {selProject}
              </p>
              <button
                onClick={() => setShowShiftMenu((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 mt-0.5 rounded-full active:scale-95 transition-all text-left"
                style={{
                  background: showShiftMenu ? `${shiftCol}20` : T.inputBg,
                  border: `1px solid ${
                    showShiftMenu ? shiftCol + "60" : T.cardBorder
                  }`,
                }}
              >
                <span
                  style={{ color: shiftCol, fontSize: 9.5, fontWeight: 800 }}
                >
                  {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} ·{" "}
                  {ps.total} MP
                </span>
                <span style={{ color: T.textFaint, fontSize: 8 }}>
                  {showShiftMenu ? "▲" : "▼"}
                </span>
              </button>
            </div>
            <button
              onClick={() => setScheduleSummaryOpen(true)}
              className="relative flex-shrink-0 active:scale-90 transition-all rounded-full p-0 cursor-pointer"
              style={{ width: 44, height: 44 }}
              title="Click to view all schedule summary"
            >
              <svg width={44} height={44} viewBox="0 0 44 44">
                <circle
                  cx={22}
                  cy={22}
                  r={18}
                  fill="none"
                  stroke={T.trackColor}
                  strokeWidth={4}
                />
                <circle
                  cx={22}
                  cy={22}
                  r={18}
                  fill="none"
                  stroke={shiftCol}
                  strokeWidth={4}
                  strokeDasharray={`${(2 * Math.PI * 18 * pct) / 100} ${2 * Math.PI * 18}`}
                  strokeLinecap="round"
                  transform="rotate(-90 22 22)"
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
                    color: shiftCol,
                    fontSize: 9,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {pct}%
                </span>
              </div>
            </button>
          </div>
          {/* ── Top 4 Main Menus: Visit Board | RKB | Attendance | Lost & Found ── */}
          <div className="px-4 pb-2.5">
            {/* Collapsible Mini Shift Switcher */}
            <AnimatePresence>
              {showShiftMenu && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-2"
                >
                  <div
                    className="p-1.5 rounded-xl"
                    style={{
                      background: T.inputBg,
                      border: `1px solid ${shiftCol}35`,
                    }}
                  >
                    <div className="flex items-center justify-between px-1 mb-1">
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                        }}
                      >
                        SELECT PROJECT SHIFT
                      </span>
                      <button
                        onClick={() => setShowShiftMenu(false)}
                        className="flex items-center gap-0.5 text-[8px] font-bold px-1.5 py-0.5 rounded active:scale-95"
                        style={{
                          background: T.card,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        <span>▲</span> Minimize
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {(["pagi", "siang", "malam"] as const).map((sh) => {
                        const isSel = selShift === sh
                        const sCol = SHIFT_COLORS[sh]
                        const count = HC_DATA.filter(
                          (m) =>
                            m.shift === sh &&
                            m.project === selProject &&
                            m.status !== "resign",
                        ).length
                        return (
                          <button
                            key={sh}
                            onClick={() => setSelShift(sh)}
                            className="flex flex-col items-center py-1.5 px-1 rounded-lg transition-all active:scale-95"
                            style={{
                              background: isSel ? sCol : T.card,
                              color: isSel ? "white" : T.text,
                              boxShadow: isSel ? `0 2px 6px ${sCol}40` : "none",
                              border: `1px solid ${
                                isSel ? sCol : T.cardBorder
                              }`,
                            }}
                          >
                            <span style={{ fontSize: 11 }}>
                              {SHIFT_ICONS_TXT[sh]}
                            </span>
                            <span
                              style={{
                                fontSize: 8.5,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              Shift {SHIFT_LABELS[sh]}
                            </span>
                            <span
                              style={{
                                fontSize: 7.5,
                                color: isSel ? "white" : T.textFaint,
                                opacity: isSel ? 0.9 : 0.7,
                              }}
                            >
                              {count} MP
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className="grid grid-cols-4 gap-1 p-1 rounded-xl mb-2"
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
                {
                  key: "lostfound" as const,
                  label: "Lost & Found",
                  Icon: Inventory2RoundedIcon,
                },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => setProjectSection(item.key)}
                  className="flex items-center justify-center gap-1 py-1.5 rounded-lg transition-all active:scale-95"
                  style={{
                    background:
                      projectSection === item.key ? ORANGE : "transparent",
                    color: projectSection === item.key ? "white" : T.textFaint,
                  }}
                >
                  <item.Icon sx={{ fontSize: 11 }} />
                  <span
                    style={{
                      fontSize: 8,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Subtabs for Attendance: Planned vs Realization | Manpower Attendance */}
            {projectSection === "attendance" && (
              <div className="grid grid-cols-2 gap-2 mb-2">
                {[
                  {
                    key: "planned" as const,
                    label: "Planned vs Realization",
                    Icon: AssignmentTurnedInRoundedIcon,
                  },
                  {
                    key: "manpower" as const,
                    label: "Manpower Attendance",
                    Icon: Groups2RoundedIcon,
                  },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setAttendanceSubtab(item.key)}
                    className="flex items-center justify-center gap-1.5 rounded-xl py-2 transition-all active:scale-95"
                    style={{
                      background:
                        attendanceSubtab === item.key ? `${BLUE}14` : T.inputBg,
                      border: `1px solid ${
                        attendanceSubtab === item.key
                          ? BLUE + "35"
                          : T.cardBorder
                      }`,
                      color:
                        attendanceSubtab === item.key ? BLUE : T.textFaint,
                    }}
                  >
                    <item.Icon sx={{ fontSize: 13 }} />
                    <span style={{ fontSize: 8.5, fontWeight: 900 }}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Filter tabs & Search (only in attendance -> manpower) */}
            {projectSection === "attendance" && attendanceSubtab === "manpower" && (
              <div className="flex flex-col gap-2">
                <div
                  className="flex items-center gap-2 rounded-xl px-2.5 py-1.5"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <SearchRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                  <input
                    value={mpSearch}
                    onChange={(e) => setMpSearch(e.target.value)}
                    placeholder="Search manpower by name or NUC..."
                    className="flex-1 bg-transparent outline-none"
                    style={{ color: T.text, fontSize: 11, fontFamily: FJAK }}
                  />
                  {mpSearch && (
                    <button
                      onClick={() => setMpSearch("")}
                      className="w-4 h-4 rounded-full flex items-center justify-center transition-all active:scale-90"
                      style={{
                        background: `${T.textFaint}25`,
                        color: T.textSub,
                        fontSize: 10,
                        lineHeight: 1,
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
                <div className="flex gap-1.5">
                  {[
                    {
                      key: "semua" as const,
                      label: "All",
                      count: ps.total,
                      color: T.textSub,
                    },
                    {
                      key: "hadir" as const,
                      label: "Present",
                      count: ps.hadir,
                      color: GREEN,
                    },
                    {
                      key: "terlambat" as const,
                      label: "Late",
                      count: ps.terlambat,
                      color: ORANGE,
                    },
                    {
                      key: "belum" as const,
                      label: "Not In",
                      count: ps.belum,
                      color: RED,
                    },
                  ].map((f) => {
                    const isActive = mpFilter === f.key
                    return (
                      <button
                        key={f.key}
                        onClick={() => setMpFilter(f.key)}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full active:scale-95 transition-all"
                        style={
                          isActive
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
                            color: isActive ? "white" : f.color,
                            fontWeight: 900,
                            fontSize: 10,
                            fontFamily: FPOP,
                          }}
                        >
                          {f.count}
                        </span>
                        <span
                          style={{
                            color: isActive ? "white" : T.textFaint,
                            fontSize: 9,
                          }}
                        >
                          {f.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
          <div style={{ height: 1, background: T.divider }} />
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          {projectSection === "attendance" && attendanceSubtab === "manpower" && (
            <>
              {/* ── Project Management & Leader List Card (Ultra-Slim) ── */}
          <div
            className="rounded-xl p-2 mb-2"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {/* ── SECTION 1: Project Management ── */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1">
                  <ManageAccountsRoundedIcon
                    sx={{ fontSize: 11, color: ORANGE }}
                  />
                  <span
                    style={{
                      color: T.text,
                      fontSize: 9,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    Project Management
                  </span>
                </div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 7,
                    fontWeight: 700,
                  }}
                >
                  Direct Contact
                </span>
              </div>

              {/* Management List Items */}
              <div className="flex flex-col gap-1">
                {/* GM Item */}
                <div
                  className="px-1.5 py-1 rounded-md flex items-center justify-between gap-1"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div
                      className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${ORANGE}15`,
                        color: ORANGE,
                        fontWeight: 900,
                        fontSize: 7,
                        fontFamily: FPOP,
                      }}
                    >
                      GM
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 leading-tight">
                        <p
                          className="truncate"
                          style={{
                            color: T.text,
                            fontSize: 9.5,
                            fontWeight: 800,
                            fontFamily: FPOP,
                          }}
                        >
                          {projectPic.gm.name}
                        </p>
                        <span style={{ color: T.textFaint, fontSize: 7 }}>
                          · General Manager
                        </span>
                      </div>
                      <div className="flex items-center gap-1 leading-none mt-0.5">
                        <span
                          style={{
                            color: T.textSub,
                            fontSize: 7.5,
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <ScheduleRoundedIcon sx={{ fontSize: 8, color: ORANGE }} />
                          Last Visit:{" "}
                          <strong style={{ color: T.text, fontWeight: 700 }}>
                            {projectPic.gm.lastVisit}
                          </strong>
                        </span>
                        <span
                          className="px-1 py-0.2 rounded"
                          style={{
                            background: `${ORANGE}15`,
                            color: ORANGE,
                            fontSize: 6.5,
                            fontWeight: 800,
                          }}
                        >
                          {projectPic.gm.lastVisitNote || "Routine Visit"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/62${projectPic.gm.phone
                      .replace(/\D+/g, "")
                      .replace(/^0/, "")}?text=${encodeURIComponent(
                      `Hello Mr. ${projectPic.gm.name}, regarding attendance & operations for project ${selProject}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-0.5 py-0.5 px-1.5 rounded active:scale-95 transition-all flex-shrink-0"
                    style={{
                      background: "#25D36615",
                      border: "1px solid #25D36640",
                      color: "#16A34A",
                    }}
                  >
                    <WhatsAppIcon sx={{ fontSize: 9.5, color: "#25D366" }} />
                    <span style={{ fontSize: 7, fontWeight: 800 }}>WhatsApp</span>
                  </a>
                </div>

                {/* FM Item */}
                <div
                  className="px-1.5 py-1 rounded-md flex items-center justify-between gap-1"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div
                      className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${BLUE}15`,
                        color: BLUE,
                        fontWeight: 900,
                        fontSize: 7,
                        fontFamily: FPOP,
                      }}
                    >
                      FM
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 leading-tight">
                        <p
                          className="truncate"
                          style={{
                            color: T.text,
                            fontSize: 9.5,
                            fontWeight: 800,
                            fontFamily: FPOP,
                          }}
                        >
                          {projectPic.fm.name}
                        </p>
                        <span style={{ color: T.textFaint, fontSize: 7 }}>
                          · Field Manager
                        </span>
                      </div>
                      <div className="flex items-center gap-1 leading-none mt-0.5">
                        <span
                          style={{
                            color: T.textSub,
                            fontSize: 7.5,
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <ScheduleRoundedIcon sx={{ fontSize: 8, color: BLUE }} />
                          Last Visit:{" "}
                          <strong style={{ color: T.text, fontWeight: 700 }}>
                            {projectPic.fm.lastVisit}
                          </strong>
                        </span>
                        <span
                          className="px-1 py-0.2 rounded"
                          style={{
                            background: `${BLUE}15`,
                            color: BLUE,
                            fontSize: 6.5,
                            fontWeight: 800,
                          }}
                        >
                          {projectPic.fm.lastVisitNote || "Field Inspection"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/62${projectPic.fm.phone
                      .replace(/\D+/g, "")
                      .replace(/^0/, "")}?text=${encodeURIComponent(
                      `Hello Mr. ${projectPic.fm.name}, regarding attendance & operations for project ${selProject}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-0.5 py-0.5 px-1.5 rounded active:scale-95 transition-all flex-shrink-0"
                    style={{
                      background: "#25D36615",
                      border: "1px solid #25D36640",
                      color: "#16A34A",
                    }}
                  >
                    <WhatsAppIcon sx={{ fontSize: 9.5, color: "#25D366" }} />
                    <span style={{ fontSize: 7, fontWeight: 800 }}>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: T.divider }} className="my-1.5" />

            {/* ── SECTION 2: Leader ── */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1">
                  <AssignmentTurnedInRoundedIcon
                    sx={{ fontSize: 11, color: TEAL }}
                  />
                  <span
                    style={{
                      color: T.text,
                      fontSize: 9,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    Leader
                  </span>
                </div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 7,
                    fontWeight: 700,
                  }}
                >
                  Schedule & Check-in
                </span>
              </div>

              {/* Leader List Items */}
              <div className="flex flex-col gap-1">
                {isCiputraWorld ? (
                  CIPUTRA_WORLD_PENGAWAS.map((pengawas) => {
                    const matchedMp = projectAllMp.find(
                      (m) =>
                        m.nuc === pengawas.nuc || m.nama === pengawas.nama,
                    )
                    return (
                      <div
                        key={pengawas.nuc}
                        onClick={() => matchedMp && setDetailMP(matchedMp)}
                        className="px-1.5 py-1 rounded-md flex items-center justify-between gap-1 cursor-pointer active:opacity-75 transition-all"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <div
                            className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                            style={{
                              background: `${PURPLE}15`,
                              color: PURPLE,
                              fontWeight: 900,
                              fontSize: 6.5,
                              fontFamily: FPOP,
                            }}
                          >
                            TL
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 leading-tight">
                              <p
                                className="truncate"
                                style={{
                                  color: T.text,
                                  fontSize: 9.5,
                                  fontWeight: 800,
                                  fontFamily: FPOP,
                                }}
                              >
                                {pengawas.nama}
                              </p>
                              <span style={{ color: T.textFaint, fontSize: 7 }}>
                                · {pengawas.roleLabel}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 leading-none mt-0.5">
                              <span
                                style={{
                                  color: T.textSub,
                                  fontSize: 7.5,
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 2,
                                }}
                              >
                                <ScheduleRoundedIcon
                                  sx={{ fontSize: 8, color: PURPLE }}
                                />
                                {pengawas.nuc} · {pengawas.shiftCode} (
                                <strong style={{ color: T.text, fontWeight: 700 }}>
                                  {pengawas.schedule}
                                </strong>
                                )
                              </span>
                              <span
                                className="px-1 py-0.2 rounded"
                                style={{
                                  background: pengawas.isLate
                                    ? `${ORANGE}15`
                                    : `${GREEN}15`,
                                  color: pengawas.isLate ? ORANGE : GREEN,
                                  fontSize: 6.5,
                                  fontWeight: 800,
                                }}
                              >
                                {pengawas.statusLabel}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-end flex-shrink-0 leading-tight">
                          <div
                            className="flex items-center gap-0.5 px-1.5 py-0.5 rounded"
                            style={{
                              background: `${GREEN}15`,
                              color: GREEN,
                            }}
                          >
                            <AccessTimeRoundedIcon sx={{ fontSize: 8 }} />
                            <span
                              style={{
                                fontSize: 8.5,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              {pengawas.checkInTime}
                            </span>
                          </div>
                          <span
                            style={{
                              color: T.textFaint,
                              fontSize: 6.5,
                              fontWeight: 700,
                            }}
                          >
                            Check-in
                          </span>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <>
                    {/* 1. Team Leader Item */}
                    <div
                      className="px-1.5 py-1 rounded-md flex items-center justify-between gap-1"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                          style={{
                            background: `${PURPLE}15`,
                            color: PURPLE,
                            fontWeight: 900,
                            fontSize: 6.5,
                            fontFamily: FPOP,
                          }}
                        >
                          TL
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 leading-tight">
                            <p
                              className="truncate"
                              style={{
                                color: T.text,
                                fontSize: 9.5,
                                fontWeight: 800,
                                fontFamily: FPOP,
                              }}
                            >
                              {tlInProject.nama}
                            </p>
                            <span style={{ color: T.textFaint, fontSize: 7 }}>
                              · Team Leader
                            </span>
                          </div>
                          <div className="flex items-center gap-1 leading-none mt-0.5">
                            <span
                              style={{
                                color: T.textSub,
                                fontSize: 7.5,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                              }}
                            >
                              <ScheduleRoundedIcon sx={{ fontSize: 8, color: PURPLE }} />
                              Schedule:{" "}
                              <strong style={{ color: T.text, fontWeight: 700 }}>
                                {schedStart}
                              </strong>
                            </span>
                            <span
                              className="px-1 py-0.2 rounded"
                              style={{
                                background: tlStatus.badgeBg,
                                color: tlStatus.badgeCol,
                                fontSize: 6.5,
                                fontWeight: 800,
                              }}
                            >
                              {tlStatus.badgeText}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end flex-shrink-0 leading-tight">
                        <div
                          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded"
                          style={{
                            background: tlInProject.checkInTime ? `${GREEN}15` : `${RED}15`,
                            color: tlInProject.checkInTime ? GREEN : RED,
                          }}
                        >
                          <AccessTimeRoundedIcon sx={{ fontSize: 8 }} />
                          <span style={{ fontSize: 8.5, fontWeight: 900, fontFamily: FPOP }}>
                            {tlInProject.checkInTime || "--:--"}
                          </span>
                        </div>
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 6.5,
                            fontWeight: 700,
                          }}
                        >
                          Check-in
                        </span>
                      </div>
                    </div>

                    {/* 2. Supervisor Item */}
                    <div
                      className="px-1.5 py-1 rounded-md flex items-center justify-between gap-1"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                          style={{
                            background: `${TEAL}15`,
                            color: TEAL,
                            fontWeight: 900,
                            fontSize: 6.5,
                            fontFamily: FPOP,
                          }}
                        >
                          SPV
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 leading-tight">
                            <p
                              className="truncate"
                              style={{
                                color: T.text,
                                fontSize: 9.5,
                                fontWeight: 800,
                                fontFamily: FPOP,
                              }}
                            >
                              {spvInProject.nama}
                            </p>
                            <span style={{ color: T.textFaint, fontSize: 7 }}>
                              · Supervisor
                            </span>
                          </div>
                          <div className="flex items-center gap-1 leading-none mt-0.5">
                            <span
                              style={{
                                color: T.textSub,
                                fontSize: 7.5,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                              }}
                            >
                              <ScheduleRoundedIcon sx={{ fontSize: 8, color: TEAL }} />
                              Schedule:{" "}
                              <strong style={{ color: T.text, fontWeight: 700 }}>
                                {schedStart}
                              </strong>
                            </span>
                            <span
                              className="px-1 py-0.2 rounded"
                              style={{
                                background: spvStatus.badgeBg,
                                color: spvStatus.badgeCol,
                                fontSize: 6.5,
                                fontWeight: 800,
                              }}
                            >
                              {spvStatus.badgeText}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end flex-shrink-0 leading-tight">
                        <div
                          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded"
                          style={{
                            background: spvInProject.checkInTime ? `${GREEN}15` : `${RED}15`,
                            color: spvInProject.checkInTime ? GREEN : RED,
                          }}
                        >
                          <AccessTimeRoundedIcon sx={{ fontSize: 8 }} />
                          <span style={{ fontSize: 8.5, fontWeight: 900, fontFamily: FPOP }}>
                            {spvInProject.checkInTime || "--:--"}
                          </span>
                        </div>
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 6.5,
                            fontWeight: 700,
                          }}
                        >
                          Check-in
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {displayList.map((m, idx) => {
              const isBelum = m.absenStatus === "belum"
              const isTelat = m.absenStatus === "terlambat"
              const rowColor = isBelum ? RED : isTelat ? ORANGE : GREEN
              return (
                <button
                  key={m.nuc}
                  onClick={() => setDetailMP(m)}
                  className="w-full flex items-center gap-2 px-3 text-left active:opacity-60 transition-all"
                  style={{
                    paddingTop: 8,
                    paddingBottom: 8,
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
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      overflow: "hidden",
                      flexShrink: 0,
                      border: `1.5px solid ${rowColor}40`,
                    }}
                  >
                    <img
                      src={photoFromNuc(m.nuc)}
                      alt={m.nama}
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
                        fontSize: 12,
                        fontFamily: FPOP,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {m.nama}
                    </p>
                    <div className="flex items-center gap-1">
                      <JabTag jabatan={m.jabatan} />
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {m.nuc}
                      </span>
                    </div>
                  </div>
                  {/* Time pills */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <div
                      className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                      style={{ background: `${rowColor}15` }}
                    >
                      {isBelum && (
                        <FingerprintRoundedIcon
                          sx={{ fontSize: 9, color: RED }}
                        />
                      )}
                      {isTelat && (
                        <AccessTimeRoundedIcon
                          sx={{ fontSize: 9, color: ORANGE }}
                        />
                      )}
                      {!isBelum && !isTelat && (
                        <CheckCircleRoundedIcon
                          sx={{ fontSize: 9, color: GREEN }}
                        />
                      )}
                      <span
                        style={{
                          color: rowColor,
                          fontSize: 8.5,
                          fontWeight: 900,
                        }}
                      >
                        {isBelum ? "Not In" : m.checkInTime}
                      </span>
                    </div>
                    {!isBelum && m.checkOutTime && (
                      <div
                        className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                        style={{ background: `${RED}15` }}
                      >
                        <LogoutRoundedIcon sx={{ fontSize: 9, color: RED }} />
                        <span
                          style={{ color: RED, fontSize: 8.5, fontWeight: 900 }}
                        >
                          {m.checkOutTime}
                        </span>
                      </div>
                    )}
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 12, color: T.textFaint }}
                  />
                </button>
              )
            })}
          </div>
            </>
          )}

          {/* ═══════════════════════════════════════════════════════════════════ */}
          {/* SECTION 2: ATTENDANCE -> PLANNED VS REALIZATION (English)         */}
          {/* ═══════════════════════════════════════════════════════════════════ */}
          {projectSection === "attendance" && attendanceSubtab === "planned" && (
            <div className="space-y-3">
              {/* Overall Month-to-Date Summary Card */}
              <div
                className="p-3.5 rounded-2xl"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <AssignmentTurnedInRoundedIcon
                        sx={{ fontSize: 14, color: ORANGE }}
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
                        94.7%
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
                      Month-to-Date: 530 of 560 shifts realized (November 2026)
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
                      560
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 7, marginTop: 1 }}>
                      Schedule
                    </p>
                  </div>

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
                      530
                    </p>
                    <p style={{ color: GREEN, fontSize: 7, marginTop: 1, fontWeight: 700 }}>
                      Present
                    </p>
                  </div>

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
                      30
                    </p>
                    <p style={{ color: RED, fontSize: 7, marginTop: 1, fontWeight: 700 }}>
                      Not In
                    </p>
                  </div>
                </div>
              </div>

              {/* Daily Planned vs Realization List (English) */}
              <div
                className="rounded-2xl p-3.5"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4
                      style={{
                        color: T.text,
                        fontSize: 11,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Daily Attendance History
                    </h4>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>
                      Planned Schedule vs Realization (November 2026)
                    </p>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full"
                    style={{
                      background: `${ORANGE}15`,
                      color: ORANGE,
                      fontSize: 8,
                      fontWeight: 800,
                    }}
                  >
                    November 2026
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { date: "19 Nov 2026", day: "Today", planned: 19, realized: 18, absent: 1 },
                    { date: "18 Nov 2026", day: "Yesterday", planned: 19, realized: 19, absent: 0 },
                    { date: "17 Nov 2026", day: "Sunday", planned: 19, realized: 18, absent: 1 },
                    { date: "16 Nov 2026", day: "Saturday", planned: 19, realized: 17, absent: 2 },
                    { date: "15 Nov 2026", day: "Friday", planned: 19, realized: 19, absent: 0 },
                    { date: "14 Nov 2026", day: "Thursday", planned: 19, realized: 19, absent: 0 },
                    { date: "13 Nov 2026", day: "Wednesday", planned: 19, realized: 18, absent: 1 },
                    { date: "12 Nov 2026", day: "Tuesday", planned: 19, realized: 19, absent: 0 },
                    { date: "11 Nov 2026", day: "Monday", planned: 19, realized: 18, absent: 1 },
                    { date: "10 Nov 2026", day: "Sunday", planned: 19, realized: 17, absent: 2 },
                  ].map((row, idx) => {
                    const rate = Math.round((row.realized / row.planned) * 100);
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          if (row.absent > 0) {
                            setAbsentPopupItem(getAbsentDetails(row))
                          }
                        }}
                        className={`p-2.5 rounded-xl flex items-center justify-between transition-all ${
                          row.absent > 0 ? "cursor-pointer active:opacity-85" : ""
                        }`}
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${
                            row.absent > 0 ? `${RED}25` : T.cardBorder
                          }`,
                        }}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              style={{
                                color: T.text,
                                fontSize: 10,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              {row.date}
                            </span>
                            <span
                              className="px-1.5 py-0.2 rounded"
                              style={{
                                background: idx === 0 ? `${GREEN}15` : `${T.textFaint}15`,
                                color: idx === 0 ? GREEN : T.textFaint,
                                fontSize: 7,
                                fontWeight: 800,
                              }}
                            >
                              {row.day}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span style={{ color: T.textSub, fontSize: 8 }}>
                              Planned: <strong style={{ color: BLUE }}>{row.planned}</strong>
                            </span>
                            <span style={{ color: T.textSub, fontSize: 8 }}>
                              Realized: <strong style={{ color: GREEN }}>{row.realized}</strong>
                            </span>
                            {row.absent > 0 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setAbsentPopupItem(getAbsentDetails(row))
                                }}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full active:scale-95 transition-all cursor-pointer"
                                style={{
                                  background: `${RED}18`,
                                  border: `1px solid ${RED}35`,
                                  color: RED,
                                }}
                                title="Click to view absent manpower and missed shift"
                              >
                                <span style={{ fontSize: 8, fontWeight: 900 }}>
                                  {row.absent} Absent
                                </span>
                                <ChevronRightRoundedIcon sx={{ fontSize: 9, color: RED }} />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span
                            className="px-2 py-0.5 rounded-full"
                            style={{
                              background: rate >= 95 ? `${GREEN}15` : `${ORANGE}15`,
                              color: rate >= 95 ? GREEN : ORANGE,
                              fontSize: 9,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {rate}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════════ */}
          {/* SECTION 3: RKB (Periodic Task Summary - November 2026)             */}
          {/* ═══════════════════════════════════════════════════════════════════ */}
          {projectSection === "rkb" && (
            <div className="space-y-3">
              {/* RKB Summary Card */}
              <div
                className="p-3.5 rounded-2xl"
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
                      01070113 · JAKARTA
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
                    54.57%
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
                  {selProject}
                </h3>

                <p style={{ color: T.textFaint, fontSize: 8.5, marginBottom: 8 }}>
                  Planned this month: 383 tasks · Completed: 209 tasks
                </p>

                {/* Progress bar */}
                <div
                  className="rounded-full overflow-hidden mb-3.5"
                  style={{ height: 5, background: T.trackColor || "#F1F5F9" }}
                >
                  <div
                    style={{
                      width: "54.57%",
                      height: "100%",
                      background: "linear-gradient(90deg, #F37021 0%, #EA580C 100%)",
                      borderRadius: 9999,
                    }}
                  />
                </div>

                {/* Monthly & Weekly Gauges */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="p-2.5 rounded-xl text-center"
                    style={{
                      background: T.inputBg,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <p
                      style={{
                        color: PURPLE,
                        fontSize: 14,
                        fontWeight: 900,
                        fontFamily: FPOP,
                        lineHeight: 1.1,
                      }}
                    >
                      54.57%
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
                      Monthly (209/383)
                    </p>
                  </div>
                  <div
                    className="p-2.5 rounded-xl text-center"
                    style={{
                      background: T.inputBg,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <p
                      style={{
                        color: BLUE,
                        fontSize: 14,
                        fontWeight: 900,
                        fontFamily: FPOP,
                        lineHeight: 1.1,
                      }}
                    >
                      35.23%
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
                      Weekly (31/88)
                    </p>
                  </div>
                </div>
              </div>

              {/* Calendar Grid November 2026 */}
              <div
                className="p-3.5 rounded-2xl"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span style={{ color: T.text, fontSize: 10, fontWeight: 900, fontFamily: FPOP }}>
                    November 2026 Calendar
                  </span>
                  <div className="flex items-center gap-2 text-[7px]">
                    <span style={{ color: GREEN, fontWeight: 700 }}>● Completed</span>
                    <span style={{ color: ORANGE, fontWeight: 700 }}>● Partial</span>
                    <span style={{ color: RED, fontWeight: 700 }}>● Not Done</span>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
                    <span key={i} style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}>
                      {d}
                    </span>
                  ))}
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                    const statusDot =
                      day <= 15
                        ? GREEN
                        : day <= 18
                          ? ORANGE
                          : RED;
                    const isToday = day === 19;
                    return (
                      <div
                        key={day}
                        className="py-1 rounded flex flex-col items-center justify-center"
                        style={{
                          background: isToday ? `${ORANGE}15` : "transparent",
                          border: isToday ? `1px solid ${ORANGE}40` : "none",
                        }}
                      >
                        <span style={{ color: isToday ? ORANGE : T.text, fontSize: 8, fontWeight: isToday ? 900 : 700 }}>
                          {day}
                        </span>
                        <div
                          style={{
                            width: 3.5,
                            height: 3.5,
                            borderRadius: "50%",
                            background: statusDot,
                            marginTop: 1,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Daily Work Checklist */}
              <div
                className="p-3.5 rounded-2xl"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <h4 style={{ color: T.text, fontSize: 11, fontWeight: 900, fontFamily: FPOP }}>
                    Daily Work — 18 November 2026
                  </h4>
                  <span
                    className="px-2 py-0.5 rounded-full"
                    style={{ background: "#FEF3C7", color: "#D97706", fontSize: 7.5, fontWeight: 800 }}
                  >
                    0/100 completed
                  </span>
                </div>

                <div className="space-y-1.5">
                  {[
                    "LANTAI KORIDOR LIFT PASSENGER B1",
                    "SMOKING ROOM",
                    "SIGNAGE BANNER DAN GANTUNG B2",
                    "PILAR BASEMENT (ACTION PLAN)",
                    "LANTAI STUDY ROOM",
                    "LANTAI RUBBER BBQ",
                    "LANTAI 8",
                    "LANTAI 7",
                    "RUANG POMPA",
                    "CEILING B2",
                  ].map((taskName, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-xl flex items-center justify-between"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${RED}15`, color: RED, fontSize: 9, fontWeight: 900 }}
                        >
                          ✕
                        </div>
                        <div className="min-w-0">
                          <p className="truncate" style={{ color: T.text, fontSize: 9, fontWeight: 800, fontFamily: FPOP }}>
                            {taskName}
                          </p>
                          <span style={{ color: T.textFaint, fontSize: 7 }}>ALL AREA</span>
                        </div>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-md flex-shrink-0"
                        style={{ background: `${RED}15`, color: RED, fontSize: 7.5, fontWeight: 800 }}
                      >
                        Pending
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════════ */}
          {/* SECTION 4: VISIT BOARD (Management Visits Summary)                 */}
          {/* ═══════════════════════════════════════════════════════════════════ */}
          {projectSection === "visit" && (() => {
            const activeMonthObj =
              VISIT_MONTHS.find((m) => m.key === selectedVisitMonth) ||
              VISIT_MONTHS[VISIT_MONTHS.length - 1]
            const rawVisits: MgmtVisitRecord[] =
              mgmtVisitFilter === "all"
                ? [...VISIT_MONTHS]
                    .reverse()
                    .flatMap((m) => MGMT_VISITS_BY_MONTH[m.key] || [])
                : MGMT_VISITS_BY_MONTH[selectedVisitMonth] || []
            const displayedVisits: MgmtVisitRecord[] = rawVisits.map((v) =>
              isCiputraWorld && v.role === "FM" && v.name === "ALPIAN"
                ? { ...v, name: projectPic.fm.name }
                : v,
            )

            return (
              <div className="space-y-3">
                {/* Hero Summary Card */}
                <div
                  className="p-3.5 rounded-2xl"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${ORANGE}15` }}
                    >
                      <AssignmentTurnedInRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                    </div>
                    <div>
                      <span style={{ color: T.textFaint, fontSize: 8, fontWeight: 800, textTransform: "uppercase" }}>
                        TOTAL PROJECT VISITS
                      </span>
                      <h3 style={{ color: T.text, fontSize: 18, fontWeight: 900, fontFamily: FPOP, lineHeight: 1 }}>
                        141 <span style={{ fontSize: 11, fontWeight: 700, color: T.textSub }}>Visits</span>
                      </h3>
                    </div>
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 7.5, marginBottom: 10 }}>
                    From project start until today (November 2026)
                  </p>

                  {/* 2 Toggle Cards: Yearly & Monthly */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      onClick={() => setMgmtVisitFilter("all")}
                      className="p-2.5 rounded-xl text-left transition-all active:scale-95"
                      style={{
                        background: mgmtVisitFilter === "all" ? `${ORANGE}15` : T.inputBg,
                        border: `1.5px solid ${mgmtVisitFilter === "all" ? ORANGE : T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 800 }}>
                          Yearly (2026)
                        </span>
                        {mgmtVisitFilter === "all" && (
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: ORANGE }} />
                        )}
                      </div>
                      <p style={{ color: mgmtVisitFilter === "all" ? ORANGE : T.text, fontSize: 13, fontWeight: 900, fontFamily: FPOP }}>
                        46 <span style={{ fontSize: 8.5, fontWeight: 700 }}>visits</span>
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 6.5, marginTop: 2 }}>
                        Year-to-date total
                      </p>
                    </button>

                    <button
                      onClick={() => setMgmtVisitFilter("monthly")}
                      className="p-2.5 rounded-xl text-left transition-all active:scale-95"
                      style={{
                        background: mgmtVisitFilter === "monthly" ? `${ORANGE}15` : T.inputBg,
                        border: `1.5px solid ${mgmtVisitFilter === "monthly" ? ORANGE : T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 800 }}>
                          Monthly ({activeMonthObj.key})
                        </span>
                        {mgmtVisitFilter === "monthly" && (
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: ORANGE }} />
                        )}
                      </div>
                      <p style={{ color: mgmtVisitFilter === "monthly" ? ORANGE : T.text, fontSize: 13, fontWeight: 900, fontFamily: FPOP }}>
                        {activeMonthObj.count} <span style={{ fontSize: 8.5, fontWeight: 700 }}>visits</span>
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 6.5, marginTop: 2 }}>
                        Click a month below to view
                      </p>
                    </button>
                  </div>

                  {/* Monthly Distribution 2026 */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span style={{ color: T.textSub, fontSize: 8.5, fontWeight: 800 }}>
                        Monthly Distribution — 2026
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                        46 Total
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 text-center">
                      {VISIT_MONTHS.map((mo) => {
                        const isSelected =
                          mgmtVisitFilter === "monthly" && selectedVisitMonth === mo.key
                        return (
                          <button
                            key={mo.key}
                            type="button"
                            onClick={() => {
                              setSelectedVisitMonth(mo.key)
                              setMgmtVisitFilter("monthly")
                            }}
                            className="p-1.5 rounded-lg transition-all active:scale-95 cursor-pointer"
                            style={{
                              background: isSelected ? `${ORANGE}15` : T.inputBg,
                              border: `1.5px solid ${isSelected ? ORANGE : T.cardBorder}`,
                            }}
                          >
                            <p
                              style={{
                                color: isSelected ? ORANGE : T.textFaint,
                                fontSize: 7,
                                fontWeight: isSelected ? 800 : 600,
                              }}
                            >
                              {mo.key}
                            </p>
                            <p
                              style={{
                                color: isSelected ? ORANGE : T.text,
                                fontSize: 10,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              {mo.count}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* List of Visits */}
                <div
                  className="p-3.5 rounded-2xl"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <h4 style={{ color: T.text, fontSize: 11, fontWeight: 900, fontFamily: FPOP }}>
                      {mgmtVisitFilter === "all"
                        ? "Management Visit List — All 2026"
                        : `Management Visit List — ${activeMonthObj.full} 2026`}
                    </h4>
                    <span style={{ color: T.textFaint, fontSize: 7.5 }}>
                      {displayedVisits.length} Visits
                    </span>
                  </div>

                  <div className="space-y-2">
                    {displayedVisits.map((v, vi) => (
                      <button
                        key={`${v.date}-${v.name}-${vi}`}
                        type="button"
                        onClick={() =>
                          setSelectedVisitorPopup({
                            name: v.name,
                            role: v.role,
                            clickedDate: v.date,
                          })
                        }
                        className="w-full text-left p-2.5 rounded-xl flex items-center justify-between transition-all active:scale-[0.98] cursor-pointer hover:opacity-90"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p style={{ color: T.text, fontSize: 10, fontWeight: 900, fontFamily: FPOP }}>
                              {v.name}
                            </p>
                            <span
                              className="px-1.5 py-0.2 rounded text-[7px] font-black"
                              style={{ background: `${ORANGE}15`, color: ORANGE }}
                            >
                              {v.role}
                            </span>
                            <span
                              className="px-1.5 py-0.2 rounded text-[7px] font-black"
                              style={{ background: `${v.typeCol}15`, color: v.typeCol }}
                            >
                              {v.type}
                            </span>
                          </div>
                          <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 2 }}>
                            {v.date} · Check-in: {v.in} · Check-out: {v.out}
                          </p>
                        </div>

                        <ChevronRightRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          })()}

          {/* ═══════════════════════════════════════════════════════════════════ */}
          {/* SECTION 5: LOST & FOUND (1-Layer Approval & Reporting)             */}
          {/* ═══════════════════════════════════════════════════════════════════ */}
          {projectSection === "lostfound" && (
            <div className="space-y-2.5">
              {/* Alert Notification */}
              {lfSuccessAlert && (
                <div
                  className="p-2.5 rounded-xl flex items-center gap-2"
                  style={{
                    background: `${GREEN}18`,
                    border: `1px solid ${GREEN}40`,
                  }}
                >
                  <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                  <span style={{ color: GREEN, fontSize: 9.5, fontWeight: 800 }}>
                    {lfSuccessAlert}
                  </span>
                </div>
              )}

              {/* Header card with Report Button */}
              <div
                className="p-3 rounded-2xl flex items-center justify-between gap-2"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Inventory2RoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
                    <h4
                      style={{
                        color: T.text,
                        fontSize: 12,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Lost & Found
                    </h4>
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 8 }}>
                    Barang temuan di area {selProject}
                  </p>
                </div>
                <button
                  onClick={() => setLostFoundModalOpen(true)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl active:scale-95 transition-all flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg,${ORANGE} 0%,#EA580C 100%)`,
                    color: "white",
                    boxShadow: `0 3px 8px ${ORANGE}40`,
                  }}
                >
                  <AddRoundedIcon sx={{ fontSize: 13 }} />
                  <span style={{ fontSize: 9, fontWeight: 900 }}>+ Laporkan Temuan</span>
                </button>
              </div>

              {/* Filter pills: Semua | Verified | Menunggu | Claimed */}
              {(() => {
                const projectItems = lostFoundList.filter(
                  (i) => i.project === selProject || !selProject,
                )
                const cAll = projectItems.length
                const cVer = projectItems.filter((i) => i.status === "verified").length
                const cPen = projectItems.filter((i) => i.status === "pending").length
                const cCla = projectItems.filter((i) => i.status === "claimed").length

                const displayedItems = projectItems.filter((i) => {
                  if (lostFoundFilter === "all") return true
                  return i.status === lostFoundFilter
                })

                return (
                  <>
                    <div className="flex gap-1">
                      {[
                        { key: "all" as const, label: "Semua", count: cAll, col: T.textSub },
                        { key: "verified" as const, label: "Verified ✓", count: cVer, col: GREEN },
                        { key: "pending" as const, label: "Menunggu ⏳", count: cPen, col: ORANGE },
                        { key: "claimed" as const, label: "Claimed 🤝", count: cCla, col: BLUE },
                      ].map((f) => {
                        const isAct = lostFoundFilter === f.key
                        return (
                          <button
                            key={f.key}
                            onClick={() => setLostFoundFilter(f.key)}
                            className="flex-1 py-1 rounded-full text-center transition-all active:scale-95"
                            style={{
                              background: isAct ? (f.key === "all" ? T.text : f.col) : T.inputBg,
                              border: `1px solid ${isAct ? "transparent" : T.cardBorder}`,
                              color: isAct ? "white" : T.textFaint,
                            }}
                          >
                            <span style={{ fontSize: 8, fontWeight: 900 }}>
                              {f.label} ({f.count})
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    {/* Items List */}
                    {displayedItems.length === 0 ? (
                      <div
                        className="p-8 rounded-2xl text-center"
                        style={{
                          background: T.card,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        <Inventory2RoundedIcon
                          sx={{ fontSize: 28, color: T.textFaint, mb: 1, opacity: 0.5 }}
                        />
                        <p style={{ color: T.text, fontSize: 11, fontWeight: 800 }}>
                          Tidak Ada Barang Temuan
                        </p>
                        <p style={{ color: T.textFaint, fontSize: 8.5, marginTop: 2 }}>
                          Belum ada item dalam kategori ini untuk proyek ini.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {displayedItems.map((item) => {
                          const isVer = item.status === "verified"
                          const isPen = item.status === "pending"
                          const isCla = item.status === "claimed"

                          return (
                            <div
                              key={item.id}
                              className="p-3 rounded-2xl transition-all"
                              style={{
                                background: T.card,
                                border: `1px solid ${
                                  isVer
                                    ? `${GREEN}35`
                                    : isPen
                                      ? `${ORANGE}35`
                                      : T.cardBorder
                                }`,
                              }}
                            >
                              {/* Top row: Category tag + Status badge */}
                              <div className="flex items-center justify-between mb-1.5">
                                <span
                                  className="px-2 py-0.5 rounded-md text-[8px] font-black"
                                  style={{
                                    background: `${BLUE}15`,
                                    color: BLUE,
                                  }}
                                >
                                  🏷️ {item.category}
                                </span>

                                {isVer && (
                                  <span
                                    className="px-2 py-0.5 rounded-full text-[8px] font-black flex items-center gap-1"
                                    style={{
                                      background: `${GREEN}18`,
                                      border: `1px solid ${GREEN}40`,
                                      color: GREEN,
                                    }}
                                  >
                                    <CheckCircleRoundedIcon sx={{ fontSize: 10 }} />
                                    VERIFIED / APPROVED
                                  </span>
                                )}
                                {isPen && (
                                  <span
                                    className="px-2 py-0.5 rounded-full text-[8px] font-black flex items-center gap-1"
                                    style={{
                                      background: `${ORANGE}18`,
                                      border: `1px solid ${ORANGE}40`,
                                      color: ORANGE,
                                    }}
                                  >
                                    <AccessTimeRoundedIcon sx={{ fontSize: 10 }} />
                                    MENUNGGU APPROVAL SPV
                                  </span>
                                )}
                                {isCla && (
                                  <span
                                    className="px-2 py-0.5 rounded-full text-[8px] font-black flex items-center gap-1"
                                    style={{
                                      background: `${PURPLE}18`,
                                      border: `1px solid ${PURPLE}40`,
                                      color: PURPLE,
                                    }}
                                  >
                                    🤝 CLAIMED / SUDAH DIAMBIL
                                  </span>
                                )}
                              </div>

                              {/* Main Content: Info on left, Photo on right */}
                              <div className="flex items-start gap-2.5 mb-2">
                                <div className="flex-1 min-w-0">
                                  {/* Item Name */}
                                  <h5
                                    style={{
                                      color: T.text,
                                      fontSize: 12,
                                      fontWeight: 900,
                                      fontFamily: FPOP,
                                      marginBottom: 3,
                                      lineHeight: 1.3,
                                    }}
                                  >
                                    {item.itemName}
                                  </h5>

                                  {/* Location & Time & Finder */}
                                  <div className="flex flex-col gap-0.5 mb-2">
                                    <div className="flex items-center gap-1">
                                      <LocationOnRoundedIcon sx={{ fontSize: 11, color: ORANGE }} />
                                      <span style={{ color: T.textSub, fontSize: 8.5, fontWeight: 700 }}>
                                        Lokasi: {item.location}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <ScheduleRoundedIcon sx={{ fontSize: 11, color: T.textFaint }} />
                                      <span style={{ color: T.textFaint, fontSize: 8 }}>
                                        Ditemukan: {item.date}, {item.time}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Groups2RoundedIcon sx={{ fontSize: 11, color: BLUE }} />
                                      <span style={{ color: T.textSub, fontSize: 8 }}>
                                        Penemu:{" "}
                                        <strong style={{ color: T.text }}>
                                          {item.finderName}
                                        </strong>{" "}
                                        ({item.finderJabatan})
                                      </span>
                                    </div>
                                  </div>

                                  {item.description && (
                                    <p
                                      className="p-1.5 rounded-lg text-[8px]"
                                      style={{
                                        background: T.inputBg,
                                        color: T.textSub,
                                        border: `1px solid ${T.cardBorder}`,
                                      }}
                                    >
                                      <strong>Ket:</strong> {item.description}
                                    </p>
                                  )}
                                </div>

                                {/* Foto Temuan di Sebelah Kanan Text */}
                                {item.imageUrl ? (
                                  <div
                                    onClick={() =>
                                      setLfPhotoPreview({
                                        url: item.imageUrl!,
                                        title: item.itemName,
                                      })
                                    }
                                    className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer relative shadow-sm border transition-all hover:scale-105 active:scale-95 group"
                                    style={{
                                      borderColor: T.cardBorder,
                                      background: T.inputBg,
                                    }}
                                    title="Klik untuk memperbesar foto barang temuan"
                                  >
                                    <img
                                      src={item.imageUrl}
                                      alt={item.itemName}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                      <CameraAltRoundedIcon sx={{ fontSize: 16, color: "white" }} />
                                    </div>
                                    <div className="absolute bottom-0 inset-x-0 py-0.5 text-center text-[7px] font-bold text-white bg-black/50 backdrop-blur-[1px]">
                                      Foto Temuan
                                    </div>
                                  </div>
                                ) : (
                                  <div
                                    className="w-20 h-20 rounded-xl flex-shrink-0 flex flex-col items-center justify-center border text-center p-1"
                                    style={{
                                      background: T.inputBg,
                                      borderColor: T.cardBorder,
                                      color: T.textFaint,
                                    }}
                                  >
                                    <CameraAltRoundedIcon sx={{ fontSize: 18, mb: 0.5, opacity: 0.4 }} />
                                    <span style={{ fontSize: 7, fontWeight: 700 }}>Tanpa Foto</span>
                                  </div>
                                )}
                              </div>

                              {/* 1-Layer Approval Action Bar */}
                              <div
                                className="pt-2 flex items-center justify-between gap-2"
                                style={{ borderTop: `1px solid ${T.divider}` }}
                              >
                                {isPen ? (
                                  <div className="w-full flex items-center justify-between gap-2">
                                    <span style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}>
                                      Perlu persetujuan 1 layer oleh Pengawas
                                    </span>
                                    <button
                                      onClick={() => handleApproveLostFound(item.id, spvInProject.nama)}
                                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg active:scale-95 transition-all"
                                      style={{
                                        background: `${GREEN}18`,
                                        border: `1px solid ${GREEN}50`,
                                        color: GREEN,
                                      }}
                                    >
                                      <CheckCircleRoundedIcon sx={{ fontSize: 12 }} />
                                      <span style={{ fontSize: 8.5, fontWeight: 900 }}>
                                        Approve & Verifikasi
                                      </span>
                                    </button>
                                  </div>
                                ) : isVer ? (
                                  <div className="w-full flex items-center justify-between gap-1">
                                    <div className="min-w-0">
                                      <span
                                        className="block truncate"
                                        style={{ color: GREEN, fontSize: 8, fontWeight: 800 }}
                                      >
                                        ✓ Verified oleh {item.verifiedBy || `${spvInProject.nama} (SPV)`}
                                      </span>
                                      <span style={{ color: T.textFaint, fontSize: 7 }}>
                                        {item.verifiedAt || "19 Nov 2026, 16:15 WIB"}
                                      </span>
                                    </div>
                                    <button
                                      onClick={() =>
                                        handleOpenClaimModal(
                                          item,
                                          `${spvInProject.nama} (SPV)`,
                                        )
                                      }
                                      className="px-2 py-1 rounded-lg text-[8px] font-bold active:scale-95 transition-all flex-shrink-0"
                                      style={{
                                        background: T.inputBg,
                                        border: `1px solid ${T.cardBorder}`,
                                        color: T.textSub,
                                      }}
                                    >
                                      Tandai Diambil 🤝
                                    </button>
                                  </div>
                                ) : (
                                  <div className="w-full flex items-center justify-between gap-2">
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <span
                                        className="block truncate"
                                        style={{ color: T.textSub, fontSize: 8 }}
                                      >
                                        Diserahkan ke:{" "}
                                        <strong style={{ color: T.text }}>
                                          {item.claimedBy || "Pemilik"}
                                        </strong>
                                      </span>
                                      {item.claimedHandedOverBy && (
                                        <span
                                          className="block truncate"
                                          style={{ color: T.textFaint, fontSize: 7.5 }}
                                        >
                                          Oleh: {item.claimedHandedOverBy}
                                        </span>
                                      )}
                                      <span
                                        className="block"
                                        style={{ color: T.textFaint, fontSize: 7.5 }}
                                      >
                                        🕒 {item.claimedAt || "19 Nov 2026"}
                                      </span>
                                    </div>
                                    {item.claimedPhotoUrl && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setLfPhotoPreview({
                                            url: item.claimedPhotoUrl!,
                                            title: item.itemName,
                                            subtitle: `Bukti Penyerahan ke ${item.claimedBy || "Pemilik"} (${item.claimedAt || "-"})`,
                                          })
                                        }
                                        className="flex items-center gap-1.5 px-1.5 py-1 rounded-lg border flex-shrink-0 active:scale-95 transition-all"
                                        style={{
                                          background: `${PURPLE}10`,
                                          borderColor: `${PURPLE}30`,
                                        }}
                                        title="Klik untuk melihat foto bukti penyerahan"
                                      >
                                        <img
                                          src={item.claimedPhotoUrl}
                                          alt="Bukti Serah Terima"
                                          className="w-7 h-7 rounded-md object-cover border"
                                          style={{ borderColor: `${PURPLE}40` }}
                                        />
                                        <span
                                          style={{
                                            color: PURPLE,
                                            fontSize: 7.5,
                                            fontWeight: 800,
                                          }}
                                        >
                                          Bukti Foto
                                        </span>
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </>
                )
              })()}
            </div>
          )}
        </div>

        {/* ── Modal Laporkan Lost & Found ── */}
        <AnimatePresence>
          {lostFoundModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4"
              style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(2px)" }}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-[340px] rounded-2xl p-4 max-h-[90vh] overflow-y-auto"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  className="flex items-center justify-between mb-3 pb-2"
                  style={{ borderBottom: `1px solid ${T.divider}` }}
                >
                  <div className="flex items-center gap-1.5">
                    <Inventory2RoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                    <h4
                      style={{
                        color: T.text,
                        fontSize: 12,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Lapor Lost & Found
                    </h4>
                  </div>
                  <button
                    onClick={() => {
                      setLostFoundModalOpen(false)
                      setLfImageError("")
                    }}
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14, color: T.textSub }} />
                  </button>
                </div>

                <form onSubmit={handleCreateLostFound} className="space-y-2.5">
                  <div>
                    <label
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 800,
                        textTransform: "uppercase",
                      }}
                    >
                      Nama Barang *
                    </label>
                    <input
                      type="text"
                      required
                      value={lfItemName}
                      onChange={(e) => setLfItemName(e.target.value)}
                      placeholder="Contoh: Dompet, Kunci Mobil, HP..."
                      className="w-full mt-1 px-2.5 py-1.5 rounded-lg text-[10px] outline-none"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                        color: T.text,
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Kategori
                      </label>
                      <select
                        value={lfCategory}
                        onChange={(e) => setLfCategory(e.target.value)}
                        className="w-full mt-1 px-2 py-1.5 rounded-lg text-[10px] outline-none"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                          color: T.text,
                        }}
                      >
                        <option value="Dompet">Dompet</option>
                        <option value="Kunci">Kunci</option>
                        <option value="Elektronik">Elektronik</option>
                        <option value="Aksesoris">Aksesoris</option>
                        <option value="Dokumen">Dokumen</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Nama Penemu (MP)
                      </label>
                      <input
                        type="text"
                        value={lfFinder}
                        onChange={(e) => setLfFinder(e.target.value)}
                        placeholder="Nama penemu..."
                        className="w-full mt-1 px-2 py-1.5 rounded-lg text-[10px] outline-none"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                          color: T.text,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 800,
                        textTransform: "uppercase",
                      }}
                    >
                      Lokasi Ditemukan *
                    </label>
                    <input
                      type="text"
                      required
                      value={lfLocation}
                      onChange={(e) => setLfLocation(e.target.value)}
                      placeholder="Contoh: Restroom Lt 3, Food Court, Lobby..."
                      className="w-full mt-1 px-2.5 py-1.5 rounded-lg text-[10px] outline-none"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                        color: T.text,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 800,
                        textTransform: "uppercase",
                      }}
                    >
                      Keterangan / Ciri-ciri
                    </label>
                    <textarea
                      rows={2}
                      value={lfDesc}
                      onChange={(e) => setLfDesc(e.target.value)}
                      placeholder="Ciri-ciri fisik, warna, atau catatan lain..."
                      className="w-full mt-1 px-2.5 py-1.5 rounded-lg text-[10px] outline-none resize-none"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                        color: T.text,
                      }}
                    />
                  </div>

                  {/* Foto Temuan Barang * (Wajib Diisi) */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        style={{
                          color: lfImageError ? RED : T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Foto Temuan Barang * (Wajib)
                      </label>
                      {lfImage && (
                        <span style={{ color: GREEN, fontSize: 7.5, fontWeight: 800 }}>
                          ✓ Foto Terlampir
                        </span>
                      )}
                    </div>

                    {lfImage ? (
                      <div
                        className="relative rounded-xl overflow-hidden border"
                        style={{ borderColor: T.cardBorder }}
                      >
                        <img
                          src={lfImage}
                          alt="Preview Foto Temuan"
                          className="w-full h-28 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 flex items-end justify-between p-2">
                          <span className="text-[8px] font-bold text-white truncate max-w-[190px]">
                            Foto barang temuan siap diunggah
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setLfImage("")
                              setLfImageError("Foto temuan barang wajib diunggah!")
                            }}
                            className="px-2 py-0.5 rounded-lg text-[8px] font-black bg-red-500/90 hover:bg-red-600 text-white transition-all active:scale-95 shadow-sm"
                          >
                            Ganti Foto
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label
                          className="w-full h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all hover:opacity-90 active:scale-[0.99]"
                          style={{
                            borderColor: lfImageError ? RED : `${ORANGE}60`,
                            background: lfImageError ? `${RED}08` : `${ORANGE}08`,
                          }}
                        >
                          <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleLfFileChange}
                            className="hidden"
                          />
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center mb-1 shadow-sm"
                            style={{ background: lfImageError ? `${RED}20` : `${ORANGE}20` }}
                          >
                            <CameraAltRoundedIcon
                              sx={{ fontSize: 18, color: lfImageError ? RED : ORANGE }}
                            />
                          </div>
                          <span
                            style={{
                              fontSize: 9,
                              fontWeight: 900,
                              color: lfImageError ? RED : ORANGE,
                            }}
                          >
                            Ambil Foto / Unggah Gambar
                          </span>
                          <span style={{ fontSize: 7.5, color: T.textFaint, marginTop: 1 }}>
                            Wajib foto bukti fisik barang temuan (Maks 5MB)
                          </span>
                        </label>
                      </div>
                    )}

                    {lfImageError && (
                      <p style={{ color: RED, fontSize: 8, fontWeight: 700, marginTop: 4 }}>
                        ⚠️ {lfImageError}
                      </p>
                    )}
                  </div>

                  <div
                    className="p-1.5 rounded-lg text-[7.5px]"
                    style={{ background: `${ORANGE}10`, color: ORANGE }}
                  >
                    ℹ️ Laporan akan berstatus "Menunggu Approval" sampai diverifikasi & di-approve oleh SPV proyek ini.
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setLostFoundModalOpen(false)
                        setLfImageError("")
                      }}
                      className="flex-1 py-2 rounded-xl text-[10px] font-bold"
                      style={{ background: T.inputBg, color: T.textSub }}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl text-[10px] font-bold text-white"
                      style={{
                        background: `linear-gradient(135deg,${ORANGE} 0%,#EA580C 100%)`,
                        boxShadow: `0 3px 8px ${ORANGE}40`,
                      }}
                    >
                      Kirim Laporan
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Modal Update Claim / Penyerahan Lost & Found ── */}
        <AnimatePresence>
          {lfClaimModalItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4"
              style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(2px)" }}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-[340px] rounded-2xl p-4 max-h-[90vh] overflow-y-auto"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  className="flex items-center justify-between mb-3 pb-2"
                  style={{ borderBottom: `1px solid ${T.divider}` }}
                >
                  <div className="flex items-center gap-1.5">
                    <CheckCircleRoundedIcon sx={{ fontSize: 16, color: PURPLE }} />
                    <h4
                      style={{
                        color: T.text,
                        fontSize: 12,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      Update Claim Barang
                    </h4>
                  </div>
                  <button
                    onClick={() => {
                      setLfClaimModalItem(null)
                      setLfClaimError("")
                    }}
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14, color: T.textSub }} />
                  </button>
                </div>

                {/* Info Barang yang Di-claim */}
                <div
                  className="flex items-center gap-2.5 p-2 rounded-xl mb-3"
                  style={{
                    background: T.inputBg,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                >
                  {lfClaimModalItem.imageUrl && (
                    <img
                      src={lfClaimModalItem.imageUrl}
                      alt={lfClaimModalItem.itemName}
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate"
                      style={{ color: T.text, fontSize: 10.5, fontWeight: 900 }}
                    >
                      {lfClaimModalItem.itemName}
                    </p>
                    <p
                      className="truncate"
                      style={{ color: T.textFaint, fontSize: 8 }}
                    >
                      📍 {lfClaimModalItem.location}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmitClaimLostFound} className="space-y-2.5">
                  <div>
                    <label
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 800,
                        textTransform: "uppercase",
                      }}
                    >
                      Diserahkan Kepada / Nama Penerima *
                    </label>
                    <input
                      type="text"
                      required
                      value={lfClaimRecipient}
                      onChange={(e) => {
                        setLfClaimRecipient(e.target.value)
                        if (lfClaimError) setLfClaimError("")
                      }}
                      placeholder="Contoh: Bpk. Rahmat (Tenant Lt 5) / Pemilik"
                      className="w-full mt-1 px-2.5 py-1.5 rounded-lg text-[10px] outline-none"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                        color: T.text,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        color: T.textFaint,
                        fontSize: 8,
                        fontWeight: 800,
                        textTransform: "uppercase",
                      }}
                    >
                      Diserahkan Oleh (Petugas)
                    </label>
                    <input
                      type="text"
                      value={lfClaimHandoverBy}
                      onChange={(e) => setLfClaimHandoverBy(e.target.value)}
                      placeholder="Nama SPV / Petugas yang menyerahkan..."
                      className="w-full mt-1 px-2.5 py-1.5 rounded-lg text-[10px] outline-none"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${T.cardBorder}`,
                        color: T.text,
                      }}
                    />
                  </div>

                  {/* Tanggal & Jam + Tombol Sekarang */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        style={{
                          color: T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Tanggal & Jam Penyerahan *
                      </label>
                      <button
                        type="button"
                        onClick={handleSetClaimNow}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-black active:scale-95 transition-all"
                        style={{
                          background: `${BLUE}15`,
                          border: `1px solid ${BLUE}40`,
                          color: BLUE,
                        }}
                      >
                        <AccessTimeRoundedIcon sx={{ fontSize: 10 }} />
                        <span>Klik Sekarang</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        required
                        value={lfClaimDate}
                        onChange={(e) => {
                          setLfClaimDate(e.target.value)
                          if (lfClaimError) setLfClaimError("")
                        }}
                        className="w-full px-2 py-1.5 rounded-lg text-[10px] outline-none"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                          color: T.text,
                        }}
                      />
                      <input
                        type="time"
                        required
                        value={lfClaimTime}
                        onChange={(e) => {
                          setLfClaimTime(e.target.value)
                          if (lfClaimError) setLfClaimError("")
                        }}
                        className="w-full px-2 py-1.5 rounded-lg text-[10px] outline-none"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${T.cardBorder}`,
                          color: T.text,
                        }}
                      />
                    </div>
                  </div>

                  {/* Wajib 1 Foto Bukti Penyerahan */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        style={{
                          color: !lfClaimPhoto && lfClaimError ? RED : T.textFaint,
                          fontSize: 8,
                          fontWeight: 800,
                          textTransform: "uppercase",
                        }}
                      >
                        Foto Bukti Penyerahan (1 Foto Wajib) *
                      </label>
                      {lfClaimPhoto && (
                        <span style={{ color: GREEN, fontSize: 7.5, fontWeight: 800 }}>
                          ✓ 1 Foto Terlampir
                        </span>
                      )}
                    </div>

                    {lfClaimPhoto ? (
                      <div
                        className="relative rounded-xl overflow-hidden border"
                        style={{ borderColor: T.cardBorder }}
                      >
                        <img
                          src={lfClaimPhoto}
                          alt="Preview Bukti Penyerahan"
                          className="w-full h-28 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 flex items-end justify-between p-2">
                          <span className="text-[8px] font-bold text-white truncate max-w-[190px]">
                            Foto serah terima siap disimpan
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setLfClaimPhoto("")
                              setLfClaimError("Wajib mengunggah 1 foto bukti penyerahan!")
                            }}
                            className="px-2 py-0.5 rounded-lg text-[8px] font-black bg-red-500/90 hover:bg-red-600 text-white transition-all active:scale-95 shadow-sm"
                          >
                            Ganti Foto
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        className="w-full h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all hover:opacity-90 active:scale-[0.99]"
                        style={{
                          borderColor: lfClaimError && !lfClaimPhoto ? RED : `${PURPLE}60`,
                          background: lfClaimError && !lfClaimPhoto ? `${RED}08` : `${PURPLE}08`,
                        }}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={handleLfClaimFileChange}
                          className="hidden"
                        />
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center mb-1 shadow-sm"
                          style={{
                            background: lfClaimError && !lfClaimPhoto ? `${RED}20` : `${PURPLE}20`,
                          }}
                        >
                          <CameraAltRoundedIcon
                            sx={{
                              fontSize: 18,
                              color: lfClaimError && !lfClaimPhoto ? RED : PURPLE,
                            }}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 900,
                            color: lfClaimError && !lfClaimPhoto ? RED : PURPLE,
                          }}
                        >
                          Ambil Foto / Unggah Bukti Serah Terima
                        </span>
                        <span style={{ fontSize: 7.5, color: T.textFaint, marginTop: 1 }}>
                          Wajib 1 foto penyerahan barang (Maks 5MB)
                        </span>
                      </label>
                    )}
                  </div>

                  {lfClaimError && (
                    <p style={{ color: RED, fontSize: 8, fontWeight: 700 }}>
                      ⚠️ {lfClaimError}
                    </p>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setLfClaimModalItem(null)
                        setLfClaimError("")
                      }}
                      className="flex-1 py-2 rounded-xl text-[10px] font-bold"
                      style={{ background: T.inputBg, color: T.textSub }}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl text-[10px] font-bold text-white active:scale-95 transition-all"
                      style={{
                        background: `linear-gradient(135deg,${PURPLE} 0%,#7C3AED 100%)`,
                        boxShadow: `0 3px 8px ${PURPLE}40`,
                      }}
                    >
                      Simpan Claim 🤝
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Modal Preview Foto Lost & Found ── */}
        <AnimatePresence>
          {lfPhotoPreview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4"
              style={{
                background: "rgba(0,0,0,0.8)",
                backdropFilter: "blur(4px)",
              }}
              onClick={() => setLfPhotoPreview(null)}
            >
              <motion.div
                initial={{ scale: 0.85, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.85, y: 15 }}
                className="w-full max-w-[340px] rounded-2xl overflow-hidden shadow-2xl relative"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img
                    src={lfPhotoPreview.url}
                    alt={lfPhotoPreview.title}
                    className="w-full max-h-[300px] object-cover bg-black/40"
                  />
                  <button
                    onClick={() => setLfPhotoPreview(null)}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-sm active:scale-90 transition-all"
                  >
                    <CloseRoundedIcon sx={{ fontSize: 16 }} />
                  </button>
                </div>
                <div className="p-3">
                  <h4
                    style={{
                      color: T.text,
                      fontSize: 12,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  >
                    {lfPhotoPreview.title}
                  </h4>
                  <p style={{ color: T.textFaint, fontSize: 8.5, marginTop: 2 }}>
                    {lfPhotoPreview.subtitle || "Bukti Foto Barang Temuan (Lost & Found)"}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Modal Last Visit History ── */}
        <AnimatePresence>
          {selectedVisitorPopup && (() => {
            const visitorHistory = [...VISIT_MONTHS]
              .reverse()
              .flatMap((m) => MGMT_VISITS_BY_MONTH[m.key] || [])
              .map((v) =>
                isCiputraWorld && v.role === "FM" && v.name === "ALPIAN"
                  ? { ...v, name: projectPic.fm.name }
                  : v,
              )
              .filter((v) => v.name === selectedVisitorPopup.name)

            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex items-center justify-center p-4"
                style={{
                  background: "rgba(0,0,0,0.65)",
                  backdropFilter: "blur(3px)",
                }}
                onClick={() => setSelectedVisitorPopup(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[340px] rounded-2xl p-4 overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.cardBorder}`,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
                  }}
                >
                  {/* Header */}
                  <div
                    className="flex items-center justify-between mb-3 pb-2.5"
                    style={{ borderBottom: `1px solid ${T.divider}` }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: `${ORANGE}15` }}
                      >
                        <AssignmentTurnedInRoundedIcon sx={{ fontSize: 17, color: ORANGE }} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 12,
                              fontWeight: 900,
                              fontFamily: FPOP,
                              lineHeight: 1.2,
                            }}
                          >
                            {selectedVisitorPopup.name}
                          </h4>
                          <span
                            className="px-1.5 py-0.2 rounded text-[7.5px] font-black flex-shrink-0"
                            style={{ background: `${ORANGE}15`, color: ORANGE }}
                          >
                            {selectedVisitorPopup.role}
                          </span>
                        </div>
                        <p style={{ color: T.textFaint, fontSize: 8 }}>
                          Last Visit History · {selProject}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedVisitorPopup(null)}
                      className="w-6 h-6 rounded-full flex items-center justify-center active:scale-95 transition-all flex-shrink-0"
                      style={{ background: T.inputBg }}
                    >
                      <CloseRoundedIcon sx={{ fontSize: 14, color: T.textSub }} />
                    </button>
                  </div>

                  {/* Summary Banner */}
                  <div
                    className="p-2.5 rounded-xl mb-3 flex items-center justify-between"
                    style={{
                      background: `${ORANGE}10`,
                      border: `1px solid ${ORANGE}25`,
                    }}
                  >
                    <div>
                      <span
                        style={{
                          color: ORANGE,
                          fontSize: 10,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        {visitorHistory.length} Recorded Visits (2026)
                      </span>
                      <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                        Latest Visit: {visitorHistory[0]?.date || "-"}
                      </p>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-full text-[7.5px] font-black"
                      style={{ background: `${GREEN}18`, color: GREEN }}
                    >
                      Active
                    </span>
                  </div>

                  {/* List of Last Visits */}
                  <div
                    className="space-y-2 max-h-[280px] overflow-y-auto pr-0.5"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {visitorHistory.map((item, idx) => {
                      const isClicked = item.date === selectedVisitorPopup.clickedDate && idx === visitorHistory.findIndex((x) => x.date === selectedVisitorPopup.clickedDate)
                      return (
                        <div
                          key={`${item.date}-${idx}`}
                          className="p-2.5 rounded-xl transition-all"
                          style={{
                            background: isClicked ? `${ORANGE}10` : T.inputBg,
                            border: `1px solid ${isClicked ? ORANGE : T.cardBorder}`,
                          }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                style={{
                                  color: T.text,
                                  fontSize: 9.5,
                                  fontWeight: 900,
                                  fontFamily: FPOP,
                                }}
                              >
                                {item.date}
                              </span>
                              <span
                                className="px-1.5 py-0.2 rounded text-[7px] font-black"
                                style={{ background: `${item.typeCol}15`, color: item.typeCol }}
                              >
                                {item.type}
                              </span>
                            </div>
                            {idx === 0 && (
                              <span
                                className="px-1.5 py-0.5 rounded-full text-[6.5px] font-black"
                                style={{ background: `${GREEN}18`, color: GREEN }}
                              >
                                Latest
                              </span>
                            )}
                          </div>
                          <p style={{ color: T.textSub, fontSize: 7.5, fontWeight: 700 }}>
                            Check-in: {item.in} · Check-out: {item.out}
                          </p>
                          <p
                            className="mt-1.5 p-1.5 rounded-lg text-[7.5px]"
                            style={{
                              background: T.card,
                              color: T.textFaint,
                              border: `1px solid ${T.cardBorder}`,
                            }}
                          >
                            {item.note}
                          </p>
                        </div>
                      )
                    })}
                  </div>

                  {/* Close Button */}
                  <div
                    className="pt-3 mt-1"
                    style={{ borderTop: `1px solid ${T.divider}` }}
                  >
                    <button
                      onClick={() => setSelectedVisitorPopup(null)}
                      className="w-full py-2 rounded-xl text-[10.5px] font-bold text-white transition-all active:scale-95"
                      style={{
                        background: `linear-gradient(135deg,${ORANGE} 0%,#EA580C 100%)`,
                        boxShadow: `0 3px 10px ${ORANGE}40`,
                      }}
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )
          })()}
        </AnimatePresence>

        {/* ── Modal Absent Manpower Details (English) ── */}
        <AnimatePresence>
          {absentPopupItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4"
              style={{
                background: "rgba(0,0,0,0.65)",
                backdropFilter: "blur(3px)",
              }}
              onClick={() => setAbsentPopupItem(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[345px] rounded-2xl p-4 overflow-hidden"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  boxShadow: "0 24px 48px rgba(0,0,0,0.35)",
                }}
              >
                {/* Header */}
                <div
                  className="flex items-center justify-between pb-2.5 mb-3"
                  style={{ borderBottom: `1px solid ${T.divider}` }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${RED}18` }}
                    >
                      <PersonOffRoundedIcon sx={{ fontSize: 16, color: RED }} />
                    </div>
                    <div>
                      <h4
                        style={{
                          color: T.text,
                          fontSize: 12.5,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1.2,
                        }}
                      >
                        Absent Manpower
                      </h4>
                      <p style={{ color: T.textFaint, fontSize: 8 }}>
                        {absentPopupItem.date} ({absentPopupItem.day}) · {selProject}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setAbsentPopupItem(null)}
                    className="w-6 h-6 rounded-full flex items-center justify-center active:scale-95 transition-all"
                    style={{ background: T.inputBg }}
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14, color: T.textSub }} />
                  </button>
                </div>

                {/* Summary Banner */}
                <div
                  className="p-2.5 rounded-xl mb-3 flex items-center justify-between"
                  style={{
                    background: `${RED}10`,
                    border: `1px solid ${RED}25`,
                  }}
                >
                  <div>
                    <span
                      style={{
                        color: RED,
                        fontSize: 10,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {absentPopupItem.absentCount}{" "}
                      {absentPopupItem.absentCount > 1
                        ? "Manpower Absent"
                        : "Manpower Absent"}
                    </span>
                    <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                      Planned: {absentPopupItem.planned} · Realized:{" "}
                      {absentPopupItem.realized} shifts
                    </p>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full text-[8px] font-black"
                    style={{ background: `${RED}20`, color: RED }}
                  >
                    {Math.round(
                      (absentPopupItem.realized / absentPopupItem.planned) * 100,
                    )}
                    % Realized
                  </span>
                </div>

                {/* List of Absent Manpower */}
                <div
                  className="space-y-2 max-h-[290px] overflow-y-auto pr-0.5"
                  style={{ scrollbarWidth: "none" }}
                >
                  {absentPopupItem.absentMembers.map((m, mi) => (
                    <div
                      key={mi}
                      className="p-2.5 rounded-xl transition-all"
                      style={{
                        background: T.inputBg,
                        border: `1px solid ${RED}35`,
                      }}
                    >
                      {/* Top: Avatar + Name + Role */}
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 16,
                            overflow: "hidden",
                            flexShrink: 0,
                            border: `1.5px solid ${RED}50`,
                          }}
                        >
                          <img
                            src={photoFromNuc(m.nuc)}
                            alt={m.name}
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
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {m.name}
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 8 }}>
                            {m.role} ·{" "}
                            <span style={{ fontWeight: 700 }}>{m.nuc}</span>
                          </p>
                        </div>
                        <span
                          className="px-1.5 py-0.5 rounded text-[7.5px] font-black flex-shrink-0"
                          style={{
                            background: `${RED}18`,
                            color: RED,
                            border: `1px solid ${RED}30`,
                          }}
                        >
                          {m.status}
                        </span>
                      </div>

                      {/* Shift details badge */}
                      <div
                        className="p-2 rounded-lg mb-1.5"
                        style={{
                          background: T.card,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <ScheduleRoundedIcon
                              sx={{ fontSize: 12, color: m.shiftBadgeCol }}
                            />
                            <span
                              style={{
                                color: m.shiftBadgeCol,
                                fontSize: 9,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              {m.shiftName}
                            </span>
                          </div>
                          <span
                            style={{
                              color: T.textSub,
                              fontSize: 8,
                              fontWeight: 750,
                            }}
                          >
                            Hours: {m.shiftHours}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Close Button */}
                <div
                  className="pt-3 mt-1"
                  style={{ borderTop: `1px solid ${T.divider}` }}
                >
                  <button
                    onClick={() => setAbsentPopupItem(null)}
                    className="w-full py-2 rounded-xl text-[10.5px] font-bold text-white transition-all active:scale-95"
                    style={{
                      background: `linear-gradient(135deg,${ORANGE} 0%,#EA580C 100%)`,
                      boxShadow: `0 3px 10px ${ORANGE}40`,
                    }}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── All Schedule Summary Modal (Popup when percentage is clicked) ── */}
        <AnimatePresence>
          {scheduleSummaryOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{
                background: "rgba(0,0,0,0.65)",
                backdropFilter: "blur(4px)",
              }}
              onClick={() => setScheduleSummaryOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 16 }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl p-4 overflow-hidden shadow-2xl"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  color: T.text,
                }}
              >
                {/* Header */}
                <div
                  className="flex items-center justify-between pb-3 border-b"
                  style={{ borderColor: T.divider }}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <ScheduleRoundedIcon
                        sx={{ fontSize: 16, color: ORANGE }}
                      />
                      <h3
                        style={{
                          fontSize: 14,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          color: T.text,
                        }}
                      >
                        All Schedule Summary
                      </h3>
                    </div>
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 10,
                        marginTop: 2,
                      }}
                    >
                      {selProject} · Real-time Shifts
                    </p>
                  </div>
                  <button
                    onClick={() => setScheduleSummaryOpen(false)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-90"
                    style={{ background: T.inputBg, color: T.textSub }}
                  >
                    ✕
                  </button>
                </div>

                {/* Overall Project Stats Bar */}
                <div
                  className="rounded-xl p-3 my-3 flex items-center justify-between"
                  style={{
                    background: `linear-gradient(135deg, ${ORANGE}15, ${ORANGE}05)`,
                    border: `1px solid ${ORANGE}30`,
                  }}
                >
                  <div>
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 9,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Total Realization
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span
                        style={{
                          color: ORANGE,
                          fontSize: 22,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {totalProjectPct}%
                      </span>
                      <span
                        style={{
                          color: T.textSub,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        ({totalProjectSudah}/{totalProjectMP} MP)
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div
                      className="text-center px-2 py-1 rounded-lg"
                      style={{ background: `${GREEN}15` }}
                    >
                      <p
                        style={{
                          color: GREEN,
                          fontSize: 12,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {totalProjectHadir}
                      </p>
                      <p style={{ color: GREEN, fontSize: 8, fontWeight: 700 }}>
                        Present
                      </p>
                    </div>
                    <div
                      className="text-center px-2 py-1 rounded-lg"
                      style={{ background: `${ORANGE}15` }}
                    >
                      <p
                        style={{
                          color: ORANGE,
                          fontSize: 12,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {totalProjectLate}
                      </p>
                      <p
                        style={{ color: ORANGE, fontSize: 8, fontWeight: 700 }}
                      >
                        Late
                      </p>
                    </div>
                    <div
                      className="text-center px-2 py-1 rounded-lg"
                      style={{ background: `${RED}15` }}
                    >
                      <p
                        style={{
                          color: RED,
                          fontSize: 12,
                          fontWeight: 900,
                          fontFamily: FPOP,
                          lineHeight: 1,
                        }}
                      >
                        {totalProjectAbsent}
                      </p>
                      <p style={{ color: RED, fontSize: 8, fontWeight: 700 }}>
                        Not In
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shifts List: Pagi, Siang, Malam */}
                <div className="space-y-2 mb-3">
                  {shiftSummaryData.map((s) => {
                    const isCurrent = selShift === s.key
                    const sPctCol =
                      s.pct >= 80 ? GREEN : s.pct >= 60 ? ORANGE : RED
                    return (
                      <div
                        key={s.key}
                        className="rounded-xl p-2.5 transition-all"
                        style={{
                          background: isCurrent ? `${s.color}0D` : T.inputBg,
                          border: `1.5px solid ${
                            isCurrent ? s.color : T.cardBorder
                          }`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span style={{ fontSize: 16 }}>{s.icon}</span>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span
                                  style={{
                                    fontSize: 12,
                                    fontWeight: 900,
                                    fontFamily: FPOP,
                                    color: T.text,
                                  }}
                                >
                                  {s.label}
                                </span>
                                {isCurrent && (
                                  <span
                                    className="px-1.5 py-0.2 rounded text-[7.5px] font-extrabold uppercase"
                                    style={{
                                      background: s.color,
                                      color: "white",
                                    }}
                                  >
                                    Active
                                  </span>
                                )}
                              </div>
                              <span style={{ color: T.textFaint, fontSize: 9 }}>
                                {s.hours} · {s.total} MP Total
                              </span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span
                              style={{
                                color: sPctCol,
                                fontSize: 15,
                                fontWeight: 900,
                                fontFamily: FPOP,
                              }}
                            >
                              {s.pct}%
                            </span>
                            <p style={{ color: T.textFaint, fontSize: 8 }}>
                              {s.sudah} of {s.total}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div
                          className="w-full rounded-full overflow-hidden"
                          style={{ height: 4.5, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${s.pct}%`,
                              height: "100%",
                              borderRadius: 9999,
                              background: sPctCol,
                            }}
                          />
                        </div>

                        {/* Footer details + quick switch button */}
                        <div
                          className="flex items-center justify-between mt-1.5 pt-1"
                          style={{ borderTop: `1px dashed ${T.divider}` }}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              style={{
                                color: GREEN,
                                fontSize: 8.5,
                                fontWeight: 700,
                              }}
                            >
                              {s.hadir} Present
                            </span>
                            <span
                              style={{
                                color: ORANGE,
                                fontSize: 8.5,
                                fontWeight: 700,
                              }}
                            >
                              {s.terlambat} Late
                            </span>
                            <span
                              style={{
                                color: RED,
                                fontSize: 8.5,
                                fontWeight: 700,
                              }}
                            >
                              {s.belum} Not In
                            </span>
                          </div>

                          {!isCurrent ? (
                            <button
                              onClick={() => {
                                setSelShift(s.key)
                                setScheduleSummaryOpen(false)
                              }}
                              className="px-2 py-0.5 rounded text-[8.5px] font-bold active:scale-95 transition-all"
                              style={{
                                background: `${s.color}18`,
                                color: s.color,
                                border: `1px solid ${s.color}40`,
                              }}
                            >
                              Switch Shift →
                            </button>
                          ) : (
                            <span
                              style={{
                                color: s.color,
                                fontSize: 8.5,
                                fontWeight: 800,
                              }}
                            >
                              Viewing Now ✓
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setScheduleSummaryOpen(false)}
                  className="w-full py-2 rounded-xl text-xs font-bold text-white transition-all active:scale-95"
                  style={{
                    background: `linear-gradient(135deg, ${ORANGE} 0%, #EA580C 100%)`,
                    boxShadow: `0 3px 10px ${ORANGE}40`,
                  }}
                >
                  Close Summary
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // ── Cabang project list ────────────────────────────────────────────────────
  if (level === "cabang" && selCabang) {
    const rawProjects = _PROJ_HC[selCabang] ?? []
    const cs = getCabangStats(selCabang)
    const pct = cs.total > 0 ? Math.round((cs.sudah / cs.total) * 100) : 0
    const projects = branchProjSearch.trim()
      ? rawProjects.filter((proj) =>
          proj.toLowerCase().includes(branchProjSearch.toLowerCase()),
        )
      : rawProjects
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={14} opacity={0.85} />
          <div className="px-4 pt-3 pb-2 flex items-center gap-3">
            <button
              onClick={goBack}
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
                {selCabang}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} ·{" "}
                {rawProjects.length} Project
              </p>
            </div>
            <div
              className="px-3 py-1.5 rounded-full"
              style={{
                background:
                  pct >= 80
                    ? `${GREEN}18`
                    : pct >= 60
                      ? `${ORANGE}18`
                      : `${RED}18`,
              }}
            >
              <span
                style={{
                  color: pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                {pct}%
              </span>
            </div>
          </div>

          {/* Search Bar at the Top */}
          <div className="px-4 pb-2.5">
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
              <input
                value={branchProjSearch}
                onChange={(e) => setBranchProjSearch(e.target.value)}
                placeholder={`Search project in ${selCabang}...`}
                className="flex-1 bg-transparent outline-none"
                style={{ color: T.text, fontSize: 12, fontFamily: FJAK }}
              />
              {branchProjSearch && (
                <button
                  onClick={() => setBranchProjSearch("")}
                  className="w-5 h-5 rounded-full flex items-center justify-center transition-all active:scale-90"
                  style={{
                    background: `${T.textFaint}25`,
                    color: T.textSub,
                    fontSize: 11,
                    lineHeight: 1,
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.length === 0 ? (
            <div
              className="rounded-2xl p-6 text-center"
              style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
            >
              <SearchRoundedIcon sx={{ fontSize: 32, color: T.textFaint, mb: 1 }} />
              <p
                style={{
                  color: T.text,
                  fontWeight: 800,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                No projects found
              </p>
              <p style={{ color: T.textFaint, fontSize: 11, marginTop: 4 }}>
                No project matches "{branchProjSearch}" in {selCabang}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {projects.map((proj) => {
              const ps = getProjectStats(proj)
              const ppct =
                ps.total > 0 ? Math.round((ps.sudah / ps.total) * 100) : 0
              const pcol = ppct >= 80 ? GREEN : ppct >= 60 ? ORANGE : RED
              return (
                <button
                  key={proj}
                  onClick={() => {
                    setSelProject(proj)
                    setLevel("project")
                    setMpFilter("semua")
                    setProjectSection("attendance")
                    setAttendanceSubtab("manpower")
                  }}
                  className="w-full rounded-xl p-3.5 active:opacity-70 transition-all text-left"
                  style={card}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${shiftCol}15` }}
                    >
                      <WorkRoundedIcon sx={{ fontSize: 17, color: shiftCol }} />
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
                        {proj}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 10 }}>
                        {ps.total} MP · {ps.belum} not in
                      </p>
                    </div>
                    <span
                      style={{
                        color: pcol,
                        fontWeight: 900,
                        fontSize: 13,
                        fontFamily: FPOP,
                        flexShrink: 0,
                      }}
                    >
                      {ppct}%
                    </span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex-1 rounded-full overflow-hidden"
                      style={{ height: 4, background: T.trackColor }}
                    >
                      <div
                        style={{
                          width: `${ppct}%`,
                          height: "100%",
                          background: pcol,
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                    <div className="flex gap-1.5 flex-shrink-0">
                      <span
                        style={{ color: GREEN, fontSize: 9, fontWeight: 700 }}
                      >
                        {ps.hadir}H
                      </span>
                      <span
                        style={{ color: ORANGE, fontSize: 9, fontWeight: 700 }}
                      >
                        {ps.terlambat}T
                      </span>
                      <span
                        style={{ color: RED, fontSize: 9, fontWeight: 700 }}
                      >
                        {ps.belum}B
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
          )}
        </div>
      </div>
    )
  }

  // ── All National Projects overlay ─────────────────────────────────────────
  if (level === "cabang" && showNasionalProj) {
    const _BRANCH_CODE: Record<string, string> = {
      Jakarta: "01",
      "Jawa Barat": "02",
      "Jawa Tengah": "03",
      "Jawa Timur": "04",
      Sumatera: "05",
      Bali: "06",
      RRA: "07",
    }
    const allProjects = cabangNames.flatMap((cab) =>
      getProjectNames(cab).map((proj, pi) => {
        const ps = getProjectStats(proj)
        const kode = `0108${_BRANCH_CODE[cab] ?? "00"}${String(pi + 1).padStart(2, "0")}`
        return { proj, cab, kode, ...ps }
      }),
    )
    const totalMP = allProjects.reduce((a, p) => a + p.total, 0)
    const totalH = allProjects.reduce((a, p) => a + p.hadir, 0)
    const totalT = allProjects.reduce((a, p) => a + p.terlambat, 0)
    const totalB = allProjects.reduce((a, p) => a + p.belum, 0)
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div className="flex-shrink-0" style={{ background: T.card }}>
          <BatikBand height={14} opacity={0.85} />
          <div className="px-4 pt-3 pb-2 flex items-center gap-3">
            <button
              onClick={() => setShowNasionalProj(false)}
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
                All National Projects
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} ·{" "}
                {allProjects.length} projects · {totalMP} MP
              </p>
            </div>
            <button
              onClick={() => {
                setShowNasSearch((v) => !v)
                setNasSearch("")
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all flex-shrink-0"
              style={{
                background: showNasSearch ? shiftCol : T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <SearchRoundedIcon
                sx={{
                  fontSize: 18,
                  color: showNasSearch ? "white" : T.textSub,
                }}
              />
            </button>
          </div>
          {showNasSearch && (
            <div className="px-4 pb-2">
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
                <input
                  autoFocus
                  value={nasSearch}
                  onChange={(e) => setNasSearch(e.target.value)}
                  placeholder="Search project or branch…"
                  className="flex-1 bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 12, fontFamily: FJAK }}
                />
                {nasSearch && (
                  <button
                    onClick={() => setNasSearch("")}
                    style={{ color: T.textFaint, fontSize: 11 }}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          )}
          {/* Summary bar */}
          <div className="flex gap-3 px-4 pb-3">
            {[
              { label: "Present", val: totalH, color: GREEN },
              { label: "Late", val: totalT, color: ORANGE },
              { label: "Not In", val: totalB, color: RED },
            ].map((s) => (
              <div
                key={s.label}
                className="flex-1 rounded-xl py-2 text-center"
                style={{ background: T.inputBg }}
              >
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          {/* Shift tabs */}
          <div className="flex gap-2 px-4 pb-3">
            {(["pagi", "siang", "malam"] as const).map((sh) => (
              <button
                key={sh}
                onClick={() => setSelShift(sh)}
                className="flex-1 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95"
                style={
                  selShift === sh
                    ? { background: SHIFT_COLORS[sh], color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                {SHIFT_ICONS_TXT[sh]} {SHIFT_LABELS[sh]}
              </button>
            ))}
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="flex flex-col gap-2">
            {allProjects
              .filter(
                (p) =>
                  !nasSearch ||
                  p.proj.toLowerCase().includes(nasSearch.toLowerCase()) ||
                  p.cab.toLowerCase().includes(nasSearch.toLowerCase()) ||
                  p.kode.includes(nasSearch),
              )
              .map(
                (
                  { proj, cab, kode, total, sudah, belum, hadir, terlambat },
                  idx,
                ) => {
                  const pct = total > 0 ? Math.round((sudah / total) * 100) : 0
                  const col = CABANG_COLORS[cab] ?? ORANGE
                  return (
                    <div
                      key={idx}
                      className="rounded-xl p-3.5"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="flex items-start gap-2.5 mb-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: `${col}18` }}
                        >
                          <LocationCityRoundedIcon
                            sx={{ fontSize: 15, color: col }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 800,
                              fontSize: 12.5,
                              lineHeight: 1.25,
                              marginBottom: 4,
                            }}
                          >
                            {proj}
                          </p>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className="px-1.5 py-0.5 rounded-md"
                              style={{
                                background: `${col}18`,
                                color: col,
                                fontWeight: 800,
                                fontSize: 8.5,
                              }}
                            >
                              {cab}
                            </span>
                            <span
                              className="px-1.5 py-0.5 rounded-md"
                              style={{
                                background: T.inputBg,
                                color: T.textFaint,
                                fontWeight: 700,
                                fontSize: 8,
                                fontFamily: FPOP,
                                letterSpacing: "0.04em",
                              }}
                            >
                              {kode}
                            </span>
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              {total} MP
                            </span>
                          </div>
                        </div>
                        <span
                          style={{
                            color: pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                            fontWeight: 900,
                            fontSize: 13,
                            fontFamily: FPOP,
                          }}
                        >
                          {pct}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="flex-1 rounded-full overflow-hidden"
                          style={{ height: 4, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              borderRadius: 9999,
                              background:
                                pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                            }}
                          />
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {hadir}H
                          </span>
                          <span
                            style={{
                              color: ORANGE,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {terlambat}T
                          </span>
                          <span
                            style={{ color: RED, fontSize: 9, fontWeight: 700 }}
                          >
                            {belum}B
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                },
              )}
          </div>
        </div>
      </div>
    )
  }

  // ── Nasional → Cabang list ─────────────────────────────────────────────────
  if (level === "cabang") {
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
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
            <div className="flex-1">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                By Branch
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} · tap
                branch to view projects
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                onClick={() => {
                  setShowCabSearch((v) => !v)
                  setCabSearch("")
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all"
                style={{
                  background: showCabSearch ? shiftCol : T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <SearchRoundedIcon
                  sx={{
                    fontSize: 16,
                    color: showCabSearch ? "white" : T.textSub,
                  }}
                />
              </button>
              <button
                onClick={() => setShowNasionalProj(true)}
                className="px-3 py-1.5 rounded-xl active:scale-95 transition-all"
                style={{
                  background: `${shiftCol}15`,
                  border: `1px solid ${shiftCol}35`,
                }}
              >
                <p
                  style={{
                    color: shiftCol,
                    fontWeight: 800,
                    fontSize: 10,
                    whiteSpace: "nowrap",
                  }}
                >
                  National →
                </p>
              </button>
            </div>
          </div>
          {showCabSearch && (
            <div className="px-4 pb-2">
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
                <input
                  autoFocus
                  value={cabSearch}
                  onChange={(e) => setCabSearch(e.target.value)}
                  placeholder="Search branch…"
                  className="flex-1 bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 12, fontFamily: FJAK }}
                />
                {cabSearch && (
                  <button
                    onClick={() => setCabSearch("")}
                    style={{ color: T.textFaint, fontSize: 11 }}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          )}
          {/* Shift tabs */}
          <div className="flex gap-2 px-4 pb-3">
            {(["pagi", "siang", "malam"] as const).map((sh) => (
              <button
                key={sh}
                onClick={() => setSelShift(sh)}
                className="flex-1 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95"
                style={
                  selShift === sh
                    ? { background: SHIFT_COLORS[sh], color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                {SHIFT_ICONS_TXT[sh]} {SHIFT_LABELS[sh]}
              </button>
            ))}
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="flex flex-col gap-2">
            {cabangNames
              .filter(
                (cab) =>
                  !cabSearch ||
                  cab.toLowerCase().includes(cabSearch.toLowerCase()),
              )
              .map((cab) => {
                const cs = getCabangStats(cab)
                const pct =
                  cs.total > 0 ? Math.round((cs.sudah / cs.total) * 100) : 0
                const col = CABANG_COLORS[cab] ?? ORANGE
                return (
                  <button
                    key={cab}
                    onClick={() => {
                      setSelCabang(cab)
                    }}
                    className="w-full rounded-xl p-3.5 active:opacity-70 transition-all text-left"
                    style={card}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${col}18` }}
                      >
                        <LocationCityRoundedIcon
                          sx={{ fontSize: 17, color: col }}
                        />
                      </div>
                      <div className="flex-1">
                        <p
                          style={{
                            color: T.text,
                            fontWeight: 800,
                            fontSize: 13,
                            fontFamily: FPOP,
                          }}
                        >
                          {cab}
                        </p>
                        <p style={{ color: T.textFaint, fontSize: 10 }}>
                          {cs.total} MP · {cs.belum} belum
                        </p>
                      </div>
                      <span
                        style={{
                          color: pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                          fontWeight: 900,
                          fontSize: 14,
                          fontFamily: FPOP,
                        }}
                      >
                        {pct}%
                      </span>
                      <ChevronRightRoundedIcon
                        sx={{ fontSize: 14, color: T.textFaint }}
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className="flex-1 rounded-full overflow-hidden"
                        style={{ height: 4, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background:
                              pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                            borderRadius: 9999,
                          }}
                        />
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <span
                          style={{ color: GREEN, fontSize: 9, fontWeight: 700 }}
                        >
                          {cs.hadir}H
                        </span>
                        <span
                          style={{
                            color: ORANGE,
                            fontSize: 9,
                            fontWeight: 700,
                          }}
                        >
                          {cs.terlambat}T
                        </span>
                        <span
                          style={{ color: RED, fontSize: 9, fontWeight: 700 }}
                        >
                          {cs.belum}B
                        </span>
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

  // ── Nasional overview ──────────────────────────────────────────────────────
  const allNationalProjects = cabangNames.flatMap((cab) =>
    getProjectNames(cab).map((proj, pi) => {
      const ps = getProjectStats(proj)
      const kode = `0108${_BRANCH_CODE[cab] ?? "00"}${String(pi + 1).padStart(2, "0")}`
      return { proj, cab, kode, ...ps }
    }),
  )

  const filteredNasProjects = nasSearch.trim()
    ? allNationalProjects.filter(
        (p) =>
          p.proj.toLowerCase().includes(nasSearch.toLowerCase()) ||
          p.cab.toLowerCase().includes(nasSearch.toLowerCase()) ||
          p.kode.toLowerCase().includes(nasSearch.toLowerCase()),
      )
    : []

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-2 flex items-center gap-3">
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
              National Attendance
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              20 Jul 2026 · Tap shift → Branch → Project
            </p>
          </div>
        </div>

        {/* Search Bar at the Top */}
        <div className="px-4 pb-3">
          <div
            className="flex items-center gap-2 rounded-xl px-3 py-2"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
            <input
              value={nasSearch}
              onChange={(e) => setNasSearch(e.target.value)}
              placeholder="Search project or branch..."
              className="flex-1 bg-transparent outline-none"
              style={{ color: T.text, fontSize: 12, fontFamily: FJAK }}
            />
            {nasSearch && (
              <button
                onClick={() => setNasSearch("")}
                className="w-5 h-5 rounded-full flex items-center justify-center transition-all active:scale-90"
                style={{
                  background: `${T.textFaint}25`,
                  color: T.textSub,
                  fontSize: 11,
                  lineHeight: 1,
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
      <div
        className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {nasSearch.trim() ? (
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span style={{ color: T.textFaint, fontSize: 11, fontWeight: 700 }}>
                Found {filteredNasProjects.length} project{filteredNasProjects.length !== 1 ? "s" : ""}
              </span>
              <button
                onClick={() => setNasSearch("")}
                style={{ color: ORANGE, fontSize: 11, fontWeight: 800 }}
              >
                Clear
              </button>
            </div>
            {filteredNasProjects.length === 0 ? (
              <div
                className="rounded-2xl p-6 text-center"
                style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
              >
                <SearchRoundedIcon sx={{ fontSize: 32, color: T.textFaint, mb: 1 }} />
                <p style={{ color: T.text, fontWeight: 800, fontSize: 13, fontFamily: FPOP }}>
                  No projects found
                </p>
                <p style={{ color: T.textFaint, fontSize: 11, marginTop: 4 }}>
                  No project or branch matches "{nasSearch}"
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredNasProjects.map((p, idx) => {
                  const pct = p.total > 0 ? Math.round((p.sudah / p.total) * 100) : 0
                  const col = CABANG_COLORS[p.cab] ?? ORANGE
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelCabang(p.cab)
                        setSelProject(p.proj)
                        setLevel("project")
                        setMpFilter("semua")
                        setProjectSection("attendance")
                        setAttendanceSubtab("manpower")
                      }}
                      className="w-full rounded-xl p-3.5 active:opacity-70 transition-all text-left"
                      style={card}
                    >
                      <div className="flex items-start gap-2.5 mb-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: `${col}18` }}
                        >
                          <LocationCityRoundedIcon
                            sx={{ fontSize: 15, color: col }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 800,
                              fontSize: 12.5,
                              lineHeight: 1.25,
                              marginBottom: 4,
                            }}
                          >
                            {p.proj}
                          </p>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className="px-1.5 py-0.5 rounded-md"
                              style={{
                                background: `${col}18`,
                                color: col,
                                fontWeight: 800,
                                fontSize: 8.5,
                              }}
                            >
                              {p.cab}
                            </span>
                            <span
                              className="px-1.5 py-0.5 rounded-md"
                              style={{
                                background: T.inputBg,
                                color: T.textFaint,
                                fontWeight: 700,
                                fontSize: 8,
                                fontFamily: FPOP,
                                letterSpacing: "0.04em",
                              }}
                            >
                              {p.kode}
                            </span>
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              {p.total} MP
                            </span>
                          </div>
                        </div>
                        <span
                          style={{
                            color: pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                            fontWeight: 900,
                            fontSize: 13,
                            fontFamily: FPOP,
                          }}
                        >
                          {pct}%
                        </span>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 15, color: T.textFaint }}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="flex-1 rounded-full overflow-hidden"
                          style={{ height: 4, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              borderRadius: 9999,
                              background:
                                pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                            }}
                          />
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <span
                            style={{
                              color: GREEN,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {p.hadir}H
                          </span>
                          <span
                            style={{
                              color: ORANGE,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {p.terlambat}T
                          </span>
                          <span
                            style={{ color: RED, fontSize: 9, fontWeight: 700 }}
                          >
                            {p.belum}B
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Bar chart */}
        <div
          className="rounded-2xl overflow-hidden mb-4"
          style={{
            background: T.isDark ? "#141414" : T.card,
            border: `1px solid ${T.cardBorder}`,
          }}
        >
          <div className="px-4 pt-3 pb-1">
            <p
              style={{
                color: T.text,
                fontWeight: 800,
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              Today's Total Attendance
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              National · real-time
            </p>
          </div>
          <div style={{ padding: "0 8px 12px" }}>
            {(() => {
              const svgW = 320,
                svgH = 148,
                padL = 36,
                padB = 22,
                padT = 8,
                padR = 8
              const innerW = svgW - padL - padR,
                innerH = svgH - padT - padB
              const maxVal = Math.max(
                ...chartNasional.map((d) => d.sudah + d.belum),
                1,
              )
              const groupW = innerW / chartNasional.length
              const bw = Math.min(28, groupW * 0.38)
              const gap = 4
              const yLab = [0, 0.25, 0.5, 0.75, 1].map((f) =>
                Math.round(f * maxVal),
              )
              return (
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  width="100%"
                  style={{ display: "block" }}
                >
                  {yLab.map((v, i) => {
                    const y = padT + innerH - (v / maxVal) * innerH
                    return (
                      <g key={`yl-${i}`}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={svgW - padR}
                          y2={y}
                          stroke={T.divider}
                          strokeWidth={0.5}
                        />
                        <text
                          x={padL - 3}
                          y={y + 3}
                          textAnchor="end"
                          fontSize={7}
                          fill={T.textFaint}
                        >
                          {v >= 1000 ? (v / 1000).toFixed(1) + "k" : v}
                        </text>
                      </g>
                    )
                  })}
                  {chartNasional.map((d, i) => {
                    const cx = padL + i * groupW + groupW / 2
                    const x1 = cx - bw - gap / 2,
                      x2 = cx + gap / 2
                    const hS = (d.sudah / maxVal) * innerH,
                      hB = (d.belum / maxVal) * innerH
                    const yS = padT + innerH - hS,
                      yB = padT + innerH - hB
                    return (
                      <g key={`bar-${i}`}>
                        <rect
                          x={x1}
                          y={yS}
                          width={bw}
                          height={Math.max(hS, 2)}
                          rx={3}
                          fill={d.color}
                        />
                        <text
                          x={x1 + bw / 2}
                          y={yS - 3}
                          textAnchor="middle"
                          fontSize={8}
                          fontWeight={700}
                          fill={d.color}
                        >
                          {d.sudah.toLocaleString()}
                        </text>
                        <rect
                          x={x2}
                          y={yB}
                          width={bw}
                          height={Math.max(hB, 2)}
                          rx={3}
                          fill={T.trackColor}
                        />
                        <text
                          x={x2 + bw / 2}
                          y={yB - 3}
                          textAnchor="middle"
                          fontSize={8}
                          fill={T.textFaint}
                        >
                          {d.belum.toLocaleString()}
                        </text>
                        <text
                          x={cx}
                          y={svgH - 5}
                          textAnchor="middle"
                          fontSize={9}
                          fontWeight={700}
                          fill={T.textFaint}
                        >
                          {d.name}
                        </text>
                      </g>
                    )
                  })}
                  <line
                    x1={padL}
                    y1={padT + innerH}
                    x2={svgW - padR}
                    y2={padT + innerH}
                    stroke={T.divider}
                    strokeWidth={1}
                  />
                </svg>
              )
            })()}
            <div className="flex items-center justify-center gap-4 pb-1">
              <div className="flex items-center gap-1">
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: ORANGE,
                  }}
                />
                <span
                  style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
                >
                  Checked In
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: T.trackColor,
                  }}
                />
                <span
                  style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
                >
                  Not Checked In
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Shift cards — tap to drill down */}
        {ABSENSI_NASIONAL.map((s) => {
          const col = SHIFT_COLORS[s.sh]
          const pct = s.total > 0 ? Math.round((s.sudah / s.total) * 100) : 0
          return (
            <button
              key={s.sh}
              onClick={() => {
                setSelShift(s.sh)
                setLevel("cabang")
              }}
              className="w-full rounded-2xl overflow-hidden mb-3 active:opacity-70 transition-all text-left"
              style={{ background: T.card, border: `1.5px solid ${col}22` }}
            >
              <div className="px-4 py-3 flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${col}18` }}
                >
                  <span style={{ fontSize: 22 }}>{SHIFT_ICONS_TXT[s.sh]}</span>
                </div>
                <div className="flex-1">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 15,
                      fontFamily: FPOP,
                    }}
                  >
                    Shift {SHIFT_LABELS[s.sh]}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    {s.total.toLocaleString()} MP terdaftar
                  </p>
                </div>
                <div className="text-right">
                  <p
                    style={{
                      color: col,
                      fontWeight: 900,
                      fontSize: 20,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {pct}%
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 9 }}>checked in</p>
                </div>
                <ChevronRightRoundedIcon
                  sx={{ fontSize: 16, color: T.textFaint }}
                />
              </div>
              <div className="px-4 pb-2">
                <div
                  className="rounded-full overflow-hidden"
                  style={{ height: 5, background: T.trackColor }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      background: `linear-gradient(90deg,${col},${col}88)`,
                      borderRadius: 9999,
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <div className="flex gap-3">
                    <span
                      style={{ color: GREEN, fontSize: 9, fontWeight: 700 }}
                    >
                      {s.hadir} Present
                    </span>
                    <span
                      style={{ color: ORANGE, fontSize: 9, fontWeight: 700 }}
                    >
                      {s.terlambat} Late
                    </span>
                    <span style={{ color: RED, fontSize: 9, fontWeight: 700 }}>
                      {s.belum} Not In
                    </span>
                  </div>
                  <span style={{ color: col, fontSize: 9, fontWeight: 700 }}>
                    {s.sudah.toLocaleString()} absen
                  </span>
                </div>
              </div>
            </button>
          )
        })}
          </>
        )}
      </div>
    </div>
  )
}

// MgmtScheduleCard, MgmtSchedulePage → imported from MgmtScreen.tsx
void MgmtScheduleCard
void MgmtSchedulePage
// ── Absensi National Chart — Bullet Chart ────────────────────────────────────
function AbsensiNationalMiniChart({
  onDrillOpen,
}: {
  onDrillOpen: () => void
}) {
  const { T } = useTheme()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
  const dateStr = now.toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  })

  const shifts = ABSENSI_NASIONAL.map((s) => ({
    sh: s.sh,
    label: SHIFT_LABELS[s.sh],
    icon: SHIFT_ICONS_TXT[s.sh],
    color: SHIFT_COLORS[s.sh],
    sudah: s.sudah,
    total: s.total,
    belum: s.belum,
    pct: s.total > 0 ? Math.round((s.sudah / s.total) * 100) : 0,
  }))

  const grandSudah = shifts.reduce((a, s) => a + s.sudah, 0)
  const grandTotal = shifts.reduce((a, s) => a + s.total, 0)
  const grandPct =
    grandTotal > 0 ? Math.round((grandSudah / grandTotal) * 100) : 0

  return (
    <div className="px-4 mb-3">
      <button
        onClick={onDrillOpen}
        className="w-full text-left active:scale-[0.98] transition-all"
      >
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: T.card,
            border: `1px solid ${T.cardBorder}`,
            boxShadow: `0 4px 20px ${ORANGE}12`,
          }}
        >
          {/* Header */}
          <div
            className="px-4 pt-3 pb-2.5"
            style={{
              background: `linear-gradient(135deg,${ORANGE}18 0%,${PURPLE}12 100%)`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  Work Pulse
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {dateStr} · per {timeStr}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <p
                  style={{
                    color: ORANGE,
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {grandPct}%
                </p>
                <p style={{ color: T.textFaint, fontSize: 8 }}>
                  {grandSudah.toLocaleString()} / {grandTotal.toLocaleString()}{" "}
                  absen
                </p>
              </div>
            </div>
          </div>

          {/* Bullet charts */}
          <div className="px-4 pt-3 pb-2 flex flex-col gap-4">
            {shifts.map((s) => {
              const barPct = s.pct // % of total filled
              return (
                <div key={s.sh}>
                  {/* Row header */}
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span style={{ fontSize: 13 }}>{s.icon}</span>
                      <span
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 12,
                          fontFamily: FPOP,
                        }}
                      >
                        Shift {s.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          color: s.color,
                          fontWeight: 900,
                          fontSize: 13,
                          fontFamily: FPOP,
                        }}
                      >
                        {s.sudah.toLocaleString()}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 11 }}>
                        / {s.total.toLocaleString()}
                      </span>
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        ({barPct}%)
                      </span>
                    </div>
                  </div>

                  {/* Bullet bar: outer = target (total), inner = actual (sudah) */}
                  <div
                    className="relative rounded-full overflow-hidden"
                    style={{ height: 18, background: T.trackColor }}
                  >
                    {/* Target range marker — faint full-width */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 9999,
                        background: T.isDark
                          ? "rgba(255,255,255,0.06)"
                          : "rgba(0,0,0,0.04)",
                      }}
                    />
                    {/* Actual fill */}
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${barPct}%`,
                        background: `linear-gradient(90deg,${s.color}CC,${s.color})`,
                        borderRadius: 9999,
                        transition: "width 0.8s ease",
                      }}
                    />
                    {/* Inline count label */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: 10,
                      }}
                    >
                      {barPct >= 20 && (
                        <span
                          style={{
                            color: "white",
                            fontSize: 9,
                            fontWeight: 900,
                            fontFamily: FPOP,
                            textShadow: "0 1px 3px rgba(0,0,0,0.3)",
                          }}
                        >
                          {s.sudah.toLocaleString()} hadir
                        </span>
                      )}
                    </div>
                    {/* Belum label on the right */}
                    <div
                      style={{
                        position: "absolute",
                        right: 8,
                        top: 0,
                        bottom: 0,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          fontWeight: 700,
                        }}
                      >
                        {s.belum.toLocaleString()} belum
                      </span>
                    </div>
                  </div>

                  {/* Sub-bar: hadir vs terlambat breakdown (thin) */}
                  {(() => {
                    const raw = ABSENSI_NASIONAL.find((n) => n.sh === s.sh)
                    if (!raw || raw.sudah === 0) return null
                    const hadirPct = Math.round((raw.hadir / raw.sudah) * 100)
                    const telatPct = Math.round(
                      (raw.terlambat / raw.sudah) * 100,
                    )
                    return (
                      <div className="flex items-center gap-1.5 mt-1">
                        <div
                          className="flex rounded-full overflow-hidden flex-1"
                          style={{ height: 4 }}
                        >
                          <div
                            style={{ width: `${hadirPct}%`, background: GREEN }}
                          />
                          <div
                            style={{
                              width: `${telatPct}%`,
                              background: ORANGE2,
                            }}
                          />
                        </div>
                        <span
                          style={{
                            color: GREEN,
                            fontSize: 8,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {raw.hadir} tepat
                        </span>
                        <span
                          style={{
                            color: ORANGE2,
                            fontSize: 8,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {raw.terlambat} telat
                        </span>
                      </div>
                    )
                  })()}
                </div>
              )
            })}
          </div>

          <div
            className="flex items-center justify-center gap-1 pb-2.5 pt-1"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            <span style={{ color: ORANGE, fontSize: 10, fontWeight: 700 }}>
              Tap to view by Branch & Project
            </span>
            <ChevronRightRoundedIcon sx={{ fontSize: 13, color: ORANGE }} />
          </div>
        </div>
      </button>
    </div>
  )
}

// CFtalkChartCard is defined in LaporanScreen.tsx and imported below

// ── CAREFAST STARS ────────────────────────────────────────────────────────────
const STAR_COLOR = "#F59E0B"

const STARS_FEED = [
  {
    nama: "Jaju Suryanto",
    jabatan: "Cleaner",
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    stars: 5,
    rater: "Client",
    ts: "Today, 09:14",
  },
  {
    nama: "Siti Rahmawati",
    jabatan: "CS Senior",
    project: "Sequis Tower",
    cabang: "Jakarta",
    stars: 5,
    rater: "SPV",
    ts: "Today, 08:30",
  },
  {
    nama: "Budi Santoso",
    jabatan: "Team Leader",
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    stars: 4,
    rater: "Client",
    ts: "Yesterday, 17:05",
  },
  {
    nama: "Rina Kartika",
    jabatan: "Cleaner",
    project: "Unilever Indonesia HO",
    cabang: "Jakarta",
    stars: 5,
    rater: "Supervisor",
    ts: "Yesterday, 14:22",
  },
  {
    nama: "Dedi Permana",
    jabatan: "Gondola",
    project: "Jakarta Integrated Terminal",
    cabang: "Jakarta",
    stars: 4,
    rater: "Client",
    ts: "2 days ago",
  },
  {
    nama: "Fitri Handayani",
    jabatan: "Cleaner",
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    stars: 5,
    rater: "Client",
    ts: "2 days ago",
  },
  {
    nama: "Agus Wahyudi",
    jabatan: "SPV",
    project: "Transmart Sidoarjo",
    cabang: "Jawa Timur",
    stars: 4,
    rater: "Supervisor",
    ts: "3 days ago",
  },
  {
    nama: "Maya Lestari",
    jabatan: "Cleaner",
    project: "Cibinong City Mall",
    cabang: "Jakarta",
    stars: 5,
    rater: "Client",
    ts: "3 days ago",
  },
]

const STARS_CABANG = [
  { cabang: "Jakarta", avg: 4.7, total: 312 },
  { cabang: "Jawa Barat", avg: 4.5, total: 188 },
  { cabang: "Jawa Timur", avg: 4.6, total: 142 },
  { cabang: "Jawa Tengah", avg: 4.4, total: 98 },
  { cabang: "Sumatera", avg: 4.3, total: 76 },
  { cabang: "Bali", avg: 4.8, total: 54 },
]

const CABANG_PROJECTS: Record<string, {
  project: string
  avg: number
  total: number
}[]> = {
  Jakarta: [
    { project: "Ciputra World Jakarta Estate", avg: 4.9, total: 48 },
    { project: "Sequis Tower", avg: 4.6, total: 36 },
    { project: "Jakarta Integrated Terminal", avg: 4.7, total: 29 },
    { project: "Unilever Indonesia HO", avg: 4.5, total: 22 },
  ],
  "Jawa Barat": [
    { project: "Waterpark Lippo Cikarang", avg: 4.6, total: 31 },
    { project: "Piazza Grande", avg: 4.4, total: 24 },
    { project: "Cibinong City Mall 2", avg: 4.5, total: 18 },
  ],
  "Jawa Timur": [
    { project: "Transmart Rungkut Surabaya", avg: 4.7, total: 28 },
    { project: "Transmart Sidoarjo", avg: 4.5, total: 22 },
    { project: "Pertamina Tanjung Malang", avg: 4.6, total: 19 },
  ],
  "Jawa Tengah": [
    { project: "Transmart Setiabudi Smrg", avg: 4.3, total: 19 },
    { project: "Lippo Plaza Yogyakarta", avg: 4.5, total: 16 },
  ],
  Sumatera: [
    { project: "Transmart Pekanbaru", avg: 4.4, total: 21 },
    { project: "Transmart Pangkal Pinang", avg: 4.2, total: 16 },
  ],
  Bali: [
    { project: "Four Seasons Jimbaran", avg: 4.9, total: 18 },
    { project: "Discovery Mall", avg: 4.7, total: 14 },
  ],
}

function StarRatingRow({ size, filled }: { size: number; filled: number }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{
            fontSize: size,
            color: i < filled ? STAR_COLOR : "#D1D5DB",
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  )
}

function QRCorner({
  t,
  r,
  b,
  l,
}: {
  t?: number
  r?: number
  b?: number
  l?: number
}) {
  return (
    <div
      style={{
        position: "absolute",
        width: 24,
        height: 24,
        top: t !== undefined ? t : "auto",
        right: r !== undefined ? r : "auto",
        bottom: b !== undefined ? b : "auto",
        left: l !== undefined ? l : "auto",
        borderTop: t !== undefined ? `3px solid ${ORANGE}` : "none",
        borderBottom: b !== undefined ? `3px solid ${ORANGE}` : "none",
        borderLeft: l !== undefined ? `3px solid ${ORANGE}` : "none",
        borderRight: r !== undefined ? `3px solid ${ORANGE}` : "none",
      }}
    />
  )
}

type StarsScope = "nasional" | "cabang" | "project"

function CarefastStarsCard({
  T,
  card,
  onOpen,
}: {
  T: any
  card: object
  onOpen: () => void
}) {
  return (
    <button
      onClick={onOpen}
      className="w-full text-left active:scale-[0.98] transition-all"
    >
      <div className="rounded-2xl overflow-hidden" style={card}>
        {/* Header row */}
        <div
          className="flex items-center justify-between px-4 pt-4 pb-3"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div className="flex items-center gap-2.5">
            <span style={{ fontSize: 22, lineHeight: 1 }}>⭐</span>
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                Carefast Stars
              </p>
              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                Ratings from clients &amp; supervisors
              </p>
            </div>
          </div>
          <ChevronRightRoundedIcon sx={{ fontSize: 18, color: T.textFaint }} />
        </div>

        {/* Score body */}
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-end gap-3 mb-1">
            <div className="flex items-baseline gap-1">
              <span
                style={{
                  color: STAR_COLOR,
                  fontWeight: 900,
                  fontSize: 34,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                3.7
              </span>
              <span style={{ color: T.textFaint, fontSize: 11 }}>/5.0</span>
            </div>
            <StarRatingRow size={16} filled={4} />
          </div>
          <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 10 }}>
            10,019 ratings · 461 MPs rated
          </p>
          <span style={{ color: STAR_COLOR, fontWeight: 800, fontSize: 11 }}>
            Tap to view by branch →
          </span>
        </div>
      </div>
    </button>
  )
}

// ── Widget helpers (named components to avoid IIFE-in-JSX) ───────────────────
function PeoplePulseWidget({ T, onHC }: { T: AppTheme; onHC: () => void }) {
  const card: React.CSSProperties = {
    background: T.card,
    border: `1px solid ${PURPLE}25`,
  }
  const cabData = HC_CABANG.map((cab) => {
    const colMap: Record<string, string> = {
      Jakarta: ORANGE,
      "Jawa Barat": BLUE,
      "Jawa Tengah": TEAL,
      "Jawa Timur": PURPLE,
      Sumatera: GREEN,
      Bali: RED,
    }
    const total = HC_DATA.filter(
      (m) => m.cabang === cab && m.status !== "resign",
    ).length
    const newc = HC_DATA.filter(
      (m) => m.cabang === cab && m.status === "newcomer",
    ).length
    return { cab, total, newc, color: colMap[cab] ?? ORANGE }
  })
  const maxTotal = Math.max(...cabData.map((c) => c.total), 1)
  return (
    <button
      onClick={onHC}
      className="w-full text-left active:scale-[0.98] transition-all"
    >
      <div className="rounded-2xl overflow-hidden" style={card}>
        <div
          className="px-3.5 pt-3 pb-2 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg,${PURPLE}15 0%,${BLUE}10 100%)`,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${PURPLE}25` }}
            >
              <PeopleAltRoundedIcon sx={{ fontSize: 15, color: PURPLE }} />
            </div>
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 12,
                  fontFamily: FPOP,
                }}
              >
                People Pulse
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                National · tap for full details
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span
              style={{
                color: PURPLE,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              {HC_DATA.filter(
                (m) => m.status !== "resign",
              ).length.toLocaleString()}
            </span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>MP</span>
            <ChevronRightRoundedIcon
              sx={{ fontSize: 14, color: T.textFaint }}
            />
          </div>
        </div>
        <div className="px-3 py-2.5 flex flex-col gap-1.5">
          {cabData.map((c) => (
            <div key={c.cab} className="flex items-center gap-2">
              <span
                style={{
                  color: c.color,
                  fontWeight: 800,
                  fontSize: 9,
                  width: 58,
                  flexShrink: 0,
                }}
              >
                {c.cab.replace("Jawa ", "J.")}
              </span>
              <div
                className="flex-1 rounded-full overflow-hidden"
                style={{ height: 7, background: T.trackColor }}
              >
                <div
                  style={{
                    width: `${Math.round((c.total / maxTotal) * 100)}%`,
                    height: "100%",
                    background: c.color,
                    borderRadius: 9999,
                  }}
                />
              </div>
              <span
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 10,
                  fontFamily: FPOP,
                  width: 32,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {c.total}
              </span>
              {c.newc > 0 && (
                <span
                  style={{
                    color: TEAL,
                    fontSize: 8,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  +{c.newc}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </button>
  )
}

function RekapPeriodicWidget({
  T,
  onPeriodic,
}: {
  T: AppTheme
  onPeriodic: () => void
}) {
  // Today's data (12 Aug 2026)
  const todayPlan = 2000
  const todayDone = 700
  const todayBelum = todayPlan - todayDone
  const todayPct = Math.round((todayDone / todayPlan) * 100)

  // Monthly totals
  const monthPlan = 2000
  const monthDone = 700
  const monthPct = Math.round((monthDone / monthPlan) * 100)

  // SVG donut: r=38, cx=cy=44, strokeWidth=14
  const R = 38
  const CX = 44
  const CY = 44
  const SW = 14
  const circ = 2 * Math.PI * R
  const donePct = todayDone / todayPlan
  const belumPct = todayBelum / todayPlan
  const doneLen = circ * donePct
  const belumLen = circ * belumPct

  return (
    <button
      onClick={onPeriodic}
      className="w-full text-left active:scale-[0.98] transition-all"
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: T.card, border: `1px solid ${TEAL}30` }}
      >
        {/* Header */}
        <div
          className="px-3.5 pt-3 pb-2.5 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg,${TEAL}15 0%,${GREEN}08 100%)`,
            borderBottom: `1px solid ${T.divider}`,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${TEAL}25` }}
            >
              <AssignmentTurnedInRoundedIcon
                sx={{ fontSize: 15, color: TEAL }}
              />
            </div>
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 12,
                  fontFamily: FPOP,
                }}
              >
                Rekap Pekerjaan Periodic
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                Today · 12 August 2026
              </p>
            </div>
          </div>
          <ChevronRightRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
        </div>

        <div className="px-3.5 py-3 flex items-center gap-3">
          {/* Donut chart */}
          <div
            className="flex-shrink-0"
            style={{ position: "relative", width: 88, height: 88 }}
          >
            <svg width={88} height={88} style={{ transform: "rotate(-90deg)" }}>
              {/* Track */}
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={T.trackColor}
                strokeWidth={SW}
              />
              {/* Done segment (teal/green) */}
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={GREEN}
                strokeWidth={SW}
                strokeDasharray={`${doneLen} ${circ - doneLen}`}
                strokeLinecap="butt"
              />
              {/* Belum segment (red) — offset after done */}
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={RED}
                strokeWidth={SW}
                strokeDasharray={`${belumLen} ${circ - belumLen}`}
                strokeDashoffset={-doneLen}
                strokeLinecap="butt"
              />
            </svg>
            {/* Center text */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <p
                style={{
                  color: todayPct >= 80 ? GREEN : todayPct >= 60 ? ORANGE : RED,
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                {todayPct}%
              </p>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 7,
                  lineHeight: 1.2,
                  marginTop: 1,
                }}
              >
                today
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 flex flex-col gap-1.5">
            {/* Belum — emphasized */}
            <div
              className="rounded-xl px-2.5 py-2 flex items-center gap-2"
              style={{ background: `${RED}12`, border: `1px solid ${RED}25` }}
            >
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: RED }}
              />
              <div className="flex-1">
                <p
                  style={{
                    color: RED,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {todayBelum}{" "}
                  <span style={{ fontSize: 9, fontWeight: 700 }}>pending</span>
                </p>
                <p style={{ color: RED, fontSize: 8, opacity: 0.8 }}>
                  Not yet done today
                </p>
              </div>
            </div>
            {/* Done */}
            <div className="flex items-center gap-2 px-1">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: GREEN }}
              />
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                <span style={{ color: GREEN, fontWeight: 800 }}>
                  {todayDone}
                </span>{" "}
                selesai dari {todayPlan} planning
              </p>
            </div>
            {/* Monthly summary */}
            <div
              className="flex items-center gap-2 px-1 pt-0.5"
              style={{ borderTop: `1px solid ${T.divider}` }}
            >
              <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                This month:{" "}
                <span style={{ color: TEAL, fontWeight: 800 }}>
                  {monthDone}/{monthPlan}
                </span>{" "}
                <span style={{ color: ORANGE, fontWeight: 700 }}>
                  {monthPct}%
                </span>
              </p>
            </div>
          </div>
        </div>
        {/* View Latest footer */}
        <div
          className="px-4 pb-3 pt-0.5"
          style={{ borderTop: `1px solid ${T.divider}` }}
        >
          <span style={{ color: TEAL, fontWeight: 800, fontSize: 11 }}>
            View Latest →
          </span>
        </div>
      </div>
    </button>
  )
}

// ── BERANDA ───────────────────────────────────────────────────────────────────
function BerandaScreen({
  hh,
  mm,
  ss,
  checkedIn,
  checkInTime,
  checkOutTime,
  onIn,
  onOut,
  onCftalk,
  onCftalkWithState,
  onAbsensi,
  onProyek,
  onHC,
  onCheckinPage,
  onAbsensiDrill,
  onMgmtPage,
  onGoProfile,
  onGoLaporan,
  onPeriodic,
  onWorkScope,
  onApproval,
  onNotif,
  onStars,
  onAnnouncement,
  onAttendance,
  onMgmtInsight,
  onToilet,
}: {
  hh: string
  mm: string
  ss: string
  checkedIn: boolean
  checkInTime: string | null
  checkOutTime: string | null
  onIn: () => void
  onOut: () => void
  onCftalk: () => void
  onAbsensi: () => void
  onProyek: () => void
  onHC: () => void
  onCftalkWithState: (
    type: "cf" | "ct",
    drillView?: "none" | "feed" | "respon" | "customers",
    filter?: "semua" | "menunggu" | "proses" | "selesai" | "finish",
  ) => void
  onCheckinPage: (mode: "in" | "out") => void
  onAbsensiDrill: () => void
  onMgmtPage: () => void
  onGoProfile: () => void
  onGoLaporan: () => void
  onPeriodic: () => void
  onWorkScope: () => void
  onApproval: () => void
  onNotif: () => void
  onStars: () => void
  onAnnouncement: () => void
  onAttendance: () => void
  onMgmtInsight: () => void
  onToilet: () => void
}) {
  const { T } = useTheme()
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }
  const [showQuickMenu, setShowQuickMenu] = useState(false)
  const [showQRRating, setShowQRRating] = useState(false)
  const [widgetIdx, setWidgetIdx] = useState(0)
  const wDrag = useRef<number | null>(null)

  const QUICK_MENUS = [
    {
      label: "Work Pulse",
      sub: "National Attendance",
      Icon: MonitorHeartRoundedIcon,
      grad: `linear-gradient(135deg,${ORANGE} 0%,#FB923C 100%)`,
      shadow: ORANGE,
      action: () => {
        setShowQuickMenu(false)
        onAbsensiDrill()
      },
    },
    {
      label: "Visit Board",
      sub: "Management",
      Icon: EditCalendarRoundedIcon,
      grad: `linear-gradient(135deg,${BLUE}   0%,#60A5FA 100%)`,
      shadow: BLUE,
      action: () => {
        setShowQuickMenu(false)
        onMgmtPage()
      },
    },
    {
      label: "CFTalk & CTalk",
      sub: "Finding Reports",
      Icon: ForumRoundedIcon,
      grad: `linear-gradient(135deg,${GREEN}  0%,#4ADE80 100%)`,
      shadow: GREEN,
      action: () => {
        setShowQuickMenu(false)
        onCftalk()
      },
    },
    {
      label: "People Pulse",
      sub: "National Manpower",
      Icon: PeopleAltRoundedIcon,
      grad: `linear-gradient(135deg,${PURPLE} 0%,#A78BFA 100%)`,
      shadow: PURPLE,
      action: () => {
        setShowQuickMenu(false)
        onHC()
      },
    },
    {
      label: "National Projects",
      sub: "Project List",
      Icon: LocationCityRoundedIcon,
      grad: `linear-gradient(135deg,${TEAL}   0%,#2DD4BF 100%)`,
      shadow: TEAL,
      action: () => {
        setShowQuickMenu(false)
        onProyek()
      },
    },
    {
      label: "Work Scope",
      sub: "Project Detail",
      Icon: AssignmentTurnedInRoundedIcon,
      grad: `linear-gradient(135deg,#EC4899 0%,#F472B6 100%)`,
      shadow: "#EC4899",
      action: () => {
        setShowQuickMenu(false)
        onWorkScope()
      },
    },
    {
      label: "Rekap Periodic",
      sub: "Pekerjaan Periodik",
      Icon: AssignmentTurnedInRoundedIcon,
      grad: `linear-gradient(135deg,#F59E0B   0%,#FCD34D 100%)`,
      shadow: "#F59E0B",
      action: () => {
        setShowQuickMenu(false)
        onPeriodic()
      },
    },
    {
      label: "Approval",
      sub: "Berita Acara",
      Icon: DoneAllRoundedIcon,
      grad: `linear-gradient(135deg,#8B5CF6   0%,#6366F1 100%)`,
      shadow: "#8B5CF6",
      action: () => {
        setShowQuickMenu(false)
        onApproval()
      },
    },
    {
      label: "Carefast Stars",
      sub: "Rating Karyawan",
      Icon: EmojiEventsRoundedIcon,
      grad: `linear-gradient(135deg,#EAB308   0%,#FDE047 100%)`,
      shadow: "#EAB308",
      action: () => {
        setShowQuickMenu(false)
        onStars()
      },
    },
    {
      label: "Attendance",
      sub: "My Attendance Stats",
      Icon: EventAvailableRoundedIcon,
      grad: `linear-gradient(135deg,${TEAL}   0%,#2DD4BF 100%)`,
      shadow: TEAL,
      action: () => {
        setShowQuickMenu(false)
        onAttendance()
      },
    },
    {
      label: "Management Insight",
      sub: "Executive Operations",
      Icon: AssessmentRoundedIcon,
      grad: `linear-gradient(135deg,#7C3AED   0%,#A855F7 100%)`,
      shadow: "#7C3AED",
      action: () => {
        setShowQuickMenu(false)
        onMgmtInsight()
      },
    },
    {
      label: "Toilet",
      sub: "Live Availability",
      Icon: WcRoundedIcon,
      grad: `linear-gradient(135deg,#0891B2   0%,#2DD4BF 100%)`,
      shadow: "#0891B2",
      action: () => {
        setShowQuickMenu(false)
        onToilet()
      },
    },
  ]

  return (
    <div style={{ background: T.bg, transition: "background 0.35s" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-3 pb-4">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onGoProfile}
            className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 active:opacity-80 transition-all"
            style={{ border: `2px solid ${ORANGE}`, padding: 0 }}
          >
            <img
              src="https://picsum.photos/seed/teuku/80/80"
              alt="Profil"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                const el = e.target as HTMLImageElement
                el.style.display = "none"
                ;(el.parentElement as HTMLElement).style.background = `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`
                ;(el.parentElement as HTMLElement).innerHTML =
                  "<span style='color:white;font-weight:900;font-size:13px;display:flex;align-items:center;justify-content:center;width:100%;height:100%'>TR</span>"
              }}
            />
          </button>
          <div>
            <div className="flex items-center gap-1">
              <WbSunnyRoundedIcon sx={{ fontSize: 12, color: ORANGE2 }} />
              <p style={{ color: T.textSub, fontSize: 11, fontWeight: 600 }}>
                Good Morning
              </p>
            </div>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
                lineHeight: 1.2,
              }}
            >
              Teuku Riski Rinaldi
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* QR Rating Karyawan */}
          <button
            onClick={() => setShowQRRating(true)}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
            style={{
              background: `${ORANGE}18`,
              border: `1.5px solid ${ORANGE}40`,
            }}
          >
            <QrCode2RoundedIcon sx={{ fontSize: 18, color: ORANGE }} />
          </button>
          {/* Announcements */}
          <div className="relative">
            <button
              onClick={onAnnouncement}
              className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <CampaignRoundedIcon sx={{ fontSize: 19, color: T.textSub }} />
            </button>
            <div
              className="absolute top-1 right-1 w-2 h-2 rounded-full pointer-events-none"
              style={{ background: ORANGE, border: `2px solid ${T.bg}` }}
            />
          </div>
          {/* Notification */}
          <div className="relative">
            <button
              onClick={onNotif}
              className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <NotificationsRoundedIcon
                sx={{ fontSize: 19, color: T.textSub }}
              />
            </button>
            <div
              className="absolute top-1 right-1 w-2 h-2 rounded-full pointer-events-none"
              style={{ background: RED, border: `2px solid ${T.bg}` }}
            />
          </div>
        </div>
      </div>

      {/* QR Rating Modal */}
      {showQRRating && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
          onClick={() => setShowQRRating(false)}
        >
          <div
            className="w-full rounded-3xl overflow-hidden"
            style={{ background: T.card }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 pt-5 pb-3 flex items-center justify-between">
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: FPOP,
                  }}
                >
                  QR Rating Karyawan
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  Scan untuk memberikan rating bintang
                </p>
              </div>
              <button
                onClick={() => setShowQRRating(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: T.inputBg }}
              >
                <CloseRoundedIcon sx={{ fontSize: 16, color: T.textSub }} />
              </button>
            </div>
            <div className="flex items-center justify-center px-8 py-4">
              <div
                className="relative w-48 h-48 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${ORANGE}10`,
                  border: `2px dashed ${ORANGE}60`,
                }}
              >
                <QRCorner t={8} l={8} />
                <QRCorner t={8} r={8} />
                <QRCorner b={8} l={8} />
                <QRCorner b={8} r={8} />
                <div className="flex flex-col items-center gap-2">
                  <QrCode2RoundedIcon
                    sx={{ fontSize: 64, color: ORANGE, opacity: 0.5 }}
                  />
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      textAlign: "center",
                    }}
                  >
                    Arahkan kamera ke QR karyawan
                  </p>
                </div>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                className="w-full py-3 rounded-2xl font-black text-white text-sm flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
                }}
              >
                <QrCodeScannerRoundedIcon sx={{ fontSize: 18 }} />
                <span style={{ fontFamily: FPOP }}>Buka Kamera Scanner</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Today's Activity card — compact check-in */}
      <div className="px-4 mb-3">
        <div className="rounded-2xl overflow-hidden" style={card}>
          <div
            className="h-1"
            style={{
              background: checkOutTime
                ? GREEN
                : checkedIn
                  ? ORANGE
                  : T.trackColor,
            }}
          />
          <div className="px-4 pt-2.5 pb-2.5">
            <div className="flex items-center justify-between mb-2.5">
              <button
                onClick={onGoLaporan}
                className="flex items-center gap-1.5 active:opacity-70 transition-all"
              >
                <p
                  style={{
                    color: ORANGE,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.07em",
                  }}
                >
                  SNAPSHOT
                </p>
                <ChevronRightRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
              </button>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Mon, 07 Jul 2026
              </p>
            </div>
            {/* Single row: Masuk · Keluar · Durasi */}
            <div className="grid grid-cols-3 gap-2 mb-2.5">
              {[
                { label: "Check In", val: checkInTime, color: GREEN },
                { label: "Check Out", val: checkOutTime, color: ORANGE },
                {
                  label: "Duration",
                  val:
                    checkInTime && !checkOutTime
                      ? "0h 0m"
                      : checkOutTime
                        ? "7h 37m"
                        : null,
                  color: BLUE,
                },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl py-2 text-center"
                  style={{ background: T.inputBg }}
                >
                  <p
                    style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
                  >
                    {c.label}
                  </p>
                  <p
                    style={{
                      color: c.val ? c.color : T.textFaint,
                      fontWeight: 900,
                      fontSize: 14,
                      fontFamily: FPOP,
                      lineHeight: 1.3,
                    }}
                  >
                    {c.val ?? "--:--"}
                  </p>
                </div>
              ))}
            </div>
            {/* CTA */}
            {!checkOutTime ? (
              <button
                onClick={() => onCheckinPage(checkedIn ? "out" : "in")}
                className="w-full py-3 rounded-xl font-black text-white text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                style={{
                  background: checkedIn
                    ? `linear-gradient(135deg,${RED} 0%,#DC2626 100%)`
                    : `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
                  fontFamily: FPOP,
                  boxShadow: checkedIn
                    ? "0 4px 14px rgba(239,68,68,0.35)"
                    : "0 4px 14px rgba(249,115,22,0.4)",
                }}
              >
                {checkedIn ? (
                  <>
                    <LogoutRoundedIcon sx={{ fontSize: 16 }} /> Check Out
                  </>
                ) : (
                  <>
                    <LoginRoundedIcon sx={{ fontSize: 16 }} /> Check In Now
                  </>
                )}
              </button>
            ) : (
              <div
                className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2"
                style={{
                  background: `${GREEN}15`,
                  border: `1px solid ${GREEN}25`,
                }}
              >
                <CheckCircleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
                <span style={{ color: GREEN, fontSize: 12, fontWeight: 800 }}>
                  Today's attendance recorded
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Early Check-in Rank Card ── */}
      <RankCard checkInTime={checkInTime} />

      {/* ── Quick Menu Toggle ── */}
      <div className="px-4 mb-3">
        <button
          onClick={() => setShowQuickMenu((v) => !v)}
          className="w-full py-2.5 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          style={
            showQuickMenu
              ? {
                  background: `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
                  boxShadow: `0 4px 20px ${ORANGE}40`,
                }
              : {
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                  boxShadow: `0 2px 8px ${ORANGE}12`,
                }
          }
        >
          {showQuickMenu ? (
            <CloseRoundedIcon sx={{ fontSize: 16, color: "white" }} />
          ) : (
            <AppsRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
          )}
          <span
            style={{
              fontWeight: 900,
              fontSize: 11,
              fontFamily: FPOP,
              color: showQuickMenu ? "white" : T.text,
            }}
          >
            {showQuickMenu ? "Tutup Quick Menu" : "Quick Menu"}
          </span>
          {!showQuickMenu && (
            <div className="flex gap-0.5 ml-1">
              {[ORANGE, GREEN, BLUE, PURPLE].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: 2,
                    background: c,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      </div>

      {/* ── Quick Menu Grid + Carousel (only when open) ── */}
      {showQuickMenu && (
        <>
          <div className="px-4 pb-3">
            <div className="grid grid-cols-4 gap-3">
              {QUICK_MENUS.map((m, i) => (
                <button
                  key={i}
                  onClick={m.action}
                  className="flex flex-col items-center gap-1.5 active:scale-90 transition-all"
                >
                  <div
                    className="w-full rounded-2xl flex items-center justify-center"
                    style={{
                      background: m.grad,
                      aspectRatio: "1/1",
                      boxShadow: `0 6px 16px ${m.shadow}50`,
                    }}
                  >
                    <m.Icon sx={{ fontSize: 30, color: "white" }} />
                  </div>
                  <p
                    style={{
                      color: T.text,
                      fontSize: 9,
                      fontWeight: 800,
                      textAlign: "center",
                      lineHeight: 1.25,
                      wordBreak: "break-word",
                    }}
                  >
                    {m.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Widget Carousel — below the grid */}
          <div
            className="mx-4 mb-2"
            style={{ height: 1, background: T.divider }}
          />
          <div className="mb-1">
            <div className="flex items-center justify-between px-4 mb-2">
              <div className="flex gap-1.5 items-center">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    onClick={() => setWidgetIdx(i)}
                    style={{
                      width: i === widgetIdx ? 20 : 7,
                      height: 7,
                      borderRadius: 9999,
                      background: i === widgetIdx ? ORANGE : T.trackColor,
                      transition: "all 0.25s",
                      flexShrink: 0,
                    }}
                  />
                ))}
              </div>
              <span
                style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
              >
                {
                  [
                    "Work Pulse",
                    "Visit Board",
                    "CFTalk & CTalk",
                    "People Pulse",
                    "Rekap Periodic",
                    "Carefast Stars",
                  ][widgetIdx]
                }
              </span>
            </div>
            <div
              className="px-4"
              onPointerDown={(e) => {
                wDrag.current = e.clientX
              }}
              onPointerUp={(e) => {
                if (wDrag.current === null) return
                const dx = e.clientX - wDrag.current
                wDrag.current = null
                if (Math.abs(dx) < 28) return
                setWidgetIdx((prev) =>
                  dx < 0 ? Math.min(5, prev + 1) : Math.max(0, prev - 1),
                )
              }}
              style={{ touchAction: "pan-y", userSelect: "none" }}
            >
              {widgetIdx === 0 && (
                <AbsensiNationalMiniChart onDrillOpen={onAbsensiDrill} />
              )}
              {widgetIdx === 1 && <MgmtScheduleCard onOpenPage={onMgmtPage} />}
              {widgetIdx === 2 && (
                <CFtalkChartCard
                  onOpen={onCftalk}
                  onOpenWithState={onCftalkWithState}
                />
              )}
              {widgetIdx === 3 && <PeoplePulseWidget T={T} onHC={onHC} />}
              {widgetIdx === 4 && (
                <RekapPeriodicWidget T={T} onPeriodic={onPeriodic} />
              )}
              {widgetIdx === 5 && (
                <CarefastStarsCard T={T} card={card} onOpen={onStars} />
              )}
            </div>
            <div className="flex items-center justify-between px-4 mt-2 pb-4">
              <button
                onClick={() => setWidgetIdx((p) => Math.max(0, p - 1))}
                className="flex items-center gap-1 px-3 py-1 rounded-xl active:opacity-60 transition-all"
                style={{ opacity: widgetIdx > 0 ? 1 : 0.25 }}
              >
                <ChevronLeftRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
                <span style={{ color: ORANGE, fontSize: 9, fontWeight: 800 }}>
                  Previous
                </span>
              </button>
              <button
                onClick={() => setWidgetIdx((p) => Math.min(5, p + 1))}
                className="flex items-center gap-1 px-3 py-1 rounded-xl active:opacity-60 transition-all"
                style={{ opacity: widgetIdx < 5 ? 1 : 0.25 }}
              >
                <span style={{ color: ORANGE, fontSize: 9, fontWeight: 800 }}>
                  Next
                </span>
                <ChevronRightRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── Normal home content (only when Quick Menu closed) ── */}
      {!showQuickMenu && (
        <>
          {/* ── Full home content (scrollable) ── */}

          <AbsensiNationalMiniChart onDrillOpen={onAbsensiDrill} />
          <MgmtScheduleCard onOpenPage={onMgmtPage} />
          <CFtalkChartCard
            onOpen={onCftalk}
            onOpenWithState={onCftalkWithState}
          />

          <div className="px-4 mb-3 flex flex-col gap-3">
            <PeoplePulseWidget T={T} onHC={onHC} />

            {/* National Projects */}
            <button
              onClick={onProyek}
              className="w-full text-left active:scale-[0.98] transition-all"
            >
              <div
                className="rounded-2xl p-3.5"
                style={{ background: T.card, border: `1px solid ${BLUE}20` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${BLUE}18` }}
                    >
                      <WorkRoundedIcon sx={{ fontSize: 15, color: BLUE }} />
                    </div>
                    <div>
                      <p
                        style={{ color: T.text, fontWeight: 800, fontSize: 12 }}
                      >
                        National Projects
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        Tap to view by Branch → Project
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        color: BLUE,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                      }}
                    >
                      989
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 9 }}>
                      projects
                    </span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-2.5 flex-wrap">
                  {[
                    { label: "Jakarta", val: 400, color: ORANGE },
                    { label: "West Java", val: 187, color: BLUE },
                    { label: "East Java", val: 164, color: PURPLE },
                    { label: "Others", val: 238, color: TEAL },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center gap-1 px-2 py-1 rounded-full"
                      style={{ background: `${c.color}15` }}
                    >
                      <div
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: c.color,
                        }}
                      />
                      <span
                        style={{ color: c.color, fontSize: 9, fontWeight: 700 }}
                      >
                        {c.label}
                      </span>
                      <span
                        style={{ color: T.text, fontSize: 9, fontWeight: 900 }}
                      >
                        {c.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </button>

            {/* Detail Work Scope */}
            <WorkScopeCard onOpen={onWorkScope} />

            <RekapPeriodicWidget T={T} onPeriodic={onPeriodic} />
          </div>

          <div className="px-4 pb-6">
            <CarefastStarsCard T={T} card={card} onOpen={onStars} />
          </div>
        </>
      )}
    </div>
  )
}
