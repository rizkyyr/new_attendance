import { useState } from "react"
import {
  useTheme,
  ORANGE,
  BLUE,
  GREEN,
  RED,
  PURPLE,
  TEAL,
  PINK,
  FPOP,
} from "./theme"
import { BatikBand } from "./shared"
import { photoFromNuc } from "./appData"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import CancelRoundedIcon from "@mui/icons-material/CancelRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded"

// ── CURRENT USER ──────────────────────────────────────────────────────────────
const ME = {
  name: "Teuku Riski Rinaldi",
  nuc: "CF-AM-0801",
  title: "Area Manager",
  unit: "Carefast HO",
  sign: "Teuku R.",
}

// ── LEAVE ─────────────────────────────────────────────────────────────────────
type LeaveStatus = "pending" | "approved" | "rejected"
type LeaveType = "annual" | "sick" | "emergency" | "personal" | "maternity"

interface LeaveRequest {
  id: string
  no: number
  empName: string
  nuc: string
  jabatan: string
  project: string
  leaveType: LeaveType
  dateFrom: string
  dateTo: string
  days: number
  reason: string
  status: LeaveStatus
  submittedDate: string
  approvedDate?: string
}

const LEAVE_CFG: Record<LeaveType, {
  label: string
  color: string
  icon: string
}> = {
  annual: { label: "Annual Leave", color: BLUE, icon: "🏖️" },
  sick: { label: "Sick Leave", color: RED, icon: "🤒" },
  emergency: { label: "Emergency Leave", color: ORANGE, icon: "🚨" },
  personal: { label: "Personal Leave", color: PURPLE, icon: "👤" },
  maternity: { label: "Maternity Leave", color: PINK, icon: "👶" },
}

const STATUS_CFG: Record<LeaveStatus, {
  label: string
  color: string
  bg: string
}> = {
  pending: { label: "Pending", color: ORANGE, bg: `${ORANGE}15` },
  approved: { label: "Approved", color: GREEN, bg: `${GREEN}12` },
  rejected: { label: "Rejected", color: RED, bg: `${RED}12` },
}

