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
import HomeRoundedIcon from "@mui/icons-material/HomeRounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded"
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded"
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded"
import SendRoundedIcon from "@mui/icons-material/SendRounded"
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded"
import HourglassEmptyRoundedIcon from "@mui/icons-material/HourglassEmptyRounded"
import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded"
import LoginRoundedIcon from "@mui/icons-material/LoginRounded"
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import QrCodeScannerRoundedIcon from "@mui/icons-material/QrCodeScannerRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded"
import ForumRoundedIcon from "@mui/icons-material/ForumRounded"
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded"
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded"
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded"
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded"
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded"
import AddRoundedIcon from "@mui/icons-material/AddRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import EditCalendarRoundedIcon from "@mui/icons-material/EditCalendarRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded"
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded"
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded"
import DonutLargeRoundedIcon from "@mui/icons-material/DonutLargeRounded"
import CameraAltRoundedIcon from "@mui/icons-material/CameraAltRounded"
import GpsFixedRoundedIcon from "@mui/icons-material/GpsFixedRounded"
import NavigationRoundedIcon from "@mui/icons-material/NavigationRounded"
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded"
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded"
import CheckRoundedIcon from "@mui/icons-material/CheckRounded"
import GroupAddRoundedIcon from "@mui/icons-material/GroupAddRounded"
import AppsRoundedIcon from "@mui/icons-material/AppsRounded"
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded"
import MonitorHeartRoundedIcon from "@mui/icons-material/MonitorHeartRounded"
import EditRoundedIcon from "@mui/icons-material/EditRounded"

// AppTheme, ThemeCtx, useTheme, colors, fmt2, FPOP, FJAK imported from ./theme
// BatikBand, ArcGauge imported from ./shared
// KalenderScreen imported from ./KalenderScreen
// LaporanScreen imported from ./LaporanScreen
// AppTheme is a type import — used via the imports above
import {
  HC_DATA,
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
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded"
import MyAttendanceScreen from "./MyAttendanceScreen"
import ManagementInsightScreen from "./ManagementInsightScreen" // reload
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded"
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded"
import WcRoundedIcon from "@mui/icons-material/WcRounded"
import ToiletScreen from "./ToiletScreen"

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
  const [detailMP, setDetailMP] = useState<MPData | null>(null)
  const [mpFilter, setMpFilter] =
    useState<"semua" | "hadir" | "terlambat" | "belum">("belum")
  const [showNasionalProj, setShowNasionalProj] = useState(false)
  const [nasSearch, setNasSearch] = useState("")
  const [showNasSearch, setShowNasSearch] = useState(false)
  const [cabSearch, setCabSearch] = useState("")
  const [showCabSearch, setShowCabSearch] = useState(false)
  const [attendHistOpen, setAttendHistOpen] = useState(false)
  const [attendPhotoPopup, setAttendPhotoPopup] = useState<{
    photo: string
    date: string
    checkIn: string
    checkOut: string | null
  } | null>(null)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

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
      return
    }
    if (level === "project") {
      setLevel("cabang")
      return
    }
    if (level === "cabang") {
      setLevel("nasional")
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
    const displayList =
      mpFilter === "hadir"
        ? ps.list.filter((m) => m.absenStatus === "hadir")
        : mpFilter === "terlambat"
          ? ps.list.filter((m) => m.absenStatus === "terlambat")
          : mpFilter === "belum"
            ? ps.list.filter((m) => m.absenStatus === "belum")
            : ps.list
    const pct = ps.total > 0 ? Math.round((ps.sudah / ps.total) * 100) : 0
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
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} ·{" "}
                {ps.total} MP
              </p>
            </div>
            <div
              className="relative flex-shrink-0"
              style={{ width: 44, height: 44 }}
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
            </div>
          </div>
          {/* Filter tabs */}
          <div className="flex gap-1.5 px-4 pb-3">
            {[
              {
                key: "semua" as const,
                label: "Semua",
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
          <div style={{ height: 1, background: T.divider }} />
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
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
        </div>
      </div>
    )
  }

  // ── Cabang project list ────────────────────────────────────────────────────
  if (level === "cabang" && selCabang) {
    const projects = _PROJ_HC[selCabang] ?? []
    const cs = getCabangStats(selCabang)
    const pct = cs.total > 0 ? Math.round((cs.sudah / cs.total) * 100) : 0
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
                {selCabang}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {SHIFT_ICONS_TXT[selShift]} Shift {SHIFT_LABELS[selShift]} ·{" "}
                {projects.length} Project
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
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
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
                    setMpFilter("belum")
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
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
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
      </div>
      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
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

function StarRatingRow({ size, filled }: { size: number filled: number }) {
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
function PeoplePulseWidget({ T, onHC }: { T: AppTheme onHC: () => void }) {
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