const LEAVES: LeaveRequest[] = [
  {
    id: "lv01",
    no: 1,
    empName: "Siti Aminah",
    nuc: "CF-1082345",
    jabatan: "Cleaner",
    project: "The Papilion Kemang",
    leaveType: "annual",
    dateFrom: "2026-07-21",
    dateTo: "2026-07-23",
    days: 3,
    reason: "Family gathering — scheduled reunion out of town",
    status: "pending",
    submittedDate: "2026-07-20",
  },
  {
    id: "lv02",
    no: 2,
    empName: "Ahmad Ridwan",
    nuc: "CF-1075821",
    jabatan: "Team Leader",
    project: "Ciputra World Jakarta Estate",
    leaveType: "sick",
    dateFrom: "2026-07-19",
    dateTo: "2026-07-20",
    days: 2,
    reason: "Fever and flu — doctor's certificate attached",
    status: "pending",
    submittedDate: "2026-07-18",
  },
  {
    id: "lv03",
    no: 3,
    empName: "Fitri Handayani",
    nuc: "CF-1091203",
    jabatan: "Gondola",
    project: "Sequis Tower",
    leaveType: "personal",
    dateFrom: "2026-07-22",
    dateTo: "2026-07-23",
    days: 2,
    reason: "Personal matters requiring immediate attention",
    status: "pending",
    submittedDate: "2026-07-20",
  },
  {
    id: "lv04",
    no: 4,
    empName: "Rudi Hartono",
    nuc: "CF-1063917",
    jabatan: "SPV",
    project: "Big Mall Samarinda",
    leaveType: "annual",
    dateFrom: "2026-07-25",
    dateTo: "2026-07-27",
    days: 3,
    reason: "Annual leave — travel to hometown Makassar",
    status: "pending",
    submittedDate: "2026-07-20",
  },
  {
    id: "lv05",
    no: 5,
    empName: "Budi Santoso",
    nuc: "CF-1047632",
    jabatan: "Cleaner",
    project: "Transmart Setiabudi Semarang",
    leaveType: "annual",
    dateFrom: "2026-07-14",
    dateTo: "2026-07-18",
    days: 5,
    reason: "Annual holiday — trip to Yogyakarta with family",
    status: "approved",
    submittedDate: "2026-07-10",
    approvedDate: "2026-07-11",
  },
  {
    id: "lv06",
    no: 6,
    empName: "Rina Marlina",
    nuc: "CF-1058204",
    jabatan: "CS Senior Cleaner",
    project: "Jakarta Integrated Terminal",
    leaveType: "sick",
    dateFrom: "2026-07-08",
    dateTo: "2026-07-09",
    days: 2,
    reason: "Gastric illness — required rest and medication",
    status: "approved",
    submittedDate: "2026-07-07",
    approvedDate: "2026-07-07",
  },
  {
    id: "lv07",
    no: 7,
    empName: "Dewi Kartika",
    nuc: "CF-1039541",
    jabatan: "SPV",
    project: "Sequis Tower",
    leaveType: "emergency",
    dateFrom: "2026-07-05",
    dateTo: "2026-07-05",
    days: 1,
    reason: "Immediate family bereavement — grandmother passed away",
    status: "approved",
    submittedDate: "2026-07-05",
    approvedDate: "2026-07-05",
  },
  {
    id: "lv08",
    no: 8,
    empName: "Agus Supriyono",
    nuc: "CF-1028776",
    jabatan: "Cleaner",
    project: "Cibinong City Mall",
    leaveType: "annual",
    dateFrom: "2026-06-23",
    dateTo: "2026-06-29",
    days: 7,
    reason: "Extended holiday — Eid Adha family visit",
    status: "rejected",
    submittedDate: "2026-06-20",
  },
  {
    id: "lv09",
    no: 9,
    empName: "Lina Susanti",
    nuc: "CF-1066130",
    jabatan: "CS Senior Cleaner",
    project: "Unilever Indonesia HO",
    leaveType: "maternity",
    dateFrom: "2026-06-01",
    dateTo: "2026-08-31",
    days: 90,
    reason:
      "Maternity leave — childbirth 28 May 2026. Medical certificate attached.",
    status: "approved",
    submittedDate: "2026-05-25",
    approvedDate: "2026-05-26",
  },
  {
    id: "lv10",
    no: 10,
    empName: "Wahyu Santoso",
    nuc: "CF-1054388",
    jabatan: "Team Leader",
    project: "Cibinong City Mall 2",
    leaveType: "annual",
    dateFrom: "2026-06-15",
    dateTo: "2026-06-17",
    days: 3,
    reason: "Annual leave — attending sibling's wedding ceremony in Bandung",
    status: "rejected",
    submittedDate: "2026-06-12",
  },
]

// ── MANPOWER ──────────────────────────────────────────────────────────────────
type MpStatus = "pending" | "approved" | "rejected"

interface ManpowerRequest {
  id: string
  no: number
  createdBy: string
  createdByTitle: string
  createdByNuc: string
  isMine?: boolean
  project: string
  cabang: string
  forDate: string
  startTime: string
  duration: number
  totalMP: number
  role: string
  description: string
  status: MpStatus
  submittedDate: string
  approvedDate?: string
}

const MP_STATUS_CFG: Record<MpStatus, {
  label: string
  color: string
  bg: string
}> = {
  pending: { label: "Pending", color: ORANGE, bg: `${ORANGE}15` },
  approved: { label: "Approved", color: GREEN, bg: `${GREEN}12` },
  rejected: { label: "Rejected", color: RED, bg: `${RED}12` },
}

const MANPOWERS: ManpowerRequest[] = [
  {
    id: "mp01",
    no: 1,
    createdBy: "Budi Hartono",
    createdByTitle: "FM Jakarta",
    createdByNuc: "CF-FM-0112",
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    forDate: "2026-08-05",
    startTime: "07:00",
    duration: 8,
    totalMP: 3,
    role: "Cleaner",
    description:
      "Need replacement manpower for 3 employees on planned leave during the Ciputra event week. Area: lobby, corridor B1–B3.",
    status: "pending",
    submittedDate: "2026-07-20",
  },
  {
    id: "mp02",
    no: 2,
    createdBy: "Hendra Kusuma",
    createdByTitle: "FM Jawa Barat",
    createdByNuc: "CF-FM-0234",
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    forDate: "2026-08-10",
    startTime: "06:00",
    duration: 10,
    totalMP: 5,
    role: "Cleaner",
    description:
      "Weekend peak visitor period requires additional cleaning crew for pool area, changing rooms, and food court zone.",
    status: "pending",
    submittedDate: "2026-07-19",
  },
  {
    id: "mp03",
    no: 3,
    createdBy: ME.name,
    createdByTitle: ME.title,
    createdByNuc: ME.nuc,
    project: "Carefast HO",
    cabang: "RRA",
    forDate: "2026-07-25",
    startTime: "08:00",
    duration: 4,
    totalMP: 2,
    role: "SPV",
    description:
      "Internal audit support — 2 SPVs needed to assist the HO audit team for facility inspection across RRA zone.",
    status: "approved",
    submittedDate: "2026-07-15",
    approvedDate: "2026-07-15",
    isMine: true,
  },
  {
    id: "mp04",
    no: 4,
    createdBy: "Ratna Wulandari",
    createdByTitle: "FM Jakarta",
    createdByNuc: "CF-FM-0098",
    project: "Sequis Tower",
    cabang: "Jakarta",
    forDate: "2026-07-14",
    startTime: "08:00",
    duration: 8,
    totalMP: 2,
    role: "Operator",
    description:
      "Gondola maintenance period — temporary window cleaning operators required on floors 20–35. Safety certified staff only.",
    status: "approved",
    submittedDate: "2026-07-10",
    approvedDate: "2026-07-11",
  },
  {
    id: "mp05",
    no: 5,
    createdBy: "Deni Kurniawan",
    createdByTitle: "FM Jawa Timur",
    createdByNuc: "CF-FM-0307",
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    forDate: "2026-07-05",
    startTime: "06:00",
    duration: 6,
    totalMP: 4,
    role: "Cleaner",
    description:
      "Emergency manpower needed — 2 regular staff sick, 2 more required for escalator and food court zone during weekend.",
    status: "rejected",
    submittedDate: "2026-07-03",
  },
]

// ── HELPERS ───────────────────────────────────────────────────────────────────
function fmtD(iso: string) {
  const [y, m, d] = iso.split("-")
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
  return `${parseInt(d)} ${mo[parseInt(m) - 1]} ${y}`
}
function docNum(prefix: string, no: number) {
  return `${prefix}/CF-HO/07/2026/${String(no).padStart(3, "0")}`
}

// ── SIGNATURE SVG ─────────────────────────────────────────────────────────────
// Teuku's registered e-signature path (same as ProfilScreen)
const ME_SIG_PATH =
  "M8,44 C26,10 46,54 68,30 C90,8 112,54 134,26 C156,4 176,40 194,18"

// Deterministic signature variants for other people
const SIG_PATHS = [
  "M8,30 C20,12 36,44 54,26 C68,10 84,38 102,22 C116,10 132,34 148,20 C162,10 178,32 192,20",
  "M8,36 C24,16 42,46 60,28 C74,14 90,40 108,24 C124,12 140,36 156,20 C168,8 182,28 192,18",
  "M8,26 C18,40 32,14 50,28 C64,42 80,18 96,32 C110,44 126,20 142,34 C156,44 172,24 192,32",
  "M8,34 C22,18 38,46 54,26 C68,12 82,36 98,20 C112,8 128,30 144,16 C158,6 174,26 192,16",
  "M8,32 C16,18 28,44 46,26 C58,12 70,36 88,18 C102,8 118,30 136,14 C150,4 166,22 192,14",
]

function nameHash(name: string) {
  return name.split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) & 0xffff, 0)
}

function SigSvg({
  name,
  isMe,
  color = "#1E3A5F",
}: {
  name: string
  isMe?: boolean
  color?: string
}) {
  const d = isMe ? ME_SIG_PATH : SIG_PATHS[nameHash(name) % SIG_PATHS.length]
  return (
    <svg width="118" height="36" viewBox="0 0 200 56">
      <path
        d={d}
        stroke={color}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EmpPhoto({ nuc, size = 32 }: { nuc: string; size?: number }) {
  const [err, setErr] = useState(false)
  const photo = photoFromNuc(nuc)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        flexShrink: 0,
        background: `${ORANGE}35`,
        border: `2px solid ${ORANGE}30`,
      }}
    >
      {!err ? (
        <img
          src={photo}
          alt=""
          onError={() => setErr(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "white",
              fontWeight: 900,
              fontSize: Math.round(size * 0.3),
            }}
          >
            {nuc.slice(-2)}
          </span>
        </div>
      )}
    </div>
  )
}

// ── SHARED DOCUMENT SHELL ─────────────────────────────────────────────────────
function DocShell({
  title,
  docNo,
  statusLabel,
  statusColor,
  statusBg,
  children,
}: {
  title: string
  docNo: string
  statusLabel: string
  statusColor: string
  statusBg: string
  children: React.ReactNode
}) {
  const { isDark } = useTheme()
  const bg = isDark ? "#161616" : "#FFFFFF"
  const bdr = isDark ? "#2C2C2C" : "#D4D4D4"
  const text = isDark ? "#EBEBEB" : "#111111"
  const muted = isDark ? "#888888" : "#555555"
  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{
        background: bg,
        border: `1px solid ${bdr}`,
        boxShadow: `0 4px 24px rgba(0,0,0,${isDark ? 0.4 : 0.06})`,
      }}
    >
      {/* Doc header */}
      <div
        className="px-4 pt-4 pb-3"
        style={{ borderBottom: `1px solid ${bdr}` }}
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <div className="flex items-baseline gap-0.5 mb-0.5">
              <span
                style={{
                  color: "#E8821A",
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                care
              </span>
              <span
                style={{
                  color: "#1A5FA8",
                  fontWeight: 900,
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                FAST
              </span>
            </div>
            <p style={{ color: muted, fontSize: 8, fontStyle: "italic" }}>
              service with heart
            </p>
            <p
              style={{
                color: muted,
                fontSize: 9,
                fontFamily: "monospace",
                marginTop: 3,
                letterSpacing: "0.03em",
              }}
            >
              {docNo}
            </p>
          </div>
          <div
            className="px-3 py-1.5 rounded-full flex-shrink-0"
            style={{
              background: statusBg,
              border: `1px solid ${statusColor}30`,
            }}
          >
            <span style={{ color: statusColor, fontWeight: 900, fontSize: 10 }}>
              {statusLabel}
            </span>
          </div>
        </div>
        <p
          style={{
            color: text,
            fontWeight: 900,
            fontSize: 12,
            fontFamily: FPOP,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </p>
      </div>
      {children}
    </div>
  )
}

// ── SHARED FIELD GRID ─────────────────────────────────────────────────────────
function FieldGrid({
  fields,
}: {
  fields: { label: string; value: string; span?: boolean }[]
}) {
  const { isDark } = useTheme()
  const text = isDark ? "#EBEBEB" : "#111111"
  const muted = isDark ? "#777777" : "#666666"
  const bdr = isDark ? "#252525" : "#EFEFEF"
  return (
    <div className="px-4 py-3" style={{ borderBottom: `1px solid ${bdr}` }}>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        {fields.map((f, i) => (
          <div key={i} className={f.span ? "col-span-2" : ""}>
            <p
              style={{
                color: muted,
                fontSize: 9,
                fontWeight: 700,
                marginBottom: 2,
              }}
            >
              {f.label}
            </p>
            <p
              style={{
                color: text,
                fontWeight: 800,
                fontSize: 11,
                lineHeight: 1.3,
              }}
            >
              {f.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── REMARKS BOX ───────────────────────────────────────────────────────────────
function RemarksBox({ label, text: txt }: { label: string; text: string }) {
  const { isDark } = useTheme()
  const text = isDark ? "#EBEBEB" : "#111111"
  const muted = isDark ? "#777777" : "#666666"
  const bdr = isDark ? "#2C2C2C" : "#D4D4D4"
  const bg = isDark ? "#1C1C1C" : "#FAFAFA"
  const sectBdr = isDark ? "#252525" : "#EFEFEF"
  return (
    <div className="px-4 py-3" style={{ borderBottom: `1px solid ${sectBdr}` }}>
      <div
        className="rounded-xl p-3"
        style={{ background: bg, border: `1.5px solid ${bdr}` }}
      >
        <p
          style={{
            color: muted,
            fontWeight: 800,
            fontSize: 9,
            marginBottom: 4,
          }}
        >
          {label}
        </p>
        <p
          style={{
            color: text,
            fontSize: 11,
            lineHeight: 1.6,
            fontStyle: "italic",
          }}
        >
          {txt}
        </p>
      </div>
    </div>
  )
}

// ── SIGNATURE SECTION ─────────────────────────────────────────────────────────
function SigSection({
  creator,
  creatorTitle,
  creatorLabel,
  isMine,
  approverSigned,
  approvedDate,
}: {
  creator: string
  creatorTitle: string
  creatorLabel: string
  isMine?: boolean
  approverSigned?: boolean
  approvedDate?: string
}) {
  const { isDark } = useTheme()
  const text = isDark ? "#EBEBEB" : "#111111"
  const muted = isDark ? "#777777" : "#666666"
  const bdr = isDark ? "#2C2C2C" : "#BBBBBB"
  const sigBg = isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.015)"

  return (
    <div className="px-4 pt-3 pb-4">
      <div className="grid grid-cols-2 gap-3">
        {/* Creator — always signed (digital sig auto-applied on submission) */}
        <div>
          <div
            style={{
              height: 46,
              marginBottom: 6,
              borderRadius: 8,
              background: sigBg,
              border: `1px solid ${bdr}`,
              display: "flex",
              alignItems: "center",
              padding: "0 6px",
              overflow: "hidden",
            }}
          >
            <SigSvg
              name={creator}
              isMe={isMine}
              color={isMine ? ORANGE : "#2A4A7F"}
            />
          </div>
          <p
            style={{
              color: text,
              fontWeight: 800,
              fontSize: 10,
              lineHeight: 1.3,
            }}
          >
            {creator}
          </p>
          <p style={{ color: muted, fontSize: 9 }}>{creatorTitle}</p>
          <p
            style={{
              color: isMine ? ORANGE : BLUE,
              fontSize: 8,
              fontWeight: 700,
              marginTop: 2,
            }}
          >
            {creatorLabel}
          </p>
        </div>

        {/* Approver — signs automatically when Approve is tapped */}
        <div>
          <div
            style={{
              height: 46,
              marginBottom: 6,
              borderRadius: 8,
              background: approverSigned ? `${GREEN}08` : sigBg,
              border: `1px solid ${approverSigned ? GREEN + "55" : bdr}`,
              display: "flex",
              alignItems: "center",
              padding: "0 6px",
              overflow: "hidden",
              transition: "all 0.3s ease",
            }}
          >
            {approverSigned && (
              <SigSvg name={ME.name} isMe={true} color={ORANGE} />
            )}
          </div>
          <p
            style={{
              color: text,
              fontWeight: 800,
              fontSize: 10,
              lineHeight: 1.3,
            }}
          >
            {ME.name}
          </p>
          <p style={{ color: muted, fontSize: 9 }}>{ME.title}</p>
          <p
            style={{
              color: approverSigned ? GREEN : muted,
              fontSize: 8,
              fontWeight: 700,
              marginTop: 2,
            }}
          >
            {approverSigned
              ? `✓ Approved${approvedDate ? ` · ${fmtD(approvedDate)}` : ""}`
              : "Awaiting approval"}
          </p>
        </div>
      </div>
    </div>
  )
}

// ── ACTION BUTTONS ─────────────────────────────────────────────────────────────
function ActionBtns({
  onApprove,
  onReject,
}: {
  onApprove: () => void
  onReject: () => void
}) {
  return (
    <div className="flex gap-3 mb-4">
      <button
        onClick={onReject}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl active:scale-95 transition-all"
        style={{ background: `${RED}12`, border: `1.5px solid ${RED}35` }}
      >
        <CancelRoundedIcon sx={{ fontSize: 17, color: RED }} />
        <span style={{ color: RED, fontWeight: 900, fontSize: 13 }}>
          Reject
        </span>
      </button>
      <button
        onClick={onApprove}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl active:scale-95 transition-all"
        style={{
          background: `linear-gradient(135deg,${GREEN} 0%,${TEAL} 100%)`,
        }}
      >
        <CheckCircleRoundedIcon sx={{ fontSize: 17, color: "white" }} />
        <span style={{ color: "white", fontWeight: 900, fontSize: 13 }}>
          Approve
        </span>
      </button>
    </div>
  )
}

// ── LEAVE DETAIL ──────────────────────────────────────────────────────────────
function LeaveDetail({
  req,
  onBack,
  onApprove,
  onReject,
}: {
  req: LeaveRequest
  onBack: () => void
  onApprove: () => void
  onReject: () => void
}) {
  const { T } = useTheme()
  const lcfg = LEAVE_CFG[req.leaveType]
  const scfg = STATUS_CFG[req.status]
  const docNo = docNum("LV", req.no)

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
        <BatikBand height={10} opacity={0.7} />
        <div className="px-4 pt-2 pb-3 flex items-center gap-3">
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
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              Leave Approval Form
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{docNo}</p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-6"
        style={{ scrollbarWidth: "none" }}
      >
        <DocShell
          title="Leave Approval Form"
          docNo={docNo}
          statusLabel={scfg.label}
          statusColor={scfg.color}
          statusBg={scfg.bg}
        >
          <FieldGrid
            fields={[
              { label: "Employee Name", value: req.empName },
              { label: "NUC", value: req.nuc },
              { label: "Position", value: req.jabatan },
              { label: "Project", value: req.project },
              { label: "Leave Type", value: `${lcfg.icon} ${lcfg.label}` },
              {
                label: "Duration",
                value: `${req.days} ${req.days === 1 ? "day" : "days"}`,
              },
              { label: "From", value: fmtD(req.dateFrom) },
              { label: "To", value: fmtD(req.dateTo) },
              { label: "Submitted", value: fmtD(req.submittedDate) },
              ...(req.approvedDate
                ? [{ label: "Processed", value: fmtD(req.approvedDate) }]
                : []),
            ]}
          />

          <RemarksBox label="REASON / NOTES" text={req.reason} />

          <SigSection
            creator={req.empName}
            creatorTitle={req.jabatan}
            creatorLabel="Created by"
            isMine={false}
            approverSigned={req.status === "approved"}
            approvedDate={req.approvedDate}
          />
        </DocShell>

        {req.status === "pending" && (
          <ActionBtns onApprove={onApprove} onReject={onReject} />
        )}
      </div>
    </div>
  )
}

// ── MANPOWER DETAIL ───────────────────────────────────────────────────────────
function ManpowerDetail({
  req,
  onBack,
  onApprove,
  onReject,
}: {
  req: ManpowerRequest
  onBack: () => void
  onApprove: () => void
  onReject: () => void
}) {
  const { T } = useTheme()
  const scfg = MP_STATUS_CFG[req.status]
  const docNo = docNum("MP", req.no)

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
        <BatikBand height={10} opacity={0.7} />
        <div className="px-4 pt-2 pb-3 flex items-center gap-3">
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
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              Manpower Request Form
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>{docNo}</p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-6"
        style={{ scrollbarWidth: "none" }}
      >
        <DocShell
          title="Manpower Request Form"
          docNo={docNo}
          statusLabel={scfg.label}
          statusColor={scfg.color}
          statusBg={scfg.bg}
        >
          <FieldGrid
            fields={[
              { label: "Created by", value: req.createdBy },
              { label: "For Date", value: fmtD(req.forDate) },
              { label: "Start Time", value: req.startTime },
              { label: "Duration", value: `${req.duration} hours` },
              {
                label: "Total MP",
                value: `${req.totalMP} person${req.totalMP > 1 ? "s" : ""}`,
              },
              { label: "Role", value: req.role },
              { label: "Project", value: req.project },
              { label: "Branch", value: req.cabang },
              { label: "Submitted", value: fmtD(req.submittedDate) },
              ...(req.approvedDate
                ? [{ label: "Approved", value: fmtD(req.approvedDate) }]
                : []),
            ]}
          />

          <RemarksBox label="DESCRIPTION" text={req.description} />

          <SigSection
            creator={req.createdBy}
            creatorTitle={req.createdByTitle}
            creatorLabel={req.isMine ? "(Created by me)" : "Created by"}
            isMine={req.isMine}
            approverSigned={req.status === "approved"}
            approvedDate={req.approvedDate}
          />
        </DocShell>

        {req.status === "pending" && (
          <ActionBtns onApprove={onApprove} onReject={onReject} />
        )}
      </div>
    </div>
  )
}

// ── MAIN SCREEN ───────────────────────────────────────────────────────────────
export default function ApprovalScreen({
  onClose,
  initialLeaveId,
}: {
  onClose: () => void
  initialLeaveId?: string
}) {
  const { T } = useTheme()
  const [leaves, setLeaves] = useState<LeaveRequest[]>(LEAVES)
  const [lvFilter, setLvFilter] = useState<LeaveStatus | "all">("all")
  const [search, setSearch] = useState("")
  const [selLeave, setSelLeave] = useState<LeaveRequest | null>(() =>
    initialLeaveId
      ? (LEAVES.find((l) => l.id === initialLeaveId) ?? null)
      : null,
  )

  function approveLeave(id: string) {
    const today = "2026-07-20"
    setLeaves((p) =>
      p.map((l) =>
        l.id === id ? { ...l, status: "approved", approvedDate: today } : l,
      ),
    )
    setSelLeave((p) =>
      p?.id === id ? { ...p!, status: "approved", approvedDate: today } : p,
    )
  }
  function rejectLeave(id: string) {
    setLeaves((p) =>
      p.map((l) => (l.id === id ? { ...l, status: "rejected" } : l)),
    )
    setSelLeave((p) => (p?.id === id ? { ...p!, status: "rejected" } : p))
  }

  if (selLeave) {
    const live = leaves.find((l) => l.id === selLeave.id) ?? selLeave
    return (
      <LeaveDetail
        req={live}
        onBack={() => setSelLeave(null)}
        onApprove={() => approveLeave(live.id)}
        onReject={() => rejectLeave(live.id)}
      />
    )
  }

  const lvPending = leaves.filter((l) => l.status === "pending").length
  const totalPending = lvPending
  const q = search.toLowerCase()

  const shownLeaves = [...leaves]
    .sort((a, b) => {
      if (a.status === "pending" && b.status !== "pending") return -1
      if (a.status !== "pending" && b.status === "pending") return 1
      return b.submittedDate.localeCompare(a.submittedDate)
    })
    .filter((l) => lvFilter === "all" || l.status === lvFilter)
    .filter(
      (l) =>
        !q ||
        l.empName.toLowerCase().includes(q) ||
        l.project.toLowerCase().includes(q) ||
        l.jabatan.toLowerCase().includes(q),
    )

  const STATUS_TABS = [
    { key: "all" as const, label: "All", color: T.text },
    { key: "pending" as const, label: "Pending", color: ORANGE },
    { key: "approved" as const, label: "Approved", color: GREEN },
    { key: "rejected" as const, label: "Rejected", color: RED },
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
      {/* Header */}
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-5 pt-3 pb-2 flex items-center gap-3">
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
              Approval
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {totalPending} pending · Leave
            </p>
          </div>
          {totalPending > 0 && (
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: ORANGE }}
            >
              <span style={{ color: "white", fontWeight: 900, fontSize: 12 }}>
                {totalPending}
              </span>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 px-5 pb-2 gap-2">
          {[
            { label: "Total", val: leaves.length, color: T.text },
            {
              label: "Approved",
              val: leaves.filter((l) => l.status === "approved").length,
              color: GREEN,
            },
            {
              label: "Rejected",
              val: leaves.filter((l) => l.status === "rejected").length,
              color: RED,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl px-3 py-2 text-center"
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
              <p style={{ color: T.textFaint, fontSize: 8, marginTop: 2 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="px-5 pb-2">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, project…"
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
          </div>
        </div>

        {/* Status filter */}
        <div className="px-5 pb-3 flex gap-2">
          {STATUS_TABS.map((f) => (
            <button
              key={f.key}
              onClick={() => setLvFilter(f.key as LeaveStatus | "all")}
              className="flex-1 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
              style={
                lvFilter === f.key
                  ? {
                      background: f.color,
                      color: f.key === "all" ? T.bg : "white",
                    }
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
      </div>

      {/* List */}
      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {shownLeaves.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <AssignmentRoundedIcon
              sx={{ fontSize: 48, color: T.textFaint, opacity: 0.3 }}
            />
            <p style={{ color: T.textFaint, fontSize: 13, marginTop: 12 }}>
              No leave requests found
            </p>
          </div>
        ) : (
          shownLeaves.map((lv, idx) => {
            const lcfg = LEAVE_CFG[lv.leaveType]
            const scfg = STATUS_CFG[lv.status]
            const isPending = lv.status === "pending"
            return (
              <button
                key={lv.id}
                onClick={() => setSelLeave(lv)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all ${
                  idx < shownLeaves.length - 1 ? "border-b" : ""
                }`}
                style={{
                  borderColor: T.divider,
                  background: isPending
                    ? `${ORANGE}06`
                    : idx % 2 === 0
                      ? T.card
                      : T.bg,
                }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: isPending ? ORANGE : T.inputBg }}
                >
                  <span
                    style={{
                      color: isPending ? "white" : T.textFaint,
                      fontWeight: 900,
                      fontSize: 9,
                      fontFamily: FPOP,
                    }}
                  >
                    {lv.no}
                  </span>
                </div>
                <EmpPhoto nuc={lv.nuc} size={34} />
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
                    {lv.empName}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      style={{
                        background: `${lcfg.color}15`,
                        color: lcfg.color,
                        fontSize: 8,
                        fontWeight: 800,
                        padding: "1px 5px",
                        borderRadius: 10,
                        flexShrink: 0,
                      }}
                    >
                      {lcfg.icon} {lv.days}d
                    </span>
                    <span
                      style={{
                        color: T.textFaint,
                        fontSize: 9,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {lv.jabatan} · {lv.project}
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div
                    className="inline-flex px-2 py-1 rounded-full mb-0.5"
                    style={{ background: scfg.bg }}
                  >
                    <span
                      style={{
                        color: scfg.color,
                        fontWeight: 800,
                        fontSize: 9,
                      }}
                    >
                      {scfg.label}
                    </span>
                  </div>
                  <p style={{ color: T.textFaint, fontSize: 8 }}>
                    LV-{String(lv.no).padStart(3, "0")}
                  </p>
                </div>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
