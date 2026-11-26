import { useState, useRef, useId } from "react"
import { motion } from "motion/react"
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ForumRoundedIcon from "@mui/icons-material/ForumRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded"
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded"
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded"
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded"
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded"
import BeachAccessRoundedIcon from "@mui/icons-material/BeachAccessRounded"
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded"
import AddTaskRoundedIcon from "@mui/icons-material/AddTaskRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded"
import {
  useTheme,
  ORANGE,
  GREEN,
  BLUE,
  RED,
  ORANGE2 as _O2,
  PURPLE,
  TEAL,
  PINK,
  FPOP,
} from "./theme"
import { BatikBand, ArcGauge } from "./shared"

const ORANGE2 = _O2
void ORANGE2 // suppress unused warning

const weekData = [
  { day: "Mon", jam: 8.5 },
  { day: "Tue", jam: 7.2 },
  { day: "Wed", jam: 9.0 },
  { day: "Thu", jam: 0 },
  { day: "Fri", jam: 8.8 },
  { day: "Sat", jam: 0 },
  { day: "Sun", jam: 0 },
]

interface Manpower {
  name: string
  jabatan: string
  shift: "morning" | "afternoon" | "night"
  checkIn?: string
  status: "present" | "not_checked_in" | "late"
}
interface Project {
  id: string
  name: string
  alamat: string
  totalMP: number
  present: number
  late: number
  manpower: Manpower[]
}
interface Cabang {
  code: string
  name: string
  color: string
  totalProject: number
  activeProject: number
  present: number
  totalMP: number
  late: number
  projects: Project[]
}

const CABANG_DATA: Cabang[] = [
  {
    code: "CF1",
    name: "Jakarta",
    color: ORANGE,
    totalProject: 400,
    activeProject: 365,
    present: 892,
    totalMP: 980,
    late: 43,
    projects: [
      {
        id: "CF1-001",
        name: "Ciputra World Jakarta Estate",
        alamat: "Kode: 01080101",
        totalMP: 55,
        present: 48,
        late: 5,
        manpower: [
          {
            name: "Agus Hermawan",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:12",
            status: "present",
          },
          {
            name: "Siti Marlina",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:48",
            status: "late",
          },
          {
            name: "Budi Santoso",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:05",
            status: "present",
          },
          {
            name: "Dewi Rahayu",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Rudi Prakoso",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Hendra Wijaya",
            jabatan: "Cleaning Service",
            shift: "night",
            checkIn: "22:10",
            status: "late",
          },
          {
            name: "Lina Susanti",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "06:58",
            status: "present",
          },
          {
            name: "Toni Kusuma",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
        ],
      },
      {
        id: "CF1-002",
        name: "Ciputra World Jakarta Facade",
        alamat: "Kode: 01080102",
        totalMP: 13,
        present: 11,
        late: 2,
        manpower: [
          {
            name: "Yanti Puspita",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "06:55",
            status: "present",
          },
          {
            name: "Eko Setiawan",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:15",
            status: "late",
          },
          {
            name: "Nuraini",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Mahmud",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:02",
            status: "present",
          },
          {
            name: "Ratna Dewi",
            jabatan: "Cleaning Service",
            shift: "night",
            checkIn: "22:45",
            status: "late",
          },
        ],
      },
      {
        id: "CF1-003",
        name: "Sequis Tower",
        alamat: "Kode: 01080401",
        totalMP: 33,
        present: 30,
        late: 2,
        manpower: [
          {
            name: "Wahyu Santoso",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Mira Kusuma",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Deni Saputra",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:22",
            status: "late",
          },
        ],
      },
      {
        id: "CF1-004",
        name: "Cibinong City Mall",
        alamat: "Kode: 01080601",
        totalMP: 13,
        present: 12,
        late: 1,
        manpower: [
          {
            name: "Faisal Ramdan",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:08",
            status: "present",
          },
          {
            name: "Dewi Kurniasih",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:00",
            status: "present",
          },
          {
            name: "Rizki Aditya",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
        ],
      },
      {
        id: "CF1-005",
        name: "Marketing Gallery Four Seasons",
        alamat: "Kode: 01070211",
        totalMP: 1,
        present: 1,
        late: 0,
        manpower: [
          {
            name: "Hendri Susilo",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
        ],
      },
      {
        id: "CF1-006",
        name: "Jakarta Integrated Terminal",
        alamat: "Kode: 01080701",
        totalMP: 108,
        present: 95,
        late: 8,
        manpower: [
          {
            name: "Ahmad Fauzi",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:02",
            status: "present",
          },
          {
            name: "Sari Dewi",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:30",
            status: "late",
          },
          {
            name: "Budiarto",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Wahyuni",
            jabatan: "Cleaning Service",
            shift: "night",
            checkIn: "22:05",
            status: "present",
          },
        ],
      },
      {
        id: "CF1-007",
        name: "Unilever Indonesia HO",
        alamat: "Kode: 01081001",
        totalMP: 35,
        present: 31,
        late: 3,
        manpower: [
          {
            name: "Reza Firmansyah",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "06:58",
            status: "present",
          },
          {
            name: "Nur Hasanah",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:45",
            status: "late",
          },
          {
            name: "Agung Wibowo",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
        ],
      },
    ],
  },
  {
    code: "CF2",
    name: "Jawa Barat",
    color: BLUE,
    totalProject: 187,
    activeProject: 163,
    present: 412,
    totalMP: 470,
    late: 28,
    projects: [
      {
        id: "CF2-001",
        name: "Piazza Grande - Summarecon",
        alamat: "Kode: 03080101",
        totalMP: 8,
        present: 7,
        late: 1,
        manpower: [
          {
            name: "Asep Kusnadi",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:10",
            status: "present",
          },
          {
            name: "Neneng Riska",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Dede Suryana",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:05",
            status: "late",
          },
        ],
      },
      {
        id: "CF2-002",
        name: "Metland Cileungsi",
        alamat: "Kode: 03080301",
        totalMP: 5,
        present: 5,
        late: 0,
        manpower: [
          {
            name: "Rina Marliani",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "06:50",
            status: "present",
          },
          {
            name: "Ujang Saepul",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
          {
            name: "Yuyun Yunengsih",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            checkIn: "14:20",
            status: "late",
          },
        ],
      },
      {
        id: "CF2-003",
        name: "Waterpark Lippo Cikarang",
        alamat: "Kode: 03080401",
        totalMP: 58,
        present: 52,
        late: 4,
        manpower: [
          {
            name: "Gunawan Saputra",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Titin Sumarni",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:55",
            status: "late",
          },
          {
            name: "Dodi Irawan",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
        ],
      },
      {
        id: "CF2-004",
        name: "Cibinong City Mall 2",
        alamat: "Kode: 03080601",
        totalMP: 86,
        present: 76,
        late: 7,
        manpower: [
          {
            name: "Mulyadi",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "06:55",
            status: "present",
          },
          {
            name: "Sri Hastuti",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "08:10",
            status: "late",
          },
          {
            name: "Bambang Eko",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
        ],
      },
    ],
  },
  {
    code: "CF8",
    name: "Jawa Timur",
    color: PURPLE,
    totalProject: 164,
    activeProject: 156,
    present: 378,
    totalMP: 400,
    late: 18,
    projects: [
      {
        id: "CF8-001",
        name: "Transmart Rungkut Surabaya",
        alamat: "Kode: 08080201",
        totalMP: 42,
        present: 38,
        late: 3,
        manpower: [
          {
            name: "Slamet Riyadi",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Dwi Lestari",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Agung Prasetyo",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:10",
            status: "late",
          },
        ],
      },
      {
        id: "CF8-002",
        name: "Transmart Sidoarjo",
        alamat: "Kode: 08080301",
        totalMP: 34,
        present: 30,
        late: 2,
        manpower: [
          {
            name: "Hari Cahyono",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:05",
            status: "present",
          },
          {
            name: "Lilis Suryani",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:50",
            status: "late",
          },
          {
            name: "Joko Susilo",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
        ],
      },
      {
        id: "CF8-003",
        name: "Pertamina Tanjung Malang",
        alamat: "Kode: 08080401",
        totalMP: 9,
        present: 9,
        late: 0,
        manpower: [
          {
            name: "Didik Wahyudi",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "06:52",
            status: "present",
          },
          {
            name: "Suminah",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Rudi Hartono",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
        ],
      },
    ],
  },
  {
    code: "CF4",
    name: "Sumatera",
    color: TEAL,
    totalProject: 109,
    activeProject: 95,
    present: 220,
    totalMP: 260,
    late: 15,
    projects: [
      {
        id: "CF4-001",
        name: "Transmart Pekanbaru",
        alamat: "Kode: 04080101",
        totalMP: 35,
        present: 30,
        late: 3,
        manpower: [
          {
            name: "Syahrul Efendi",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:15",
            status: "present",
          },
          {
            name: "Fitri Handayani",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
          {
            name: "Rahmat Siregar",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "08:30",
            status: "late",
          },
        ],
      },
      {
        id: "CF4-002",
        name: "Transmart Pangkal Pinang",
        alamat: "Kode: 04080201",
        totalMP: 27,
        present: 24,
        late: 2,
        manpower: [
          {
            name: "Edi Susanto",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Melati Putri",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:40",
            status: "late",
          },
          {
            name: "Zulkifli",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
        ],
      },
    ],
  },
  {
    code: "CF5",
    name: "Jawa Tengah",
    color: PINK,
    totalProject: 92,
    activeProject: 85,
    present: 198,
    totalMP: 220,
    late: 12,
    projects: [
      {
        id: "CF5-001",
        name: "Transmart Setiabudi Semarang",
        alamat: "Kode: 05080101",
        totalMP: 40,
        present: 35,
        late: 4,
        manpower: [
          {
            name: "Rony Setiawan",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:05",
            status: "present",
          },
          {
            name: "Endang Susilo",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "08:15",
            status: "late",
          },
          {
            name: "Puji Astuti",
            jabatan: "Supervisor",
            shift: "afternoon",
            status: "not_checked_in",
          },
          {
            name: "Bambang W.",
            jabatan: "Cleaning Service",
            shift: "night",
            status: "not_checked_in",
          },
          {
            name: "Sri Wahyuni",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "06:58",
            status: "present",
          },
          {
            name: "Wahid Nugroho",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            checkIn: "14:35",
            status: "late",
          },
        ],
      },
      {
        id: "CF5-002",
        name: "Lippo Plaza Yogyakarta",
        alamat: "Kode: 05080201",
        totalMP: 22,
        present: 19,
        late: 2,
        manpower: [
          {
            name: "Suharto",
            jabatan: "Supervisor",
            shift: "morning",
            checkIn: "07:00",
            status: "present",
          },
          {
            name: "Wulandari",
            jabatan: "Cleaning Service",
            shift: "morning",
            checkIn: "07:35",
            status: "late",
          },
          {
            name: "Purnomo",
            jabatan: "Cleaning Service",
            shift: "afternoon",
            status: "not_checked_in",
          },
        ],
      },
    ],
  },
]

const SHIFT_ICON: Record<string, string> = {
  morning: "☀️",
  afternoon: "⛅",
  night: "🌙",
}
const SHIFT_COLOR: Record<string, string> = {
  morning: ORANGE,
  afternoon: BLUE,
  night: PURPLE,
}
type ProjectView = "nasional" | "cabang" | "project" | "manpower"

const CUTI_TYPES = [
  "Annual Leave",
  "Sick Leave",
  "Emergency Leave",
  "Unpaid Leave",
]
const CUTI_STATUS_COLORS: Record<string, string> = {
  Approved: GREEN,
  Pending: ORANGE,
  Rejected: RED,
}
const MY_CUTI_HISTORY = [
  {
    jenis: "Annual Leave",
    tgl: "Jun 10–12, 2026",
    status: "Approved",
    durasi: "3 days",
  },
  {
    jenis: "Unpaid Leave",
    tgl: "May 25, 2026",
    status: "Approved",
    durasi: "1 day",
  },
  {
    jenis: "Sick Leave",
    tgl: "Apr 03, 2026",
    status: "Approved",
    durasi: "2 days",
  },
]

function PengajuanCuti({ T, card }: { T: any; card: object }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    jenis: CUTI_TYPES[0],
    dari: "",
    sampai: "",
    alasan: "",
  })
  const [submitted, setSubmitted] = useState(false)

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={card as React.CSSProperties}
    >
      {/* Header */}
      <div
        className="px-4 pt-3.5 pb-2.5 flex items-center justify-between"
        style={{
          background: `linear-gradient(135deg,${TEAL}15 0%,${BLUE}10 100%)`,
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: `${TEAL}25` }}
          >
            <BeachAccessRoundedIcon sx={{ fontSize: 16, color: TEAL }} />
          </div>
          <div>
            <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
              Leave Request
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              Annual leave remaining:{" "}
              <strong style={{ color: TEAL }}>8 days</strong>
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setOpen(!open)
            setSubmitted(false)
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full active:opacity-70 transition-all"
          style={{ background: `${TEAL}18`, border: `1px solid ${TEAL}30` }}
        >
          {open ? (
            <>
              <CloseRoundedIcon sx={{ fontSize: 12, color: TEAL }} />
              <span style={{ color: TEAL, fontSize: 9.5, fontWeight: 800 }}>
                Close
              </span>
            </>
          ) : (
            <>
              <AddTaskRoundedIcon sx={{ fontSize: 12, color: TEAL }} />
              <span style={{ color: TEAL, fontSize: 9.5, fontWeight: 800 }}>
                Request
              </span>
            </>
          )}
        </button>
      </div>

      {/* Form */}
      {open && !submitted && (
        <div
          className="px-4 py-3 flex flex-col gap-2.5"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          {/* Jenis */}
          <div>
            <p
              style={{
                color: T.textFaint,
                fontSize: 9,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              LEAVE TYPE
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CUTI_TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, jenis: t }))}
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold transition-all active:scale-95"
                  style={
                    form.jenis === t
                      ? { background: TEAL, color: "white" }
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
          </div>
          {/* Tanggal */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "From", val: form.dari, key: "dari" },
              { label: "To", val: form.sampai, key: "sampai" },
            ].map((f) => (
              <div key={f.key}>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    marginBottom: 3,
                  }}
                >
                  {f.label.toUpperCase()}
                </p>
                <input
                  type="date"
                  value={f.val}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                  }
                  className="w-full px-2 py-1.5 rounded-xl text-[11px] font-semibold outline-none"
                  style={{
                    background: T.inputBg,
                    color: T.text,
                    border: `1px solid ${T.cardBorder}`,
                  }}
                />
              </div>
            ))}
          </div>
          {/* Alasan */}
          <div>
            <p
              style={{
                color: T.textFaint,
                fontSize: 9,
                fontWeight: 700,
                marginBottom: 3,
              }}
            >
              REASON
            </p>
            <textarea
              rows={2}
              placeholder="Write reason for leave..."
              value={form.alasan}
              onChange={(e) =>
                setForm((f) => ({ ...f, alasan: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-xl text-[11px] outline-none resize-none"
              style={{
                background: T.inputBg,
                color: T.text,
                border: `1px solid ${T.cardBorder}`,
              }}
            />
          </div>
          <button
            onClick={() => setSubmitted(true)}
            className="w-full py-2.5 rounded-xl font-black text-white text-[12px] active:scale-95 transition-all"
            style={{
              background: `linear-gradient(135deg,${TEAL} 0%,#0D9488 100%)`,
              fontFamily: FPOP,
            }}
          >
            Submit Request
          </button>
        </div>
      )}
      {open && submitted && (
        <div
          className="px-4 py-4 flex flex-col items-center gap-1"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <CheckCircleRoundedIcon sx={{ fontSize: 32, color: GREEN }} />
          <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
            Request Submitted
          </p>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            Awaiting supervisor approval
          </p>
        </div>
      )}

      {/* History */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-1.5 mb-2.5">
          <EventNoteRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
          <p
            style={{
              color: T.textFaint,
              fontSize: 9.5,
              fontWeight: 700,
              letterSpacing: "0.03em",
            }}
          >
            LEAVE HISTORY
          </p>
        </div>
        {MY_CUTI_HISTORY.map((c, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2"
            style={
              i < MY_CUTI_HISTORY.length - 1
                ? { borderBottom: `1px solid ${T.divider}` }
                : {}
            }
          >
            <div>
              <p style={{ color: T.text, fontWeight: 700, fontSize: 11 }}>
                {c.jenis}
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                {c.tgl} · {c.durasi}
              </p>
            </div>
            <div
              className="px-2 py-0.5 rounded-full"
              style={{
                background: `${CUTI_STATUS_COLORS[c.status]}18`,
                border: `1px solid ${CUTI_STATUS_COLORS[c.status]}30`,
              }}
            >
              <span
                style={{
                  color: CUTI_STATUS_COLORS[c.status],
                  fontSize: 9,
                  fontWeight: 800,
                }}
              >
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Attendance history calendar ────────────────────────────────────────────────
const PROJ_TOTAL = 289
const CAB_TOTAL = 480
const NAS_TOTAL = 1750

interface DayAtt {
  day: number
  status: "present" | "late" | "absent" | "holiday" | "future"
  checkIn?: string
  checkOut?: string
  projectRank?: number
  lateMin?: number
}

// Aug 2026: Aug 1=Sat. Working days Mon-Fri = 3,4,5,6,7. Sat 8 & Sun 9 = libur.
const AUG_ATTENDANCE: DayAtt[] = [
  { day: 1, status: "holiday" },
  { day: 2, status: "holiday" },
  {
    day: 3,
    status: "present",
    checkIn: "07:28",
    checkOut: "16:15",
    projectRank: 41,
  },
  {
    day: 4,
    status: "present",
    checkIn: "07:15",
    checkOut: "16:30",
    projectRank: 28,
  },
  {
    day: 5,
    status: "present",
    checkIn: "08:02",
    checkOut: "16:45",
    projectRank: 67,
  },
  {
    day: 6,
    status: "late",
    checkIn: "08:48",
    checkOut: "17:30",
    projectRank: 183,
    lateMin: 18,
  },
  {
    day: 7,
    status: "present",
    checkIn: "07:45",
    checkOut: "16:20",
    projectRank: 52,
  },
  { day: 8, status: "holiday" },
  { day: 9, status: "future" }, // today - no checkout yet
]

function deriveRanks(r: DayAtt) {
  if (!r.projectRank) return null
  const ahead = r.projectRank - 1
  // Cabang: same 40 project people ahead of you + proportional slice of the other (cabang − project) pool
  const cabRank =
    ahead + Math.round((ahead / PROJ_TOTAL) * (CAB_TOTAL - PROJ_TOTAL)) + 1
  // Nasional: same logic across full nasional pool
  const nasRank =
    ahead + Math.round((ahead / PROJ_TOTAL) * (NAS_TOTAL - PROJ_TOTAL)) + 1
  return {
    proj: r.projectRank,
    projTotal: PROJ_TOTAL,
    cab: cabRank,
    cabTotal: CAB_TOTAL,
    nas: nasRank,
    nasTotal: NAS_TOTAL,
  }
}

const AUG_DAY_LABELS_CAL = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
// Aug 1 = Saturday → Mon-first offset = (6+6)%7 = 5
const AUG_FIRST_OFFSET = 5
const AUG_DAYS_COUNT = 31

function AttendanceHistoryCalendar({
  onBack,
  T,
  card,
}: {
  onBack: () => void
  T: any
  card: object
}) {
  const [selDay, setSelDay] = useState<number | null>(null)

  const dayMap: Record<number, DayAtt> = {}
  AUG_ATTENDANCE.forEach((d) => {
    dayMap[d.day] = d
  })

  // Build grid: 5 rows × 7 cols
  const cells: (number | null)[] = [
    ...Array(AUG_FIRST_OFFSET).fill(null),
    ...Array.from({ length: AUG_DAYS_COUNT }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)
  const rows: (number | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7))

  function dayColor(d: DayAtt | undefined): string | null {
    if (!d) return null
    if (d.status === "present") return GREEN
    if (d.status === "late") return ORANGE
    if (d.status === "absent") return RED
    return null
  }

  const sel = selDay ? dayMap[selDay] : null
  const selRanks = sel ? deriveRanks(sel) : null

  const DAY_LABELS_ID: Record<string, string> = {
    Sen: "Senin",
    Sel: "Selasa",
    Rab: "Rabu",
    Kam: "Kamis",
    Jum: "Jumat",
    Sab: "Sabtu",
    Min: "Minggu",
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
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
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
              Attendance History
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              August 2026 · Tap a date for details
            </p>
          </div>
          <CalendarMonthRoundedIcon sx={{ fontSize: 20, color: ORANGE }} />
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Legend */}
        <div className="flex gap-3 px-4 pt-3 pb-2 justify-center">
          {[
            { color: GREEN, label: "On Time" },
            { color: ORANGE, label: "Late" },
            { color: RED, label: "Absent" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1">
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: l.color,
                }}
              />
              <span
                style={{ color: T.textFaint, fontSize: 9, fontWeight: 600 }}
              >
                {l.label}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar */}
        <div className="px-4 pb-3">
          <div
            className="rounded-2xl overflow-hidden"
            style={card as React.CSSProperties}
          >
            {/* Month title */}
            <div className="px-4 pt-3 pb-1 flex items-center justify-between">
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                August 2026
              </p>
            </div>
            {/* Day headers */}
            <div className="grid grid-cols-7 px-2 pb-1">
              {AUG_DAY_LABELS_CAL.map((l) => (
                <div key={l} className="text-center py-1">
                  <span
                    style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}
                  >
                    {l}
                  </span>
                </div>
              ))}
            </div>
            {/* Day cells */}
            <div className="px-2 pb-3">
              {rows.map((row, ri) => (
                <div key={ri} className="grid grid-cols-7">
                  {row.map((day, ci) => {
                    if (!day) return <div key={ci} />
                    const att = dayMap[day]
                    const col = dayColor(att)
                    const isSel = selDay === day
                    const isFuture = !att || att.status === "future"
                    const isLibur = att?.status === "holiday"
                    return (
                      <button
                        key={ci}
                        onClick={() => setSelDay(isSel ? null : day)}
                        className="flex flex-col items-center py-1.5 rounded-xl transition-all"
                        style={isSel ? { background: `${ORANGE}18` } : {}}
                      >
                        <span
                          style={{
                            fontWeight: isSel ? 900 : 700,
                            fontSize: 12,
                            color: isSel
                              ? ORANGE
                              : isFuture || isLibur
                                ? T.textFaint
                                : T.text,
                          }}
                        >
                          {day}
                        </span>
                        {col ? (
                          <div
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: col,
                              marginTop: 2,
                            }}
                          />
                        ) : (
                          <div style={{ width: 6, height: 6, marginTop: 2 }} />
                        )}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Day detail card */}
        {sel && sel.status !== "future" && sel.status !== "holiday" && (
          <div className="px-4 pb-4">
            <div
              className="rounded-2xl overflow-hidden"
              style={card as React.CSSProperties}
            >
              {/* Date bar */}
              <div
                className="px-4 py-2.5 flex items-center justify-between"
                style={{
                  background:
                    sel.status === "present"
                      ? `${GREEN}12`
                      : sel.status === "late"
                        ? `${ORANGE}12`
                        : `${RED}10`,
                  borderBottom: `1px solid ${T.divider}`,
                }}
              >
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                  }}
                >
                  {
                    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
                      new Date(2026, 7, sel.day).getDay()
                    ]
                  }
                  , {sel.day} August 2026
                </p>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 900,
                    padding: "3px 9px",
                    borderRadius: 20,
                    background:
                      sel.status === "present"
                        ? GREEN
                        : sel.status === "late"
                          ? ORANGE
                          : RED,
                    color: "white",
                  }}
                >
                  {sel.status === "present"
                    ? "On Time"
                    : sel.status === "late"
                      ? "Late"
                      : "Absent"}
                </span>
              </div>

              {/* Check-in / Check-out */}
              {sel.checkIn && (
                <div
                  className="grid grid-cols-2 gap-3 px-4 py-3"
                  style={{ borderBottom: `1px solid ${T.divider}` }}
                >
                  <div>
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 9,
                        fontWeight: 700,
                      }}
                    >
                      CHECK-IN
                    </p>
                    <p
                      style={{
                        color: sel.status === "late" ? ORANGE : GREEN,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1.2,
                      }}
                    >
                      {sel.checkIn}
                    </p>
                    {sel.lateMin && (
                      <p
                        style={{ color: ORANGE, fontSize: 9, fontWeight: 700 }}
                      >
                        +{sel.lateMin} min late
                      </p>
                    )}
                  </div>
                  <div>
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 9,
                        fontWeight: 700,
                      }}
                    >
                      CHECK-OUT
                    </p>
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1.2,
                      }}
                    >
                      {sel.checkOut}
                    </p>
                  </div>
                </div>
              )}

              {/* Rank section */}
              {selRanks && (
                <div className="px-4 py-3">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <EmojiEventsRoundedIcon
                      sx={{ fontSize: 14, color: ORANGE }}
                    />
                    <p style={{ color: T.text, fontWeight: 900, fontSize: 11 }}>
                      Ranking saat Check-In
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      {
                        label: "Project",
                        rank: selRanks.proj,
                        total: selRanks.projTotal,
                        color: BLUE,
                      },
                      {
                        label: "Branch",
                        rank: selRanks.cab,
                        total: selRanks.cabTotal,
                        color: PURPLE,
                      },
                      {
                        label: "National",
                        rank: selRanks.nas,
                        total: selRanks.nasTotal,
                        color: ORANGE,
                      },
                    ].map((r) => (
                      <div
                        key={r.label}
                        className="rounded-xl p-2.5 text-center"
                        style={{
                          background: T.inputBg,
                          border: `1px solid ${r.color}20`,
                        }}
                      >
                        <p
                          style={{
                            color: r.color,
                            fontWeight: 900,
                            fontSize: 18,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {r.rank}
                        </p>
                        <p
                          style={{
                            color: T.textFaint,
                            fontSize: 8,
                            marginTop: 1,
                          }}
                        >
                          of {r.total}
                        </p>
                        <p
                          style={{
                            color: T.textFaint,
                            fontSize: 9,
                            fontWeight: 700,
                            marginTop: 2,
                          }}
                        >
                          {r.label}
                        </p>
                        <p
                          style={{
                            color: r.color,
                            fontSize: 8,
                            fontWeight: 800,
                            marginTop: 1,
                          }}
                        >
                          Top {Math.round((r.rank / r.total) * 100)}%
                        </p>
                      </div>
                    ))}
                  </div>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9,
                      marginTop: 8,
                      textAlign: "center",
                    }}
                  >
                    Rank based on check-in order for the day
                  </p>
                </div>
              )}

              {/* No show */}
              {sel.status === "absent" && (
                <div className="px-4 py-4 flex flex-col items-center gap-2">
                  <span style={{ fontSize: 32 }}>😔</span>
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 11,
                      textAlign: "center",
                    }}
                  >
                    No attendance recorded for this day
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Libur message */}
        {sel && sel.status === "holiday" && (
          <div className="px-4 pb-4">
            <div
              className="rounded-2xl px-4 py-4 flex items-center gap-3"
              style={card as React.CSSProperties}
            >
              <span style={{ fontSize: 28 }}>🏖️</span>
              <div>
                <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                  Holiday
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {selDay} August 2026 · No scheduled work
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Monthly summary */}
        <div className="px-4 pb-6">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 8,
            }}
          >
            AUGUST 2026 SUMMARY
          </p>
          <div
            className="rounded-2xl overflow-hidden"
            style={card as React.CSSProperties}
          >
            {[
              {
                label: "Present",
                val: AUG_ATTENDANCE.filter((d) => d.status === "present")
                  .length,
                color: GREEN,
              },
              {
                label: "Late",
                val: AUG_ATTENDANCE.filter((d) => d.status === "late").length,
                color: ORANGE,
              },
              {
                label: "Absent",
                val: AUG_ATTENDANCE.filter((d) => d.status === "absent").length,
                color: RED,
              },
            ].map((s, i, arr) => (
              <div
                key={s.label}
                className="flex items-center justify-between px-4 py-3"
                style={{
                  borderBottom:
                    i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
                }}
              >
                <div className="flex items-center gap-2">
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: s.color,
                    }}
                  />
                  <span
                    style={{ color: T.textSub, fontSize: 12, fontWeight: 600 }}
                  >
                    {s.label}
                  </span>
                </div>
                <span
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 15,
                    fontFamily: FPOP,
                  }}
                >
                  {s.val} days
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Custom SVG area chart — avoids recharts 2.x duplicate-key bug
function WeeklyHoursChart({
  data,
  color,
  textFaint,
  gradId,
}: {
  data: { day: string; jam: number }[]
  color: string
  textFaint: string
  gradId: string
}) {
  const W = 300,
    H = 72,
    PAD_B = 20
  const maxY = 10
  const pts = data.map((d, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - (d.jam / maxY) * H,
    day: d.day,
    jam: d.jam,
  }))
  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ")
  const areaPath = `${linePath} L${W},${H} L0,${H} Z`
  return (
    <svg
      width="100%"
      viewBox={`0 0 ${W} ${H + PAD_B}`}
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        stroke={color}
        strokeWidth={2.5}
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.jam > 0 ? 3 : 0} fill={color} />
      ))}
      {pts.map((p, i) => (
        <text
          key={i}
          x={p.x}
          y={H + PAD_B - 2}
          textAnchor="middle"
          fill={textFaint}
          fontSize={9}
          fontWeight={700}
        >
          {p.day}
        </text>
      ))}
    </svg>
  )
}

export default function LaporanScreen() {
  const { T } = useTheme()
  const gid = useId().replace(/:/g, "-")
  const [mainView, setMainView] = useState<"laporan" | "project">("laporan")
  const [projView, setProjView] = useState<ProjectView>("nasional")
  const [selCabang, setSelCabang] = useState<Cabang | null>(null)
  const [selProject, setSelProject] = useState<Project | null>(null)
  const [mpFilter, setMpFilter] = useState<"all" | "not_checked_in" | "late">(
    "all",
  )
  const [showCalHist, setShowCalHist] = useState(false)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  if (showCalHist) {
    return (
      <AttendanceHistoryCalendar
        onBack={() => setShowCalHist(false)}
        T={T}
        card={card}
      />
    )
  }

  if (mainView === "project" && projView === "manpower" && selProject) {
    const list = selProject.manpower.filter((m) =>
      mpFilter === "all" ? true : m.status === mpFilter,
    )
    const title =
      mpFilter === "not_checked_in"
        ? "Not Checked In"
        : mpFilter === "late"
          ? "Late"
          : "All Manpower"
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          transition: "background 0.35s",
        }}
      >
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <BatikBand height={14} opacity={0.85} />
          <div className="px-5 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setProjView("project")}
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
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                {title}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {selProject.name}
              </p>
            </div>
            <div
              className="px-2 py-1 rounded-full"
              style={{
                background:
                  mpFilter === "not_checked_in"
                    ? `${RED}15`
                    : mpFilter === "late"
                      ? `${ORANGE}15`
                      : `${BLUE}15`,
              }}
            >
              <span
                style={{
                  color:
                    mpFilter === "not_checked_in"
                      ? RED
                      : mpFilter === "late"
                        ? ORANGE
                        : BLUE,
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                {list.length} people
              </span>
            </div>
          </div>
        </div>
        <div
          className="flex gap-2 px-4 py-2.5"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          {([
            ["all", "All", BLUE],
            ["not_checked_in", "Not Checked In", RED],
            ["late", "Late", ORANGE],
          ] as const).map(([key, label, color]) => (
            <button
              key={key}
              onClick={() => setMpFilter(key)}
              className="px-3 py-1 rounded-full text-xs font-bold transition-all"
              style={
                mpFilter === key
                  ? { background: color, color: "white" }
                  : { background: T.inputBg, color: T.textSub }
              }
            >
              {label}
            </button>
          ))}
        </div>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {list.map((m, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-3 py-3 rounded-xl"
              style={card}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0"
                style={{
                  background:
                    m.status === "present"
                      ? `${GREEN}20`
                      : m.status === "late"
                        ? `${ORANGE}20`
                        : `${RED}15`,
                  color:
                    m.status === "present"
                      ? GREEN
                      : m.status === "late"
                        ? ORANGE
                        : RED,
                  fontFamily: FPOP,
                }}
              >
                {m.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="flex-1">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 700,
                    fontSize: 13,
                    fontFamily: FPOP,
                  }}
                >
                  {m.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span style={{ color: T.textFaint, fontSize: 10 }}>
                    {m.jabatan}
                  </span>
                  <span style={{ fontSize: 10 }}>{SHIFT_ICON[m.shift]}</span>
                  <span
                    style={{
                      color: SHIFT_COLOR[m.shift],
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "capitalize",
                    }}
                  >
                    {m.shift === "morning"
                      ? "Morning"
                      : m.shift === "afternoon"
                        ? "Afternoon"
                        : "Night"}
                  </span>
                </div>
              </div>
              <div className="text-right">
                {m.checkIn ? (
                  <p
                    style={{
                      color: m.status === "late" ? ORANGE : GREEN,
                      fontWeight: 800,
                      fontSize: 13,
                      fontFamily: FPOP,
                    }}
                  >
                    {m.checkIn}
                  </p>
                ) : (
                  <p style={{ color: RED, fontWeight: 800, fontSize: 11 }}>—</p>
                )}
                <div
                  className="px-2 py-0.5 rounded-full mt-0.5 inline-block"
                  style={{
                    background:
                      m.status === "present"
                        ? `${GREEN}15`
                        : m.status === "late"
                          ? `${ORANGE}15`
                          : `${RED}12`,
                  }}
                >
                  <span
                    style={{
                      color:
                        m.status === "present"
                          ? GREEN
                          : m.status === "late"
                            ? ORANGE
                            : RED,
                      fontSize: 8,
                      fontWeight: 800,
                    }}
                  >
                    {m.status === "present"
                      ? "Present"
                      : m.status === "late"
                        ? "Late"
                        : "Not In"}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <div className="text-center py-12">
              <span style={{ fontSize: 40 }}>✅</span>
              <p style={{ color: T.textFaint, fontSize: 13, marginTop: 8 }}>
                No data
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (mainView === "project" && projView === "project" && selProject) {
    const belum = selProject.manpower.filter(
      (m) => m.status === "not_checked_in",
    ).length
    const terlambat = selProject.manpower.filter(
      (m) => m.status === "late",
    ).length
    const hadir = selProject.manpower.filter(
      (m) => m.status === "present",
    ).length
    const pct = Math.round((hadir / selProject.totalMP) * 100)
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          transition: "background 0.35s",
        }}
      >
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <BatikBand height={14} opacity={0.85} />
          <div className="px-5 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setProjView("cabang")}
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
                  fontSize: 14,
                  fontFamily: FPOP,
                  lineHeight: 1.2,
                }}
              >
                {selProject.name}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <PlaceRoundedIcon sx={{ fontSize: 9, color: T.textFaint }} />
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {selProject.alamat}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 pt-3 pb-6 space-y-3">
          <div className="rounded-2xl p-4" style={card}>
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.08em",
                marginBottom: 10,
              }}
            >
              TODAY'S ATTENDANCE MONITOR
            </p>
            <div className="flex items-center gap-4 mb-4">
              <ArcGauge
                pct={hadir / selProject.totalMP}
                value={`${pct}%`}
                label="PRESENT"
                color={GREEN}
                size={78}
              />
              <div className="flex-1">
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 24,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {hadir}
                  </span>
                  <span style={{ color: T.textFaint, fontSize: 13 }}>
                    / {selProject.totalMP}
                  </span>
                </div>
                <div
                  className="rounded-full overflow-hidden mb-2"
                  style={{ height: 5, background: T.trackColor }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg,${GREEN},#34D399)`,
                      borderRadius: 9999,
                    }}
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setMpFilter("not_checked_in")
                      setProjView("manpower")
                    }}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-full active:scale-95 transition-all"
                    style={{
                      background: `${RED}15`,
                      border: `1px solid ${RED}20`,
                    }}
                  >
                    <span
                      style={{
                        color: RED,
                        fontWeight: 900,
                        fontSize: 13,
                        fontFamily: FPOP,
                      }}
                    >
                      {belum}
                    </span>
                    <span style={{ color: RED, fontSize: 9, fontWeight: 700 }}>
                      Not In
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setMpFilter("late")
                      setProjView("manpower")
                    }}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-full active:scale-95 transition-all"
                    style={{
                      background: `${ORANGE}15`,
                      border: `1px solid ${ORANGE}20`,
                    }}
                  >
                    <span
                      style={{
                        color: ORANGE,
                        fontWeight: 900,
                        fontSize: 13,
                        fontFamily: FPOP,
                      }}
                    >
                      {terlambat}
                    </span>
                    <span
                      style={{ color: ORANGE, fontSize: 9, fontWeight: 700 }}
                    >
                      Late
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="grid grid-cols-3 gap-2 pt-3"
              style={{ borderTop: `1px solid ${T.divider}` }}
            >
              {(["morning", "afternoon", "night"] as const).map((sh) => {
                const mp = selProject.manpower.filter((m) => m.shift === sh)
                const shH = mp.filter((m) => m.status === "present").length
                return (
                  <div
                    key={sh}
                    className="rounded-xl p-2.5"
                    style={{
                      background: T.inputBg,
                      border: `1px solid ${SHIFT_COLOR[sh]}18`,
                    }}
                  >
                    <div className="flex items-center gap-1 mb-1">
                      <span style={{ fontSize: 13 }}>{SHIFT_ICON[sh]}</span>
                      <span
                        style={{
                          color: T.text,
                          fontWeight: 700,
                          fontSize: 11,
                          textTransform: "capitalize",
                        }}
                      >
                        {sh}
                      </span>
                    </div>
                    <p
                      style={{
                        color: SHIFT_COLOR[sh],
                        fontWeight: 900,
                        fontSize: 16,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {shH}
                      <span
                        style={{
                          color: T.textFaint,
                          fontWeight: 600,
                          fontSize: 10,
                        }}
                      >
                        /{mp.length}
                      </span>
                    </p>
                    <div
                      className="mt-1 rounded-full overflow-hidden"
                      style={{ height: 3, background: T.trackColor }}
                    >
                      <div
                        style={{
                          width: `${
                            mp.length ? Math.round((shH / mp.length) * 100) : 0
                          }%`,
                          height: "100%",
                          background: SHIFT_COLOR[sh],
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <button
            onClick={() => {
              setMpFilter("all")
              setProjView("manpower")
            }}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl active:opacity-70 transition-all"
            style={card}
          >
            <div className="flex items-center gap-3">
              <Groups2RoundedIcon sx={{ fontSize: 20, color: BLUE }} />
              <div className="text-left">
                <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                  Manpower List
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {selProject.totalMP} registered
                </p>
              </div>
            </div>
            <ChevronRightRoundedIcon
              sx={{ fontSize: 16, color: T.textFaint }}
            />
          </button>
        </div>
      </div>
    )
  }

  if (mainView === "project" && projView === "cabang" && selCabang) {
    const belumTotal = selCabang.totalMP - selCabang.present - selCabang.late
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          transition: "background 0.35s",
        }}
      >
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <BatikBand height={14} opacity={0.85} />
          <div className="px-5 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setProjView("nasional")}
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
                Branch: {selCabang.name}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {selCabang.code} · {selCabang.totalProject} project
              </p>
            </div>
          </div>
        </div>
        <div className="px-4 pt-3 mb-3">
          <div className="rounded-2xl p-4" style={card}>
            <div className="flex items-center gap-4 mb-3">
              <ArcGauge
                pct={selCabang.present / selCabang.totalMP}
                value={`${Math.round((selCabang.present / selCabang.totalMP) * 100)}%`}
                label="PRESENT"
                color={selCabang.color}
                size={76}
              />
              <div className="flex-1">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 22,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {selCabang.present}
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    /{selCabang.totalMP}
                  </span>
                </p>
                <p style={{ color: T.textSub, fontSize: 11, marginBottom: 6 }}>
                  employees present
                </p>
                <div
                  className="rounded-full overflow-hidden"
                  style={{ height: 5, background: T.trackColor }}
                >
                  <div
                    style={{
                      width: `${Math.round((selCabang.present / selCabang.totalMP) * 100)}%`,
                      height: "100%",
                      background: selCabang.color,
                      borderRadius: 9999,
                    }}
                  />
                </div>
                <div className="flex gap-3 mt-2">
                  <span style={{ color: RED, fontSize: 10, fontWeight: 700 }}>
                    {belumTotal} not in
                  </span>
                  <span
                    style={{ color: ORANGE, fontSize: 10, fontWeight: 700 }}
                  >
                    · {selCabang.late} late
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 pb-6 space-y-2">
          {selCabang.projects.map((p) => {
            const pct = Math.round((p.present / p.totalMP) * 100)
            const belum = p.totalMP - p.present - p.late
            return (
              <button
                key={p.id}
                onClick={() => {
                  setSelProject(p)
                  setProjView("project")
                }}
                className="w-full rounded-xl p-3.5 active:opacity-70 transition-all"
                style={card}
              >
                <div className="flex items-start gap-3 mb-2.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${selCabang.color}18` }}
                  >
                    <LocationCityRoundedIcon
                      sx={{ fontSize: 18, color: selCabang.color }}
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: FPOP,
                        lineHeight: 1.2,
                      }}
                    >
                      {p.name}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <PlaceRoundedIcon
                        sx={{ fontSize: 9, color: T.textFaint }}
                      />
                      <p style={{ color: T.textFaint, fontSize: 10 }}>
                        {p.alamat}
                      </p>
                    </div>
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 15, color: T.textFaint }}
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
                  <span
                    style={{
                      color: T.text,
                      fontWeight: 900,
                      fontSize: 12,
                      fontFamily: FPOP,
                      flexShrink: 0,
                    }}
                  >
                    {p.present}/{p.totalMP}
                  </span>
                  {belum > 0 && (
                    <span
                      style={{
                        color: RED,
                        fontSize: 10,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {belum} not in
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (mainView === "project") {
    const totalHadir = CABANG_DATA.reduce((a, c) => a + c.present, 0)
    const totalMP = CABANG_DATA.reduce((a, c) => a + c.totalMP, 0)
    const totalTerlambat = CABANG_DATA.reduce((a, c) => a + c.late, 0)
    const totalBelum = totalMP - totalHadir - totalTerlambat
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          transition: "background 0.35s",
        }}
      >
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <BatikBand height={14} opacity={0.85} />
          <div className="px-5 pt-3 pb-3 flex items-center gap-3">
            <button
              onClick={() => setMainView("laporan")}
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
                Project Overview
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                National · Mon, Jul 07 2026
              </p>
            </div>
          </div>
        </div>
        <div className="px-4 pt-3 mb-3">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${T.cardBorder}` }}
          >
            <div
              className="px-4 pt-3 pb-2"
              style={{
                background: `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
              }}
            >
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                NATIONAL TOTAL
              </p>
              <p
                style={{
                  color: "white",
                  fontWeight: 900,
                  fontSize: 28,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                989
                <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.75 }}>
                  {" "}
                  active projects
                </span>
              </p>
            </div>
            <div className="px-4 py-3" style={{ background: T.card }}>
              <div className="flex items-center gap-4 mb-3">
                <ArcGauge
                  pct={totalHadir / totalMP}
                  value={`${Math.round((totalHadir / totalMP) * 100)}%`}
                  label="PRESENT"
                  color={GREEN}
                  size={76}
                />
                <div className="flex-1">
                  <div className="flex items-baseline gap-1 mb-1">
                    <span
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 22,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {totalHadir.toLocaleString()}
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 11 }}>
                      / {totalMP.toLocaleString()}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden mb-1.5"
                    style={{ height: 5, background: T.trackColor }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.round((totalHadir / totalMP) * 100)}%`,
                      }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg,${GREEN},#34D399)`,
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                  <div className="flex gap-3">
                    <span style={{ color: RED, fontSize: 10, fontWeight: 700 }}>
                      {totalBelum} not in
                    </span>
                    <span
                      style={{ color: ORANGE, fontSize: 10, fontWeight: 700 }}
                    >
                      · {totalTerlambat} late
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 pb-6 space-y-2">
          {CABANG_DATA.map((c) => {
            const pct = Math.round((c.present / c.totalMP) * 100)
            const belum = c.totalMP - c.present - c.late
            return (
              <button
                key={c.code}
                onClick={() => {
                  setSelCabang(c)
                  setProjView("cabang")
                }}
                className="w-full rounded-xl p-3.5 active:opacity-70 transition-all"
                style={card}
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${c.color}18`,
                      border: `1px solid ${c.color}22`,
                    }}
                  >
                    <LocationCityRoundedIcon
                      sx={{ fontSize: 20, color: c.color }}
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 800,
                        fontSize: 14,
                        fontFamily: FPOP,
                      }}
                    >
                      {c.name}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 10 }}>
                      {c.code} · {c.totalProject} project
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      style={{
                        color: pct >= 80 ? GREEN : pct >= 60 ? ORANGE : RED,
                        fontWeight: 900,
                        fontSize: 14,
                        fontFamily: FPOP,
                      }}
                    >
                      {pct}%
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 9 }}>
                      {c.activeProject} active
                    </p>
                  </div>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 15, color: T.textFaint }}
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
                  <span
                    style={{ color: T.textSub, fontSize: 10, flexShrink: 0 }}
                  >
                    {c.present}/{c.totalMP}
                  </span>
                  {belum > 0 && (
                    <span
                      style={{
                        color: RED,
                        fontSize: 10,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {belum} not in
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        transition: "background 0.35s",
      }}
    >
      <div className="px-5 pt-4 pb-3 flex items-start justify-between">
        <div>
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 22,
              fontFamily: FPOP,
            }}
          >
            Your Record
          </p>
          <p style={{ color: T.textFaint, fontSize: 11 }}>
            Personal attendance summary
          </p>
        </div>
        <button
          onClick={() => setShowCalHist(true)}
          className="w-10 h-10 rounded-2xl flex items-center justify-center mt-0.5 active:scale-95 transition-all"
          style={{ background: `${ORANGE}15`, border: `1px solid ${ORANGE}30` }}
        >
          <CalendarMonthRoundedIcon sx={{ fontSize: 20, color: ORANGE }} />
        </button>
      </div>

      <div className="px-4 mb-3">
        <div className="rounded-2xl p-4" style={card}>
          <div className="flex items-center gap-4 mb-3">
            <ArcGauge
              pct={19 / 22}
              value="86%"
              label="ATTENDANCE"
              color={GREEN}
              size={76}
            />
            <div className="flex-1">
              <div className="flex items-baseline gap-1 mb-1">
                <span
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 26,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  19
                </span>
                <span
                  style={{ color: T.textFaint, fontSize: 13, fontWeight: 600 }}
                >
                  / 22 work days
                </span>
              </div>
              <div
                className="rounded-full overflow-hidden mb-2"
                style={{ height: 5, background: T.trackColor }}
              >
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "86%" }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  style={{
                    background: `linear-gradient(90deg,${GREEN},#34D399)`,
                  }}
                />
              </div>
              <div className="flex gap-3">
                <span style={{ color: GREEN, fontSize: 11, fontWeight: 700 }}>
                  19 Present
                </span>
                <span style={{ color: ORANGE, fontSize: 11, fontWeight: 700 }}>
                  3 Late
                </span>
                <span style={{ color: RED, fontSize: 11, fontWeight: 700 }}>
                  1 Absent
                </span>
              </div>
            </div>
          </div>
          <div
            className="grid grid-cols-3 gap-2 pt-3"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            {/* Total Jam */}
            <div className="rounded-xl p-2.5" style={{ background: T.inputBg }}>
              <p
                style={{
                  color: BLUE,
                  fontWeight: 900,
                  fontSize: 17,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                184h
              </p>
              <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                Total Hours
              </p>
            </div>
            {/* Tepat Waktu — moved here from col 3 */}
            <div className="rounded-xl p-2.5" style={{ background: T.inputBg }}>
              <p
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 17,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                86%
              </p>
              <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                On Time
              </p>
            </div>
            {/* Hari Kerja — % hari kerja selesai tahun ini (158/250 hari) */}
            <div className="rounded-xl p-2.5" style={{ background: T.inputBg }}>
              <p
                style={{
                  color: ORANGE,
                  fontWeight: 900,
                  fontSize: 17,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                63%
              </p>
              <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                Work Days
              </p>
              <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                158/250 days
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 mb-3">
        <div className="rounded-2xl p-4" style={card}>
          <p
            style={{
              color: T.text,
              fontWeight: 800,
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            Daily Work Hours
          </p>
          <WeeklyHoursChart
            data={weekData}
            color={ORANGE}
            textFaint={T.textFaint}
            gradId={`laporan-wk-${gid}`}
          />
        </div>
      </div>
      <div className="px-4 mb-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              Icon: CheckCircleRoundedIcon,
              label: "Present",
              val: 19,
              color: GREEN,
              bg: `${GREEN}12`,
            },
            {
              Icon: AccessTimeRoundedIcon,
              label: "Late",
              val: 3,
              color: ORANGE,
              bg: `${ORANGE}12`,
            },
            {
              Icon: FingerprintRoundedIcon,
              label: "Absent",
              val: 1,
              color: RED,
              bg: `${RED}12`,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl overflow-hidden"
              style={{ border: `1px solid ${s.color}20` }}
            >
              <div
                className="flex flex-col items-center py-3"
                style={{ background: s.bg }}
              >
                <s.Icon sx={{ fontSize: 22, color: s.color }} />
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 24,
                    fontFamily: FPOP,
                    lineHeight: 1.1,
                  }}
                >
                  {s.val}
                </p>
              </div>
              <div
                className="py-1.5 text-center"
                style={{ background: T.card }}
              >
                <p
                  style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}
                >
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 mb-3">
        <div className="rounded-2xl p-4" style={card}>
          <p
            style={{
              color: T.text,
              fontWeight: 800,
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            This Month's Achievement
          </p>
          {[
            { label: "Attendance", pct: 94, color: GREEN },
            { label: "On Time", pct: 86, color: ORANGE },
          ].map((p) => (
            <div key={p.label} className="mb-3 last:mb-0">
              <div className="flex justify-between mb-1.5">
                <span
                  style={{ color: T.textSub, fontSize: 11, fontWeight: 600 }}
                >
                  {p.label}
                </span>
                <span
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 11,
                    fontFamily: FPOP,
                  }}
                >
                  {p.pct}%
                </span>
              </div>
              <div
                className="rounded-full overflow-hidden"
                style={{ height: 4, background: T.inputBg }}
              >
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${p.pct}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  style={{ background: p.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* ── Pengajuan Cuti ── */}
      <div className="px-4 mb-3">
        <PengajuanCuti T={T} card={card} />
      </div>

      <div className="px-4 pb-6">
        <button
          onClick={() => {
            setMainView("project")
            setProjView("nasional")
          }}
          className="w-full rounded-xl p-4 flex items-center gap-3 active:opacity-70 transition-all"
          style={{
            background: `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
            boxShadow: "0 4px 18px rgba(249,115,22,0.35)",
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <WorkRoundedIcon sx={{ fontSize: 22, color: "white" }} />
          </div>
          <div className="flex-1 text-left">
            <p
              style={{
                color: "white",
                fontWeight: 800,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              Project Overview
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
              989 projects · Attendance monitor by branch
            </p>
          </div>
          <ChevronRightRoundedIcon
            sx={{ fontSize: 20, color: "rgba(255,255,255,0.7)" }}
          />
        </button>
      </div>
    </div>
  )
}

// ── CFtalk Chart Card (exported for App.tsx) ──────────────────────────────────
const CFTALK_DATA = {
  nasional: { menunggu: 16, proses: 11, selesai: 35, total: 62 },
  cabang: [
    { name: "Jakarta", menunggu: 4, proses: 3, selesai: 11, total: 18 },
    { name: "Jawa Barat", menunggu: 3, proses: 2, selesai: 8, total: 13 },
    { name: "Jawa Tengah", menunggu: 2, proses: 2, selesai: 6, total: 10 },
    { name: "Jawa Timur", menunggu: 3, proses: 1, selesai: 4, total: 8 },
    { name: "Bali", menunggu: 2, proses: 1, selesai: 2, total: 5 },
    { name: "Sumatera", menunggu: 1, proses: 1, selesai: 2, total: 4 },
    { name: "RRA", menunggu: 1, proses: 1, selesai: 2, total: 4 },
  ],
  proyek: [
    {
      name: "Ciputra World Jakarta",
      cabang: "Jakarta",
      menunggu: 2,
      proses: 1,
      selesai: 5,
    },
    {
      name: "Sequis Tower",
      cabang: "Jakarta",
      menunggu: 2,
      proses: 2,
      selesai: 6,
    },
    {
      name: "Waterpark Lippo Cikrg",
      cabang: "Jawa Barat",
      menunggu: 3,
      proses: 2,
      selesai: 8,
    },
    {
      name: "Ciputra Mall Semarang",
      cabang: "Jawa Tengah",
      menunggu: 2,
      proses: 2,
      selesai: 6,
    },
    {
      name: "Transmart Rungkut",
      cabang: "Jawa Timur",
      menunggu: 3,
      proses: 1,
      selesai: 4,
    },
  ],
}

type CftalkLevel = "nasional" | "cabang" | "proyek"

// ── CFtalk feed data ──────────────────────────────────────────────────────────
interface CFReport {
  id: string
  project: string
  cabang: string
  cfCode: string
  status: "pending" | "in_progress" | "done"
  timeAgo: string
  reporter: { initials: string; name: string; color: string }
  imageLabel: string
  imageBg: string
  imageEmoji: string
  description: string
  comments: number
  replies: number
  isNew?: boolean
}

// ── CTalk data (client-sourced feedback) ─────────────────────────────────────
const CTALK_DATA = {
  nasional: { menunggu: 9, proses: 6, selesai: 22, total: 37 },
  cabang: [
    { name: "Jakarta", menunggu: 3, proses: 2, selesai: 8, total: 13 },
    { name: "Jawa Barat", menunggu: 2, proses: 1, selesai: 5, total: 8 },
    { name: "Jawa Tengah", menunggu: 1, proses: 1, selesai: 3, total: 5 },
    { name: "Jawa Timur", menunggu: 1, proses: 1, selesai: 2, total: 4 },
    { name: "Bali", menunggu: 1, proses: 1, selesai: 2, total: 4 },
    { name: "Sumatera", menunggu: 1, proses: 0, selesai: 1, total: 2 },
    { name: "RRA", menunggu: 0, proses: 0, selesai: 1, total: 1 },
  ],
  proyek: [
    {
      name: "Ciputra World Jakarta",
      cabang: "Jakarta",
      menunggu: 1,
      proses: 1,
      selesai: 3,
    },
    {
      name: "Sequis Tower",
      cabang: "Jakarta",
      menunggu: 2,
      proses: 1,
      selesai: 5,
    },
    {
      name: "Waterpark Lippo Cikrg",
      cabang: "Jawa Barat",
      menunggu: 2,
      proses: 1,
      selesai: 4,
    },
    {
      name: "Ciputra Mall Semarang",
      cabang: "Jawa Tengah",
      menunggu: 1,
      proses: 1,
      selesai: 3,
    },
    {
      name: "Transmart Rungkut",
      cabang: "Jawa Timur",
      menunggu: 1,
      proses: 1,
      selesai: 2,
    },
  ],
}

interface CTReport {
  id: string
  project: string
  cabang: string
  ctCode: string
  status: "pending" | "in_progress" | "done" | "finish"
  timeAgo: string
  dateDetail: string
  client: { initials: string; name: string; color: string }
  imageLabel: string
  imageBg: string
  imageEmoji: string
  description: string
  isNew?: boolean
}

const CT_REPORTS: CTReport[] = [
  {
    id: "CT-JKT-001",
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    ctCode: "CT-JKT-001",
    status: "pending",
    timeAgo: "1 hour ago",
    dateDetail: "August 19, 2026 · 14:18",
    client: { initials: "CW", name: "Ciputra World", color: BLUE },
    imageLabel: "DIRTY CORRIDOR",
    imageBg: "linear-gradient(160deg,#1a2f5c 0%,#0d1a3d 100%)",
    imageEmoji: "🏢",
    description:
      "Corridor B2 area has not been cleaned since this morning. We have reported it to the duty officer but there has been no follow-up until noon.",
    isNew: true,
  },
  {
    id: "CT-JKT-003",
    project: "Sequis Tower",
    cabang: "Jakarta",
    ctCode: "CT-JKT-003",
    status: "in_progress",
    timeAgo: "3 hours ago",
    dateDetail: "August 19, 2026 · 12:05",
    client: { initials: "ST", name: "Sequis Tower", color: PURPLE },
    imageLabel: "ODOROUS LOBBY",
    imageBg: "linear-gradient(160deg,#2d1a4a 0%,#1a0d2e 100%)",
    imageEmoji: "🌫️",
    description:
      "The lobby on floor 12 has an unpleasant odor. Employees are complaining. Please handle with high priority.",
    isNew: true,
  },
  {
    id: "CT-JBR-002",
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    ctCode: "CT-JBR-002",
    status: "in_progress",
    timeAgo: "5 hours ago",
    dateDetail: "August 19, 2026 · 10:22",
    client: { initials: "WL", name: "Lippo Cikarang", color: TEAL },
    imageLabel: "DIRTY TOILET",
    imageBg: "linear-gradient(160deg,#0f3d3d 0%,#082929 100%)",
    imageEmoji: "🚻",
    description:
      "The visitor toilet in the pool area is not clean. We have photographed the condition. Please address this before the weekend.",
  },
  {
    id: "CT-JBR-007",
    project: "Piazza Grande - Summarecon",
    cabang: "Jawa Barat",
    ctCode: "CT-JBR-007",
    status: "finish",
    timeAgo: "1 day ago",
    dateDetail: "August 18, 2026 · 09:45",
    client: { initials: "PG", name: "Summarecon", color: GREEN },
    imageLabel: "SMUDGED GLASS",
    imageBg: "linear-gradient(160deg,#1a3d1a 0%,#0d290d 100%)",
    imageEmoji: "🪟",
    description:
      "The main entrance glass is dirty with handprints. The team handled it well. Thank you for your quick response, we are satisfied.",
  },
  {
    id: "CT-JTM-004",
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    ctCode: "CT-JTM-004",
    status: "pending",
    timeAgo: "2 days ago",
    dateDetail: "August 17, 2026 · 16:30",
    client: { initials: "TR", name: "Transmart", color: ORANGE },
    imageLabel: "DIRTY ESCALATOR",
    imageBg: "linear-gradient(160deg,#4a2800 0%,#2e1800 100%)",
    imageEmoji: "⚡",
    description:
      "The escalator area is dirty and there are water puddles. Visitors feel uncomfortable. Please prioritize handling immediately.",
  },
]

const CF_REPORTS: CFReport[] = [
  {
    id: "CF-JKT-001",
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    cfCode: "CF-JKT-001",
    status: "pending",
    timeAgo: "5 min ago",
    reporter: { initials: "SR", name: "Siti Rahma", color: ORANGE },
    imageLabel: "DIRTY TOILET",
    imageBg: "linear-gradient(160deg,#1a5c3a 0%,#0d3d26 100%)",
    imageEmoji: "🚽",
    description:
      "The toilet on floor 3 in the food court area has an unpleasant odor. The toilet is clogged and the floor is wet. Visitors keep complaining about this condition. Please address this immediately.",
    comments: 3,
    replies: 1,
    isNew: true,
  },
  {
    id: "CF-JKT-007",
    project: "Sequis Tower",
    cabang: "Jakarta",
    cfCode: "CF-JKT-007",
    status: "in_progress",
    timeAgo: "23 min ago",
    reporter: { initials: "BS", name: "Budi Santoso", color: BLUE },
    imageLabel: "PILING TRASH",
    imageBg: "linear-gradient(160deg,#7c3d0a 0%,#4a2305 100%)",
    imageEmoji: "🗑️",
    description:
      "Garbage in the basement 2 parking area has been piling up since yesterday. The waste collection point is full and there is no pickup. Please coordinate with the waste vendor immediately.",
    comments: 7,
    replies: 3,
    isNew: true,
  },
  {
    id: "CF-JBR-003",
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    cfCode: "CF-JBR-003",
    status: "in_progress",
    timeAgo: "1 hour ago",
    reporter: { initials: "TR", name: "Toni Ramdani", color: PURPLE },
    imageLabel: "SLIPPERY FLOOR",
    imageBg: "linear-gradient(160deg,#1e3a5f 0%,#0f2040 100%)",
    imageEmoji: "⚠️",
    description:
      "The floor in the B1 visitor locker area is slippery after cleaning. No warning signs are posted. Risk of visitors slipping is very high.",
    comments: 5,
    replies: 2,
  },
  {
    id: "CF-JBR-009",
    project: "Piazza Grande - Summarecon",
    cabang: "Jawa Barat",
    cfCode: "CF-JBR-009",
    status: "done",
    timeAgo: "2 hours ago",
    reporter: { initials: "RH", name: "Rina Hartati", color: TEAL },
    imageLabel: "DIRTY GLASS",
    imageBg: "linear-gradient(160deg,#1a4040 0%,#0d2929 100%)",
    imageEmoji: "🪟",
    description:
      "The main lobby facade glass has not been cleaned for 3 days. Very visible from outside and tarnishing the building's image. Already handled by the gondola team.",
    comments: 12,
    replies: 5,
  },
  {
    id: "CF-JTG-002",
    project: "Ciputra Mall Semarang",
    cabang: "Jawa Tengah",
    cfCode: "CF-JTG-002",
    status: "pending",
    timeAgo: "3 hours ago",
    reporter: { initials: "DW", name: "Dewi Wahyuni", color: RED },
    imageLabel: "DIRTY ESCALATOR",
    imageBg: "linear-gradient(160deg,#3d1a1a 0%,#290d0d 100%)",
    imageEmoji: "🏗️",
    description:
      "The gaps in the escalators on floors 2-3 are dirty and dusty. Not cleaned for over a week. Visitors have given negative comments.",
    comments: 4,
    replies: 0,
  },
  {
    id: "CF-BAL-005",
    project: "Hotel Apurva Kempinski",
    cabang: "Bali",
    cfCode: "CF-BAL-005",
    status: "pending",
    timeAgo: "4 hours ago",
    reporter: { initials: "MS", name: "Made Suastika", color: GREEN },
    imageLabel: "DIRTY POOL",
    imageBg: "linear-gradient(160deg,#0f3d4a 0%,#082930 100%)",
    imageEmoji: "🏊",
    description:
      "The outdoor pool area has been cloudy for 2 days. Many hotel guests are complaining. Please proceed with pool cleaning immediately.",
    comments: 9,
    replies: 4,
  },
]

const STATUS_FEED: Record<string, { label: string; color: string; bg: string }> =
  {
    pending: { label: "Pending", color: "#F59E0B", bg: "#F59E0B1A" },
    in_progress: { label: "In Progress", color: BLUE, bg: `${BLUE}1A` },
    done: { label: "Done", color: GREEN, bg: `${GREEN}1A` },
    finish: { label: "Finish ✓", color: "#10B981", bg: "#10B9811A" },
  }

function DonutSlices({
  done,
  in_progress,
  pending,
  total,
}: {
  done: number
  in_progress: number
  pending: number
  total: number
}) {
  const slices = [
    { val: done, color: "rgba(255,255,255,0.9)" },
    { val: in_progress, color: "rgba(255,255,255,0.45)" },
    { val: pending, color: "rgba(255,255,255,0.2)" },
  ]
  let a = -Math.PI / 2
  return (
    <>
      {slices.map((s, i) => {
        const sweep = total > 0 ? (s.val / total) * 2 * Math.PI : 0
        const x1 = 23 + 19 * Math.cos(a),
          y1 = 23 + 19 * Math.sin(a)
        const x2 = 23 + 19 * Math.cos(a + sweep),
          y2 = 23 + 19 * Math.sin(a + sweep)
        const xi1 = 23 + 12 * Math.cos(a),
          yi1 = 23 + 12 * Math.sin(a)
        const xi2 = 23 + 12 * Math.cos(a + sweep),
          yi2 = 23 + 12 * Math.sin(a + sweep)
        const lg = sweep > Math.PI ? 1 : 0
        const d = `M${x1},${y1} A19,19 0 ${lg},1 ${x2},${y2} L${xi2},${yi2} A12,12 0 ${lg},0 ${xi1},${yi1} Z`
        a += sweep
        return <path key={i} d={d} fill={s.color} />
      })}
    </>
  )
}

function HKProgressBar({
  done,
  in_progress,
  pending,
  total,
}: {
  done: number
  in_progress: number
  pending: number
  total: number
}) {
  const vals = [done, in_progress, pending]
  const clrs = [GREEN, BLUE, "#F59E0B"]
  return (
    <div className="flex h-full">
      {vals.map((v, i) => (
        <div
          key={i}
          style={{
            width: total > 0 ? `${((v / total) * 100).toFixed(1)}%` : "0%",
            background: clrs[i],
          }}
        />
      ))}
    </div>
  )
}

// ── CFtalk home chart card ────────────────────────────────────────────────────
export function CFtalkChartCard({
  onOpen,
  onOpenWithState,
}: {
  onOpen: () => void
  onOpenWithState?: (
    type: "cf" | "ct",
    drillView?: TalkDrillView,
    filter?: FeedStatusFilter,
  ) => void
}) {
  const { T } = useTheme()
  const [talkType, setTalkType] = useState<"cf" | "ct">("cf")

  const COLORS = { pending: "#F59E0B", in_progress: BLUE, done: GREEN }
  const LABELS = {
    pending: "Pending",
    in_progress: "In Progress",
    done: "Done",
  }

  const isCf = talkType === "cf"
  const accentColor = isCf ? GREEN : RED
  const gradBg = isCf
    ? "linear-gradient(135deg,#059669 0%,#047857 100%)"
    : "linear-gradient(135deg,#EF4444 0%,#DC2626 100%)"

  const feedReports = isCf ? CF_REPORTS : CT_REPORTS
  const N = {
    pending: feedReports.filter((r) => r.status === "pending").length,
    in_progress: feedReports.filter((r) => r.status === "in_progress").length,
    done: feedReports.filter(
      (r) => r.status === "done" || r.status === "finish",
    ).length,
    total: feedReports.length,
  }
  const resolvedPct = N.total > 0 ? Math.round((N.done / N.total) * 100) : 0

  const cfNew = CF_REPORTS.filter((r) => r.isNew).length
  const ctNew = CT_REPORTS.filter((r) => r.isNew).length
  const latestNew = isCf ? cfNew : ctNew

  function open(
    type: "cf" | "ct",
    drillView?: TalkDrillView,
    filter?: FeedStatusFilter,
  ) {
    if (onOpenWithState) {
      onOpenWithState(type, drillView, filter)
    } else {
      onOpen()
    }
  }

  return (
    <div className="px-4 mb-3">
      {/* Toggle */}
      <div
        className="flex mb-2 rounded-full p-0.5"
        style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
      >
        <button
          onClick={() => setTalkType("cf")}
          className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full transition-all"
          style={
            isCf
              ? {
                  background: GREEN,
                  boxShadow: "0 2px 8px rgba(34,197,94,0.35)",
                }
              : { background: "transparent" }
          }
        >
          <ForumRoundedIcon
            sx={{ fontSize: 11, color: isCf ? "white" : T.textFaint }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: isCf ? "white" : T.textFaint,
            }}
          >
            CFtalk
          </span>
          {cfNew > 0 && (
            <span
              style={{
                background: isCf ? "rgba(255,255,255,0.25)" : RED,
                color: "white",
                fontSize: 8,
                fontWeight: 900,
                padding: "0 4px",
                borderRadius: 9,
              }}
            >
              {cfNew}
            </span>
          )}
        </button>
        <button
          onClick={() => setTalkType("ct")}
          className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full transition-all"
          style={
            !isCf
              ? { background: RED, boxShadow: "0 2px 8px rgba(239,68,68,0.35)" }
              : { background: "transparent" }
          }
        >
          <ChatBubbleOutlineRoundedIcon
            sx={{ fontSize: 11, color: !isCf ? "white" : T.textFaint }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: !isCf ? "white" : T.textFaint,
            }}
          >
            CTalk
          </span>
          {ctNew > 0 && (
            <span
              style={{
                background: !isCf ? "rgba(255,255,255,0.25)" : RED,
                color: "white",
                fontSize: 8,
                fontWeight: 900,
                padding: "0 4px",
                borderRadius: 9,
              }}
            >
              {ctNew}
            </span>
          )}
        </button>
      </div>

      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: T.card,
          border: `1px solid ${T.cardBorder}`,
          boxShadow: `0 4px 16px ${accentColor}10`,
        }}
      >
        {/* Gradient header — tappable → opens full screen */}
        <button
          className="w-full text-left active:opacity-90 transition-all"
          onClick={() => open(talkType)}
          style={{ background: gradBg }}
        >
          <div className="px-4 pt-3 pb-1">
            <div className="flex items-center justify-between">
              <div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: 10,
                    fontWeight: 600,
                  }}
                >
                  {isCf ? "CFtalk" : "CTalk"} · This Month
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 8,
                    marginBottom: 2,
                  }}
                >
                  {isCf ? "Internal Findings" : "Client Feedback"}
                </p>
                <div className="flex items-end gap-2 mt-0.5">
                  <span
                    style={{
                      color: "white",
                      fontWeight: 900,
                      fontSize: 36,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {resolvedPct}%
                  </span>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.75)",
                      fontSize: 11,
                      marginBottom: 3,
                    }}
                  >
                    resolved
                  </span>
                </div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    fontSize: 10,
                    marginTop: 2,
                  }}
                >
                  {N.done} of {N.total} reports handled
                </p>
              </div>
              <svg width={52} height={52} viewBox="0 0 46 46">
                <DonutSlices
                  done={N.done}
                  in_progress={N.in_progress}
                  pending={N.pending}
                  total={N.total}
                />
              </svg>
            </div>
            <div
              className="mt-2.5 rounded-full overflow-hidden mb-3"
              style={{ height: 5, background: "rgba(0,0,0,0.25)" }}
            >
              <div
                style={{
                  width: `${resolvedPct}%`,
                  height: "100%",
                  background: "white",
                  borderRadius: 9999,
                }}
              />
            </div>
          </div>
        </button>

        {/* Status chips — each clickable with filter */}
        <div className="px-3 py-2">
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            {(["pending", "in_progress", "done"] as const).map((k) => (
              <button
                key={k}
                onClick={() => open(talkType, "feed", k)}
                className="rounded-xl py-2 text-center active:scale-[0.96] transition-all"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${COLORS[k]}25`,
                }}
              >
                <p
                  style={{
                    color: COLORS[k],
                    fontWeight: 900,
                    fontSize: 20,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {N[k]}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
                  {LABELS[k]}
                </p>
              </button>
            ))}
          </div>
          <div
            className="rounded-xl overflow-hidden mb-1.5"
            style={{ height: 14, background: T.trackColor }}
          >
            <HKProgressBar
              done={N.done}
              in_progress={N.in_progress}
              pending={N.pending}
              total={N.total}
            />
          </div>
          <div className="flex gap-3 justify-center pb-1">
            {(["done", "in_progress", "pending"] as const).map((k) => (
              <div key={k} className="flex items-center gap-1">
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 2,
                    background: COLORS[k],
                  }}
                />
                <span style={{ color: T.textFaint, fontSize: 9 }}>
                  {LABELS[k]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Latest row */}
        <button
          onClick={() => open(talkType, "feed", "all")}
          className="w-full flex items-center justify-between px-3 py-2.5 active:opacity-70"
          style={{ borderTop: `1px solid ${T.divider}` }}
        >
          <div className="flex items-center gap-1.5">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: isCf ? GREEN : RED }}
            />
            <span style={{ color: T.text, fontSize: 11, fontWeight: 800 }}>
              Latest {isCf ? "CFtalk" : "CTalk"}
            </span>
            {latestNew > 0 && (
              <span
                style={{
                  background: `${RED}18`,
                  color: RED,
                  fontSize: 8,
                  fontWeight: 900,
                  padding: "1px 5px",
                  borderRadius: 4,
                }}
              >
                {latestNew} New
              </span>
            )}
          </div>
          <ChevronRightRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
        </button>
      </div>
    </div>
  )
}

// ── CFtalk full screen ────────────────────────────────────────────────────────

// Per-report timeline data
interface CFTimelineReply {
  initials: string
  name: string
  color: string
  msg: string
  deltaMin: number
}
interface CFTimeline {
  foundAt: string
  responses: CFTimelineReply[]
}
const REPORT_TIMELINES: Record<string, CFTimeline> = {
  "CF-JKT-001": {
    foundAt: "2026/08/09 at 23:07",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 5,
      },
      {
        initials: "FM",
        name: "FM Cabang",
        color: ORANGE,
        msg: "Communicated to the duty officer.",
        deltaMin: 18,
      },
    ],
  },
  "CF-JKT-007": {
    foundAt: "2026/08/09 at 22:49",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 3,
      },
      {
        initials: "FM",
        name: "FM Cabang",
        color: ORANGE,
        msg: "Coordination is underway with the waste vendor.",
        deltaMin: 10,
      },
      {
        initials: "SP",
        name: "SPV Lapangan",
        color: BLUE,
        msg: "Team has been dispatched to basement 2 location.",
        deltaMin: 22,
      },
    ],
  },
  "CF-JBR-003": {
    foundAt: "2026/08/09 at 22:12",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 7,
      },
      {
        initials: "SP",
        name: "SPV Lapangan",
        color: BLUE,
        msg: "Warning signs have been posted. Area is safe.",
        deltaMin: 25,
      },
    ],
  },
  "CF-JBR-009": {
    foundAt: "2026/08/09 at 21:12",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 4,
      },
      {
        initials: "FM",
        name: "FM Cabang",
        color: ORANGE,
        msg: "The gondola team has been scheduled for this morning.",
        deltaMin: 15,
      },
      {
        initials: "SP",
        name: "SPV Lapangan",
        color: BLUE,
        msg: "Work complete. Glass is clean and shiny.",
        deltaMin: 62,
      },
    ],
  },
  "CF-JTG-002": {
    foundAt: "2026/08/09 at 20:12",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 6,
      },
      {
        initials: "FM",
        name: "FM Cabang",
        color: ORANGE,
        msg: "Cleaning team directed to the escalator location.",
        deltaMin: 20,
      },
    ],
  },
  "CF-BAL-005": {
    foundAt: "2026/08/09 at 19:12",
    responses: [
      {
        initials: "TR",
        name: "Tim Respon",
        color: PURPLE,
        msg: "We are following up, please wait.",
        deltaMin: 8,
      },
      {
        initials: "FM",
        name: "FM Cabang",
        color: ORANGE,
        msg: "Pool cleaning team is being prepared.",
        deltaMin: 30,
      },
    ],
  },
}

// Photo stages per report
interface PhotoStage {
  label: string
  sublabel: string
  bg: string
  emoji: string
  timestamp: string
}
function getPhotoStages(r: CFReport): PhotoStage[] {
  return [
    {
      label: "FINDING",
      sublabel: "Before",
      bg: r.imageBg,
      emoji: r.imageEmoji,
      timestamp:
        (REPORT_TIMELINES[r.id]?.foundAt
          ?.replace("pukul", "")
          .replace("/", "")
          .split(" ")
          .slice(-1)[0] ?? "00:00") + " 09-Aug-2026",
    },
    {
      label: "IN PROGRESS",
      sublabel: "Progress",
      bg: "linear-gradient(160deg,#1e3a6e 0%,#0f1f40 100%)",
      emoji: "👷",
      timestamp: (() => {
        const delta =
          REPORT_TIMELINES[r.id]?.responses?.find(
            (x) => x.name === "SPV Lapangan",
          )?.deltaMin ?? 20
        return `+${delta} min · 09-Aug-2026`
      })(),
    },
    {
      label: "RESOLVED",
      sublabel: "After",
      bg: "linear-gradient(160deg,#064e3b 0%,#022c22 100%)",
      emoji: "✅",
      timestamp: "Done · 09-Aug-2026",
    },
  ]
}

// ── Photo carousel (Before / Progress / After) ────────────────────────────────
function CFPhotoCarousel({
  r,
  T,
  startAt = 0,
}: {
  r: CFReport
  T: any
  startAt?: number
}) {
  const [idx, setIdx] = useState(startAt)
  const [dragStart, setDragStart] = useState<number | null>(null)
  const stages = getPhotoStages(r)

  function onPointerDown(e: React.PointerEvent) {
    setDragStart(e.clientX)
  }
  function onPointerUp(e: React.PointerEvent) {
    if (dragStart === null) return
    const dx = e.clientX - dragStart
    if (dx < -40 && idx < 2) setIdx((i) => i + 1)
    else if (dx > 40 && idx > 0) setIdx((i) => i - 1)
    setDragStart(null)
  }

  const stage = stages[idx]
  const STAGE_COLORS = [ORANGE, BLUE, GREEN]

  return (
    <div>
      {/* Stage tab pills */}
      <div
        className="flex gap-0"
        style={{ borderBottom: `1px solid rgba(255,255,255,0.08)` }}
      >
        {stages.map((s, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="flex-1 py-2 text-center"
            style={{
              borderBottom:
                idx === i
                  ? `2.5px solid ${STAGE_COLORS[i]}`
                  : "2.5px solid transparent",
            }}
          >
            <span
              style={{
                fontSize: 9,
                fontWeight: 900,
                color: idx === i ? STAGE_COLORS[i] : T.textFaint,
                letterSpacing: "0.06em",
              }}
            >
              {s.label}
            </span>
            <p style={{ fontSize: 8, color: T.textFaint, fontWeight: 600 }}>
              {s.sublabel}
            </p>
          </button>
        ))}
      </div>

      {/* Photo */}
      <div
        className="relative overflow-hidden select-none"
        style={{ height: 200 }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: stage.bg,
            transition: "background 0.35s ease",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span
            style={{
              fontSize: 60,
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
            }}
          >
            {stage.emoji}
          </span>
          <div
            className="px-5 py-2 rounded-full"
            style={{
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(4px)",
            }}
          >
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
                letterSpacing: "0.15em",
              }}
            >
              {stage.label}
            </span>
          </div>
        </div>
        {/* Timestamp watermark bottom-right */}
        <div className="absolute bottom-2 right-3">
          <span
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 9,
              fontFamily: "monospace",
              textShadow: "0 1px 3px rgba(0,0,0,0.8)",
              background: "rgba(0,0,0,0.35)",
              padding: "2px 6px",
              borderRadius: 4,
            }}
          >
            {stage.timestamp}
          </span>
        </div>
        {/* Reporter overlay bottom-left */}
        <div className="absolute bottom-2 left-3 flex items-center gap-1.5">
          <CFAvatar
            initials={r.reporter.initials}
            color={r.reporter.color}
            size={24}
          />
          <span
            style={{
              color: "white",
              fontSize: 10,
              fontWeight: 800,
              textShadow: "0 1px 4px rgba(0,0,0,0.8)",
            }}
          >
            {r.reporter.name}
          </span>
        </div>
        {/* Swipe hint arrows */}
        {idx > 0 && (
          <button
            onClick={() => setIdx((i) => i - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
            }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 18, color: "white" }} />
          </button>
        )}
        {idx < 2 && (
          <button
            onClick={() => setIdx((i) => i + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
            }}
          >
            <ChevronRightRoundedIcon sx={{ fontSize: 18, color: "white" }} />
          </button>
        )}
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-1.5 py-1.5">
        {stages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: idx === i ? 16 : 6,
              height: 6,
              borderRadius: 9999,
              background: idx === i ? STAGE_COLORS[i] : T.trackColor,
              transition: "all 0.25s ease",
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ── Timeline thread ────────────────────────────────────────────────────────────
function CFTimeline2({ r, T }: { r: CFReport; T: any }) {
  const [replyText, setReplyText] = useState("")
  const tl = REPORT_TIMELINES[r.id] ?? {
    foundAt: "2026/08/09 at 12:00",
    responses: [],
  }

  return (
    <div className="px-4 py-3">
      {/* Initial finding timestamp */}
      <div className="flex items-start gap-2 mb-3">
        <CFAvatar
          initials={r.reporter.initials}
          color={r.reporter.color}
          size={30}
        />
        <div className="flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span style={{ color: T.text, fontWeight: 900, fontSize: 11 }}>
              {r.reporter.name}
            </span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>
              · {r.cfCode}
            </span>
          </div>
          <p style={{ color: T.textFaint, fontSize: 9, marginBottom: 4 }}>
            {tl.foundAt}
          </p>
          <p style={{ color: T.text, fontSize: 12, lineHeight: 1.5 }}>
            {r.description}
          </p>
        </div>
      </div>

      {/* Vertical connector + responses */}
      <div
        className="relative pl-3 ml-3"
        style={{ borderLeft: `2px solid ${T.divider}` }}
      >
        {tl.responses.map((rep, i) => (
          <div key={i} className="flex items-start gap-2 mb-3 relative">
            {/* Connector dot */}
            <div
              style={{
                position: "absolute",
                left: -8,
                top: 8,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: rep.color,
                border: `2px solid ${T.bg}`,
              }}
            />
            <CFAvatar initials={rep.initials} color={rep.color} size={28} />
            <div
              className="flex-1 rounded-2xl px-3 py-2"
              style={{ background: T.inputBg }}
            >
              <div className="flex items-center justify-between gap-1 mb-0.5 flex-wrap">
                <span
                  style={{ color: rep.color, fontSize: 10, fontWeight: 900 }}
                >
                  {rep.name}
                </span>
                <div className="flex items-center gap-1.5">
                  <span style={{ color: T.textFaint, fontSize: 8 }}>
                    {tl.foundAt.split(" at")[0]}
                  </span>
                  <span
                    style={{
                      background: `${rep.color}20`,
                      color: rep.color,
                      fontSize: 8,
                      fontWeight: 900,
                      padding: "1px 5px",
                      borderRadius: 8,
                    }}
                  >
                    +{rep.deltaMin} min
                  </span>
                </div>
              </div>
              <p style={{ color: T.text, fontSize: 11, lineHeight: 1.5 }}>
                {rep.msg}
              </p>
            </div>
          </div>
        ))}

        {/* Reply input */}
        <div className="flex items-center gap-2 mt-1">
          <CFAvatar initials="AN" color={TEAL} size={28} />
          <div
            className="flex-1 flex items-center rounded-2xl px-3 py-2"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <input
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write follow-up..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: T.text,
                fontSize: 11,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Full detail view of one report ────────────────────────────────────────────
function CFReportDetail({
  r,
  T,
  onBack,
}: {
  r: CFReport
  T: any
  onBack: () => void
}) {
  const sc = STATUS_FEED[r.status]
  const startAt = r.status === "done" ? 2 : 0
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
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
          </button>
          <CFAvatar
            initials={r.reporter.initials}
            color={r.reporter.color}
            size={32}
          />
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
              {r.project}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              {r.cfCode} · {r.cabang}
            </p>
          </div>
          <span
            style={{
              background: sc.bg,
              color: sc.color,
              fontSize: 9,
              fontWeight: 900,
              padding: "4px 10px",
              borderRadius: 20,
              border: `1px solid ${sc.color}40`,
              flexShrink: 0,
            }}
          >
            {sc.label}
          </span>
        </div>
        <div style={{ height: 1, background: T.divider }} />
      </div>

      {/* Scrollable content */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        <div style={{ background: T.card }}>
          <CFPhotoCarousel r={r} T={T} startAt={startAt} />
        </div>
        <div style={{ height: 1, background: T.divider }} />
        <CFTimeline2 r={r} T={T} />
        <div style={{ height: 40 }} />
      </div>
    </div>
  )
}

function CTReportDetail({
  r,
  T,
  onBack,
}: {
  r: CTReport
  T: any
  onBack: () => void
}) {
  const sc = STATUS_FEED[r.status]
  const responses = CT_TIMELINES[r.id] ?? []
  const [imgIdx, setImgIdx] = useState(0)
  const [showTimeline, setShowTimeline] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [dragStart, setDragStart] = useState<number | null>(null)

  const STAGE_COLORS = [ORANGE, BLUE, GREEN]
  const photoStages = [
    {
      label: "Finding",
      bg: r.imageBg,
      emoji: r.imageEmoji,
      text: r.imageLabel,
    },
    {
      label: "Progress",
      bg: "linear-gradient(160deg,#1e3a6e 0%,#0f1f40 100%)",
      emoji: "👷",
      text: "IN PROGRESS",
    },
    {
      label: "After",
      bg: "linear-gradient(160deg,#064e3b 0%,#022c22 100%)",
      emoji: "✅",
      text: "RESOLVED",
    },
  ]
  const stage = photoStages[imgIdx]

  function onPD(e: React.PointerEvent) {
    setDragStart(e.clientX)
  }
  function onPU(e: React.PointerEvent) {
    if (dragStart === null) return
    const dx = e.clientX - dragStart
    if (dx < -40 && imgIdx < 2) setImgIdx((i) => i + 1)
    else if (dx > 40 && imgIdx > 0) setImgIdx((i) => i - 1)
    setDragStart(null)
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
      <div className="flex-shrink-0" style={{ background: T.card }}>
        <BatikBand height={14} opacity={0.85} />
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
          </button>
          <CTAvatar
            initials={r.client.initials}
            color={r.client.color}
            size={32}
          />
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
              {r.project}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9 }}>
              {r.ctCode} · {r.cabang} · {r.dateDetail}
            </p>
          </div>
          <span
            style={{
              background: sc.bg,
              color: sc.color,
              fontSize: 9,
              fontWeight: 900,
              padding: "4px 10px",
              borderRadius: 20,
              border: `1px solid ${sc.color}40`,
              flexShrink: 0,
            }}
          >
            {sc.label}
          </span>
        </div>
        <div style={{ height: 1, background: T.divider }} />
      </div>

      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        <div style={{ background: T.card }}>
          <div
            className="relative overflow-hidden select-none"
            style={{ height: 220 }}
            onPointerDown={onPD}
            onPointerUp={onPU}
            onPointerLeave={onPU}
          >
            <div
              className="absolute top-0 left-0 right-0 flex z-10"
              style={{
                background: "rgba(0,0,0,0.40)",
                backdropFilter: "blur(3px)",
              }}
            >
              {photoStages.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className="flex-1 py-1.5 text-center"
                  style={{
                    borderBottom:
                      imgIdx === i
                        ? `2.5px solid ${STAGE_COLORS[i]}`
                        : "2.5px solid transparent",
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 900,
                      letterSpacing: "0.04em",
                      color:
                        imgIdx === i
                          ? STAGE_COLORS[i]
                          : "rgba(255,255,255,0.55)",
                    }}
                  >
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: stage.bg,
                transition: "background 0.3s ease",
              }}
            />
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-2"
              style={{ marginTop: 28 }}
            >
              <span
                style={{
                  fontSize: 60,
                  filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
                }}
              >
                {stage.emoji}
              </span>
              <div
                className="px-5 py-1.5 rounded-full"
                style={{ background: "rgba(0,0,0,0.65)" }}
              >
                <span
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                    letterSpacing: "0.15em",
                  }}
                >
                  {stage.text}
                </span>
              </div>
            </div>
            {imgIdx > 0 && (
              <button
                onClick={() => setImgIdx((i) => i - 1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <ChevronLeftRoundedIcon sx={{ fontSize: 18, color: "white" }} />
              </button>
            )}
            {imgIdx < 2 && (
              <button
                onClick={() => setImgIdx((i) => i + 1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <ChevronRightRoundedIcon
                  sx={{ fontSize: 18, color: "white" }}
                />
              </button>
            )}
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
              {photoStages.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: imgIdx === i ? 14 : 5,
                    height: 5,
                    borderRadius: 9999,
                    background:
                      imgIdx === i ? STAGE_COLORS[i] : "rgba(255,255,255,0.4)",
                    transition: "all 0.25s ease",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="px-4 pt-3 pb-2">
            <div className="flex items-center gap-2 mb-2">
              <CTAvatar
                initials={r.client.initials}
                color={r.client.color}
                size={28}
              />
              <div>
                <span
                  style={{
                    color: r.client.color,
                    fontSize: 11,
                    fontWeight: 900,
                  }}
                >
                  {r.client.name}
                </span>
                <span style={{ color: T.textFaint, fontSize: 9 }}>
                  {" "}
                  · Client
                </span>
              </div>
            </div>
            <p style={{ color: T.text, fontSize: 12, lineHeight: 1.6 }}>
              {r.description}
            </p>
          </div>

          {responses.length > 0 && (
            <div className="px-4 pb-2">
              <button
                onClick={() => setShowTimeline((v) => !v)}
                className="flex items-center gap-1.5 active:opacity-60"
                style={{ marginTop: 4 }}
              >
                <ChatBubbleOutlineRoundedIcon
                  sx={{ fontSize: 14, color: RED }}
                />
                <span style={{ color: RED, fontSize: 11, fontWeight: 700 }}>
                  {showTimeline
                    ? "Close"
                    : `View ${responses.length} Team Responses`}
                </span>
              </button>
            </div>
          )}

          {showTimeline && (
            <div className="px-4 pb-3">
              <div
                className="relative pl-4"
                style={{ borderLeft: `2px solid ${T.divider}`, marginLeft: 8 }}
              >
                {responses.map((rep, i) => (
                  <div key={i} className="flex flex-col gap-0.5 mb-3 relative">
                    <div
                      style={{
                        position: "absolute",
                        left: -9,
                        top: 10,
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: rep.color,
                        border: `2px solid ${T.bg}`,
                      }}
                    />
                    <div
                      className="rounded-2xl px-3 py-2"
                      style={{ background: T.inputBg }}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <div>
                          <span
                            style={{
                              color: rep.color,
                              fontSize: 10,
                              fontWeight: 900,
                            }}
                          >
                            {rep.name}
                          </span>
                          <span style={{ color: T.textFaint, fontSize: 9 }}>
                            {" "}
                            · {rep.role}
                          </span>
                        </div>
                        <span
                          style={{
                            background: `${rep.color}18`,
                            color: rep.color,
                            fontSize: 8,
                            fontWeight: 900,
                            padding: "2px 7px",
                            borderRadius: 9,
                            whiteSpace: "nowrap",
                          }}
                        >
                          +{rep.deltaMin} min
                        </span>
                      </div>
                      <p
                        style={{ color: T.text, fontSize: 11, lineHeight: 1.5 }}
                      >
                        {rep.msg}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2.5 px-4 pb-3">
            <CTAvatar initials="AN" color={RED} size={28} />
            <div
              className="flex-1 flex items-center rounded-2xl px-3 py-2"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write follow-up..."
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: T.text,
                  fontSize: 12,
                }}
              />
            </div>
          </div>
        </div>
        <div style={{ height: 40 }} />
      </div>
    </div>
  )
}

// Avatar circle with initials
function CTAvatar({
  initials,
  color,
  size = 36,
}: {
  initials: string
  color: string
  size?: number
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        border: "2px solid rgba(255,255,255,0.3)",
      }}
    >
      <span
        style={{
          color: "white",
          fontWeight: 900,
          fontSize: size * 0.33,
          fontFamily: FPOP,
        }}
      >
        {initials}
      </span>
    </div>
  )
}

// Avatar circle with initials
function CFAvatar({
  initials,
  color,
  size = 36,
}: {
  initials: string
  color: string
  size?: number
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        border: "2px solid rgba(255,255,255,0.3)",
      }}
    >
      <span
        style={{
          color: "white",
          fontWeight: 900,
          fontSize: size * 0.33,
          fontFamily: FPOP,
        }}
      >
        {initials}
      </span>
    </div>
  )
}

// Individual report card (feed-style)
function CFReportCard({
  r,
  T,
  onExpand,
}: {
  r: CFReport
  T: any
  onExpand: () => void
}) {
  const [replyText, setReplyText] = useState("")
  const [showReplies, setShowReplies] = useState(false)
  const sc = STATUS_FEED[r.status]

  return (
    <div style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}>
      {/* Card header */}
      <div className="flex items-center gap-2.5 px-4 pt-3 pb-2">
        <CFAvatar
          initials={r.reporter.initials}
          color={r.reporter.color}
          size={38}
        />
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
              {r.project}
            </p>
            {r.isNew && (
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: RED }}
              />
            )}
          </div>
          <div className="flex items-center gap-1">
            <PlaceRoundedIcon sx={{ fontSize: 10, color: T.textFaint }} />
            <span style={{ color: T.textFaint, fontSize: 10 }}>
              {r.cfCode} · {r.timeAgo}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            style={{
              background: sc.bg,
              color: sc.color,
              fontSize: 9,
              fontWeight: 900,
              padding: "3px 8px",
              borderRadius: 20,
              border: `1px solid ${sc.color}40`,
            }}
          >
            {sc.label}
          </span>
          <button style={{ color: T.textFaint }}>
            <MoreHorizRoundedIcon sx={{ fontSize: 18 }} />
          </button>
        </div>
      </div>

      {/* Description preview — tap header area to expand */}
      <button
        onClick={onExpand}
        className="w-full text-left px-4 pb-2 active:opacity-70"
      >
        <span
          style={{
            color: T.textFaint,
            fontSize: 11,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          {r.imageLabel}
        </span>
      </button>

      {/* Stats row — NO heart, NO send arrow */}
      <div className="flex items-center gap-3 px-4 pt-2 pb-1">
        <button
          onClick={() => setShowReplies((v) => !v)}
          className="flex items-center gap-1.5 active:opacity-60"
        >
          <ChatBubbleOutlineRoundedIcon
            sx={{ fontSize: 17, color: T.textSub }}
          />
          <span style={{ color: T.textSub, fontSize: 13, fontWeight: 700 }}>
            {r.comments}
          </span>
        </button>
        {r.replies > 0 && (
          <span style={{ color: T.textFaint, fontSize: 12 }}>
            {r.replies} replies
          </span>
        )}
      </div>

      {/* Description */}
      <div className="px-4 pb-2">
        <p style={{ color: T.text, fontSize: 13, lineHeight: 1.5 }}>
          <span style={{ fontWeight: 800 }}>{r.reporter.name}</span>{" "}
          {r.description}
        </p>
        {r.comments > 1 && !showReplies && (
          <button
            onClick={() => setShowReplies(true)}
            style={{ color: T.textFaint, fontSize: 12, marginTop: 2 }}
          >
            View {r.comments} Replies
          </button>
        )}
      </div>

      {/* Replies thread */}
      {showReplies && (
        <div className="px-4 pb-2 flex flex-col gap-1.5">
          {[
            {
              initials: "TR",
              color: PURPLE,
              name: "Tim Respon",
              msg: "We are following up, please wait.",
            },
            {
              initials: "FM",
              color: ORANGE,
              name: "FM Cabang",
              msg: "Communicated to the field SPV.",
            },
          ]
            .slice(0, r.comments > 1 ? 2 : 1)
            .map((rep, i) => (
              <div key={i} className="flex items-start gap-2">
                <CFAvatar initials={rep.initials} color={rep.color} size={26} />
                <div
                  className="flex-1 rounded-2xl px-2.5 py-1.5"
                  style={{ background: T.inputBg }}
                >
                  <p style={{ color: ORANGE, fontSize: 10, fontWeight: 800 }}>
                    {rep.name}
                  </p>
                  <p style={{ color: T.text, fontSize: 12 }}>{rep.msg}</p>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Reply input — no send button */}
      <div className="flex items-center gap-2.5 px-4 pb-3">
        <CFAvatar initials="AN" color={TEAL} size={30} />
        <div
          className="flex-1 flex items-center rounded-2xl px-3 py-2"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write follow-up..."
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
        </div>
      </div>
    </div>
  )
}

// ── Talk screen data ─────────────────────────────────────────────────────────
interface TalkCabangRow {
  name: string
  clients: number
  cf: {
    temuan: number
    selesai: number
    proses: number
    menunggu: number
    responMenit: number
  }
  ct: {
    temuan: number
    selesai: number
    proses: number
    menunggu: number
    responMenit: number
  }
}
interface TalkProyekRow {
  name: string
  cabang: string
  cf: {
    temuan: number
    selesai: number
    proses: number
    menunggu: number
    responMenit: number
  }
  ct: {
    temuan: number
    selesai: number
    proses: number
    menunggu: number
    responMenit: number
  }
}

const TALK_CABANG: TalkCabangRow[] = [
  {
    name: "Jakarta",
    clients: 185,
    cf: { temuan: 38, selesai: 16, proses: 9, menunggu: 13, responMenit: 38 },
    ct: { temuan: 24, selesai: 9, proses: 6, menunggu: 9, responMenit: 65 },
  },
  {
    name: "Jawa Barat",
    clients: 92,
    cf: { temuan: 22, selesai: 9, proses: 5, menunggu: 8, responMenit: 52 },
    ct: { temuan: 14, selesai: 5, proses: 4, menunggu: 5, responMenit: 81 },
  },
  {
    name: "Jawa Tengah",
    clients: 67,
    cf: { temuan: 18, selesai: 7, proses: 4, menunggu: 7, responMenit: 45 },
    ct: { temuan: 11, selesai: 4, proses: 3, menunggu: 4, responMenit: 74 },
  },
  {
    name: "Jawa Timur",
    clients: 74,
    cf: { temuan: 21, selesai: 8, proses: 6, menunggu: 7, responMenit: 61 },
    ct: { temuan: 13, selesai: 5, proses: 4, menunggu: 4, responMenit: 88 },
  },
  {
    name: "Sumatera",
    clients: 43,
    cf: { temuan: 14, selesai: 5, proses: 4, menunggu: 5, responMenit: 55 },
    ct: { temuan: 8, selesai: 3, proses: 2, menunggu: 3, responMenit: 75 },
  },
  {
    name: "Bali",
    clients: 28,
    cf: { temuan: 9, selesai: 4, proses: 3, menunggu: 2, responMenit: 42 },
    ct: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 63 },
  },
  {
    name: "RRA",
    clients: 11,
    cf: { temuan: 9, selesai: 4, proses: 3, menunggu: 2, responMenit: 31 },
    ct: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 55 },
  },
]

const TALK_PROYEK: TalkProyekRow[] = [
  {
    name: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    cf: { temuan: 8, selesai: 3, proses: 2, menunggu: 3, responMenit: 42 },
    ct: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 72 },
  },
  {
    name: "Sequis Tower",
    cabang: "Jakarta",
    cf: { temuan: 7, selesai: 3, proses: 2, menunggu: 2, responMenit: 35 },
    ct: { temuan: 4, selesai: 1, proses: 1, menunggu: 2, responMenit: 65 },
  },
  {
    name: "Mall of Indonesia",
    cabang: "Jakarta",
    cf: { temuan: 6, selesai: 2, proses: 2, menunggu: 2, responMenit: 38 },
    ct: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 71 },
  },
  {
    name: "Gedung Menara BRI",
    cabang: "Jakarta",
    cf: { temuan: 5, selesai: 2, proses: 1, menunggu: 2, responMenit: 41 },
    ct: { temuan: 4, selesai: 1, proses: 1, menunggu: 2, responMenit: 80 },
  },
  {
    name: "RS Siloam Semanggi",
    cabang: "Jakarta",
    cf: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 31 },
    ct: { temuan: 3, selesai: 1, proses: 0, menunggu: 2, responMenit: 55 },
  },
  {
    name: "Senayan City",
    cabang: "Jakarta",
    cf: { temuan: 4, selesai: 2, proses: 0, menunggu: 2, responMenit: 44 },
    ct: { temuan: 2, selesai: 1, proses: 0, menunggu: 1, responMenit: 70 },
  },
  {
    name: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    cf: { temuan: 7, selesai: 3, proses: 2, menunggu: 2, responMenit: 48 },
    ct: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 85 },
  },
  {
    name: "Piazza Grande Summarecon",
    cabang: "Jawa Barat",
    cf: { temuan: 6, selesai: 3, proses: 1, menunggu: 2, responMenit: 55 },
    ct: { temuan: 4, selesai: 1, proses: 1, menunggu: 2, responMenit: 79 },
  },
  {
    name: "Astra International HQ",
    cabang: "Jawa Barat",
    cf: { temuan: 5, selesai: 2, proses: 1, menunggu: 2, responMenit: 50 },
    ct: { temuan: 3, selesai: 1, proses: 1, menunggu: 1, responMenit: 76 },
  },
  {
    name: "Ciputra Mall Semarang",
    cabang: "Jawa Tengah",
    cf: { temuan: 8, selesai: 3, proses: 2, menunggu: 3, responMenit: 43 },
    ct: { temuan: 5, selesai: 2, proses: 1, menunggu: 2, responMenit: 72 },
  },
  {
    name: "Paragon City Mall",
    cabang: "Jawa Tengah",
    cf: { temuan: 6, selesai: 2, proses: 1, menunggu: 3, responMenit: 47 },
    ct: { temuan: 4, selesai: 1, proses: 1, menunggu: 2, responMenit: 78 },
  },
  {
    name: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    cf: { temuan: 9, selesai: 3, proses: 3, menunggu: 3, responMenit: 58 },
    ct: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 90 },
  },
  {
    name: "Pakuwon Mall",
    cabang: "Jawa Timur",
    cf: { temuan: 7, selesai: 3, proses: 2, menunggu: 2, responMenit: 63 },
    ct: { temuan: 5, selesai: 2, proses: 1, menunggu: 2, responMenit: 86 },
  },
  {
    name: "Grand City Palembang",
    cabang: "Sumatera",
    cf: { temuan: 7, selesai: 2, proses: 2, menunggu: 3, responMenit: 53 },
    ct: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 74 },
  },
  {
    name: "Sun Plaza Medan",
    cabang: "Sumatera",
    cf: { temuan: 5, selesai: 2, proses: 1, menunggu: 2, responMenit: 58 },
    ct: { temuan: 3, selesai: 1, proses: 1, menunggu: 1, responMenit: 77 },
  },
  {
    name: "Hotel Apurva Kempinski",
    cabang: "Bali",
    cf: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 40 },
    ct: { temuan: 3, selesai: 1, proses: 1, menunggu: 1, responMenit: 62 },
  },
  {
    name: "Four Seasons Resort Bali",
    cabang: "Bali",
    cf: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 44 },
    ct: { temuan: 2, selesai: 1, proses: 1, menunggu: 0, responMenit: 65 },
  },
  {
    name: "Carefast HO",
    cabang: "RRA",
    cf: { temuan: 5, selesai: 2, proses: 2, menunggu: 1, responMenit: 29 },
    ct: { temuan: 2, selesai: 1, proses: 1, menunggu: 0, responMenit: 52 },
  },
  {
    name: "Jakarta Integrated Terminal",
    cabang: "RRA",
    cf: { temuan: 4, selesai: 2, proses: 1, menunggu: 1, responMenit: 33 },
    ct: { temuan: 2, selesai: 1, proses: 0, menunggu: 1, responMenit: 58 },
  },
]

function talkNasional(type: "cf" | "ct") {
  return TALK_CABANG.reduce(
    (acc, c) => {
      const d = c[type]
      acc.temuan += d.temuan
      acc.done += d.selesai
      acc.in_progress += d.proses
      acc.pending += d.menunggu
      acc.totalResp += d.temuan * d.responMenit
      return acc
    },
    { temuan: 0, done: 0, in_progress: 0, pending: 0, totalResp: 0 },
  )
}

type TalkDrillView = "none" | "feed" | "respon" | "customers"
type FeedStatusFilter = "all" | "pending" | "in_progress" | "done" | "finish"

interface CTResponse {
  role: string
  name: string
  color: string
  msg: string
  deltaMin: number
}
const CT_TIMELINES: Record<string, CTResponse[]> = {
  "CT-JKT-001": [
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "We are following up, please wait.",
      deltaMin: 3,
    },
    {
      role: "FM Jakarta",
      name: "FM Cabang",
      color: ORANGE,
      msg: "Communicated to the duty officer and field SPV.",
      deltaMin: 12,
    },
  ],
  "CT-JKT-003": [
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "We have coordinated with the lobby cleaning team.",
      deltaMin: 5,
    },
    {
      role: "SPV Lapangan",
      name: "SPV Lapangan",
      color: PURPLE,
      msg: "Team has been dispatched to floor 12, handling is underway.",
      deltaMin: 18,
    },
    {
      role: "FM Cabang",
      name: "FM Cabang",
      color: ORANGE,
      msg: "Cleaning process complete. Please confirm client satisfaction.",
      deltaMin: 42,
    },
  ],
  "CT-JBR-002": [
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "We will immediately handle the pool area toilet condition.",
      deltaMin: 7,
    },
    {
      role: "SPV Lapangan",
      name: "SPV Lapangan",
      color: PURPLE,
      msg: "Team is on site, thorough cleaning is underway.",
      deltaMin: 25,
    },
  ],
  "CT-JBR-007": [
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "Thank you for the report. We will handle it today.",
      deltaMin: 4,
    },
    {
      role: "SPV Lapangan",
      name: "SPV Lapangan",
      color: PURPLE,
      msg: "The gondola team has completed the facade glass cleaning.",
      deltaMin: 45,
    },
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "Thank you for the confirmation. Report closed as Finished.",
      deltaMin: 62,
    },
  ],
  "CT-JTM-004": [
    {
      role: "Tim Project",
      name: "Project Team",
      color: BLUE,
      msg: "Report received. We will follow up immediately.",
      deltaMin: 6,
    },
  ],
}

interface CTCustomer {
  project: string
  cabang: string
  clientName: string
  email: string
}
const CT_CUSTOMERS: CTCustomer[] = [
  {
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    clientName: "Ciputra World",
    email: "pm.ciputraworld@ciputra.co.id",
  },
  {
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta",
    clientName: "Budi Santoso",
    email: "budi.s@ciputra.co.id",
  },
  {
    project: "Mall of Indonesia",
    cabang: "Jakarta",
    clientName: "Mall of Indonesia Mgmt",
    email: "management@moi.co.id",
  },
  {
    project: "Mall of Indonesia",
    cabang: "Jakarta",
    clientName: "Rina Hartati",
    email: "rina.h@moi.co.id",
  },
  {
    project: "Gedung Menara BRI",
    cabang: "Jakarta",
    clientName: "BRI Property",
    email: "ops@briproperty.co.id",
  },
  {
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    clientName: "Lippo Cikarang Mgmt",
    email: "fm.cikarang@lippo.co.id",
  },
  {
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat",
    clientName: "Hendra Kusuma",
    email: "hendra.k@lippo.co.id",
  },
  {
    project: "Piazza Grande Summarecon",
    cabang: "Jawa Barat",
    clientName: "Summarecon Mgmt",
    email: "ops@summarecon.co.id",
  },
  {
    project: "Ciputra Mall Semarang",
    cabang: "Jawa Tengah",
    clientName: "Ciputra Semarang",
    email: "fm.semarang@ciputra.co.id",
  },
  {
    project: "Paragon City Mall",
    cabang: "Jawa Tengah",
    clientName: "Paragon Mgmt",
    email: "ops@paragoncity.co.id",
  },
  {
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    clientName: "Trans Retail Indonesia",
    email: "fm.rungkut@trans.co.id",
  },
  {
    project: "Transmart Rungkut Surabaya",
    cabang: "Jawa Timur",
    clientName: "Dewi Anggraeni",
    email: "dewi.a@trans.co.id",
  },
  {
    project: "Pakuwon Mall",
    cabang: "Jawa Timur",
    clientName: "Pakuwon Jati",
    email: "fm.pakuwon@pakuwon.com",
  },
  {
    project: "Pakuwon Mall",
    cabang: "Jawa Timur",
    clientName: "Andri Wibowo",
    email: "andri.w@pakuwon.com",
  },
  {
    project: "Hotel Apurva Kempinski",
    cabang: "Bali",
    clientName: "Kempinski Hotels",
    email: "fm.bali@kempinski.com",
  },
  {
    project: "Four Seasons Resort Bali",
    cabang: "Bali",
    clientName: "Four Seasons Bali",
    email: "ops@fourseasonsbali.com",
  },
  {
    project: "Sun Plaza Medan",
    cabang: "Sumatera",
    clientName: "Sun Plaza Mgmt",
    email: "fm.medan@sunplaza.co.id",
  },
  {
    project: "Grand City Palembang",
    cabang: "Sumatera",
    clientName: "Grand City Mgmt",
    email: "ops@grandcityplm.co.id",
  },
  {
    project: "Carefast HO",
    cabang: "RRA",
    clientName: "Carefast Management",
    email: "fm.rra@carefast.co.id",
  },
  {
    project: "Jakarta Integrated Terminal",
    cabang: "RRA",
    clientName: "JIT Mgmt",
    email: "ops@jit.carefast.co.id",
  },
]

function CTCustomerRegistryScreen({
  T,
  onBack,
}: {
  T: any
  onBack: () => void
}) {
  const [search, setSearch] = useState("")
  const q = search.toLowerCase()

  const filtered = CT_CUSTOMERS.filter(
    (c) =>
      !q ||
      c.project.toLowerCase().includes(q) ||
      c.clientName.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q),
  )

  const totalNasional = CT_CUSTOMERS.length

  const byCabang = CT_CUSTOMERS.reduce<Record<string, CTCustomer[]>>(
    (acc, c) => {
      acc[c.cabang] = acc[c.cabang] || []
      acc[c.cabang].push(c)
      return acc
    },
    {},
  )

  const byProject = CT_CUSTOMERS.reduce<Record<string, CTCustomer[]>>(
    (acc, c) => {
      acc[c.project] = acc[c.project] || []
      acc[c.project].push(c)
      return acc
    },
    {},
  )

  const cabangColors: Record<string, string> = {
    Jakarta: BLUE,
    "Jawa Barat": GREEN,
    "Jawa Tengah": TEAL,
    "Jawa Timur": ORANGE,
    Bali: PURPLE,
    Sumatera: "#F59E0B",
    RRA: RED,
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 pt-5 pb-3"
        style={{
          background: "linear-gradient(135deg,#EF4444 0%,#DC2626 100%)",
        }}
      >
        <button onClick={onBack} style={{ color: "rgba(255,255,255,0.85)" }}>
          <ChevronRightRoundedIcon
            sx={{ fontSize: 22, transform: "rotate(180deg)" }}
          />
        </button>
        <div className="flex-1">
          <p
            style={{
              color: "white",
              fontWeight: 900,
              fontSize: 15,
              fontFamily: FPOP,
            }}
          >
            Total Customer
          </p>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>
            Customers registered in CTalk
          </p>
        </div>
        <div
          className="rounded-full px-3 py-1"
          style={{ background: "rgba(0,0,0,0.25)" }}
        >
          <span
            style={{
              color: "white",
              fontWeight: 900,
              fontSize: 13,
              fontFamily: FPOP,
            }}
          >
            {totalNasional}
          </span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 9 }}>
            {" "}
            national
          </span>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-4 py-2.5" style={{ background: T.bg }}>
        <div
          className="flex items-center gap-2 rounded-2xl px-3 py-2"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project name, client, or email..."
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: T.text,
              fontSize: 12,
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{ color: T.textFaint }}
            >
              <CloseRoundedIcon sx={{ fontSize: 14 }} />
            </button>
          )}
        </div>
      </div>

      {/* Stats by scope */}
      {!search && (
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
          <div
            className="flex-shrink-0 rounded-xl px-3 py-1.5 flex items-center gap-2"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <span style={{ color: T.textFaint, fontSize: 9, fontWeight: 700 }}>
              NATIONAL
            </span>
            <span
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              {totalNasional}
            </span>
          </div>
          {Object.entries(byCabang).map(([cab, clients]) => (
            <div
              key={cab}
              className="flex-shrink-0 rounded-xl px-3 py-1.5 flex items-center gap-2"
              style={{
                background: T.card,
                border: `1px solid ${cabangColors[cab] || TEAL}25`,
              }}
            >
              <span
                style={{
                  color: cabangColors[cab] || TEAL,
                  fontSize: 9,
                  fontWeight: 700,
                }}
              >
                {cab.toUpperCase()}
              </span>
              <span
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 14,
                  fontFamily: FPOP,
                }}
              >
                {clients.length}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Customer list */}
      <div className="flex-1 overflow-y-auto">
        {search ? (
          <div>
            <div
              className="px-4 py-1.5"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <span
                style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}
              >
                {filtered.length} search results
              </span>
            </div>
            {filtered.map((c, i) => (
              <CTCustomerRow key={i} c={c} T={T} cabangColors={cabangColors} />
            ))}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-12">
                <span style={{ fontSize: 36 }}>🔍</span>
                <p style={{ color: T.textFaint, fontSize: 13, marginTop: 8 }}>
                  No results for "{search}"
                </p>
              </div>
            )}
          </div>
        ) : (
          Object.entries(byCabang).map(([cab, clients]) => {
            const projGroups = clients.reduce<Record<string, CTCustomer[]>>(
              (acc, c) => {
                acc[c.project] = acc[c.project] || []
                acc[c.project].push(c)
                return acc
              },
              {},
            )
            return (
              <div key={cab}>
                {/* Cabang header */}
                <div
                  className="flex items-center gap-2 px-4 py-2"
                  style={{
                    background: `${cabangColors[cab] || TEAL}12`,
                    borderBottom: `1px solid ${T.divider}`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: cabangColors[cab] || TEAL }}
                  />
                  <span
                    style={{
                      color: cabangColors[cab] || TEAL,
                      fontWeight: 800,
                      fontSize: 11,
                    }}
                  >
                    {cab}
                  </span>
                  <span style={{ color: T.textFaint, fontSize: 10 }}>
                    · {clients.length} clients
                  </span>
                </div>
                {Object.entries(projGroups).map(([proj, pclients]) => (
                  <div key={proj}>
                    {/* Project sub-header */}
                    <div
                      className="px-4 py-1.5"
                      style={{
                        background: T.inputBg,
                        borderBottom: `1px solid ${T.divider}`,
                      }}
                    >
                      <span
                        style={{
                          color: T.textSub,
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        {proj}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {" "}
                        · {pclients.length} clients
                      </span>
                    </div>
                    {pclients.map((c, i) => (
                      <CTCustomerRow
                        key={i}
                        c={c}
                        T={T}
                        cabangColors={cabangColors}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

function CTCustomerRow({
  c,
  T,
  cabangColors,
}: {
  c: CTCustomer
  T: any
  cabangColors: Record<string, string>
}) {
  const initials = c.clientName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
  const color = cabangColors[c.cabang] || TEAL
  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5"
      style={{ borderBottom: `1px solid ${T.divider}` }}
    >
      <div
        className="rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          width: 34,
          height: 34,
          background: `${color}20`,
          border: `1px solid ${color}40`,
        }}
      >
        <span
          style={{ color, fontWeight: 900, fontSize: 11, fontFamily: FPOP }}
        >
          {initials}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p style={{ color: T.text, fontWeight: 700, fontSize: 12 }}>
          {c.clientName}
        </p>
        <p style={{ color: T.textFaint, fontSize: 10 }}>{c.email}</p>
      </div>
    </div>
  )
}

function CTReportCard({
  r,
  T,
  onExpand,
}: {
  r: CTReport
  T: any
  onExpand?: () => void
}) {
  const [imgIdx, setImgIdx] = useState(0)
  const [replyText, setReplyText] = useState("")
  const [showTimeline, setShowTimeline] = useState(false)
  const [dragStart, setDragStart] = useState<number | null>(null)
  const sc = STATUS_FEED[r.status]
  const responses = CT_TIMELINES[r.id] ?? []

  const STAGE_COLORS = [ORANGE, BLUE, GREEN]
  const photoStages = [
    {
      label: "Finding",
      bg: r.imageBg,
      emoji: r.imageEmoji,
      text: r.imageLabel,
    },
    {
      label: "Progress",
      bg: "linear-gradient(160deg,#1e3a6e 0%,#0f1f40 100%)",
      emoji: "👷",
      text: "IN PROGRESS",
    },
    {
      label: "After",
      bg: "linear-gradient(160deg,#064e3b 0%,#022c22 100%)",
      emoji: "✅",
      text: "RESOLVED",
    },
  ]
  const stage = photoStages[imgIdx]

  function onPointerDown(e: React.PointerEvent) {
    setDragStart(e.clientX)
  }
  function onPointerUp(e: React.PointerEvent) {
    if (dragStart === null) return
    const dx = e.clientX - dragStart
    if (dx < -40 && imgIdx < 2) setImgIdx((i) => i + 1)
    else if (dx > 40 && imgIdx > 0) setImgIdx((i) => i - 1)
    setDragStart(null)
  }

  return (
    <div style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}>
      {/* Card header — project + client + date inline */}
      <div className="flex items-start justify-between gap-2 px-4 pt-3 pb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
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
              {r.project}
            </p>
            {r.isNew && (
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: RED }}
              />
            )}
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            <span style={{ color: RED, fontSize: 10, fontWeight: 700 }}>
              {r.client.name}
            </span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>·</span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>{r.ctCode}</span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>·</span>
            <span style={{ color: T.textFaint, fontSize: 9 }}>
              {r.dateDetail}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span
            style={{
              background: sc.bg,
              color: sc.color,
              fontSize: 9,
              fontWeight: 900,
              padding: "3px 10px",
              borderRadius: 20,
              border: `1px solid ${sc.color}40`,
            }}
          >
            {sc.label}
          </span>
          <button style={{ color: T.textFaint }}>
            <MoreHorizRoundedIcon sx={{ fontSize: 18 }} />
          </button>
        </div>
      </div>

      {/* Photo carousel */}
      <div
        className="relative overflow-hidden select-none"
        style={{ height: 195 }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {/* Stage tab strip */}
        <div
          className="absolute top-0 left-0 right-0 flex z-10"
          style={{
            background: "rgba(0,0,0,0.40)",
            backdropFilter: "blur(3px)",
          }}
        >
          {photoStages.map((s, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              className="flex-1 py-1.5 text-center"
              style={{
                borderBottom:
                  imgIdx === i
                    ? `2.5px solid ${STAGE_COLORS[i]}`
                    : "2.5px solid transparent",
              }}
            >
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  color:
                    imgIdx === i ? STAGE_COLORS[i] : "rgba(255,255,255,0.55)",
                }}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: stage.bg,
            transition: "background 0.3s ease",
          }}
        />
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{ marginTop: 28 }}
        >
          <span
            style={{
              fontSize: 52,
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
            }}
          >
            {stage.emoji}
          </span>
          <div
            className="px-5 py-1.5 rounded-full"
            style={{ background: "rgba(0,0,0,0.65)" }}
          >
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 13,
                fontFamily: FPOP,
                letterSpacing: "0.15em",
              }}
            >
              {stage.text}
            </span>
          </div>
        </div>
        {imgIdx > 0 && (
          <button
            onClick={() => setImgIdx((i) => i - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
            }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 18, color: "white" }} />
          </button>
        )}
        {imgIdx < 2 && (
          <button
            onClick={() => setImgIdx((i) => i + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
            }}
          >
            <ChevronRightRoundedIcon sx={{ fontSize: 18, color: "white" }} />
          </button>
        )}
        {/* Dot indicators */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
          {photoStages.map((_, i) => (
            <div
              key={i}
              style={{
                width: imgIdx === i ? 14 : 5,
                height: 5,
                borderRadius: 9999,
                background:
                  imgIdx === i ? STAGE_COLORS[i] : "rgba(255,255,255,0.4)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>

      <button
        onClick={onExpand}
        className="w-full text-left px-4 pt-2 pb-1 active:opacity-70"
        disabled={!onExpand}
      >
        <p style={{ color: T.text, fontSize: 12, lineHeight: 1.6 }}>
          {r.description}
        </p>
      </button>

      {/* Timeline toggle */}
      {responses.length > 0 && (
        <div className="px-4 pb-2">
          <button
            onClick={() => setShowTimeline((v) => !v)}
            className="flex items-center gap-1.5 active:opacity-60"
            style={{ marginTop: 4 }}
          >
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 14, color: RED }} />
            <span style={{ color: RED, fontSize: 11, fontWeight: 700 }}>
              {showTimeline
                ? "Close"
                : `View ${responses.length} Team Responses`}
            </span>
          </button>
        </div>
      )}

      {/* Timeline responses with delta timing */}
      {showTimeline && (
        <div className="px-4 pb-3">
          <div
            className="relative pl-4"
            style={{ borderLeft: `2px solid ${T.divider}`, marginLeft: 8 }}
          >
            {responses.map((rep, i) => (
              <div key={i} className="flex flex-col gap-0.5 mb-3 relative">
                <div
                  style={{
                    position: "absolute",
                    left: -9,
                    top: 10,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: rep.color,
                    border: `2px solid ${T.bg}`,
                  }}
                />
                <div
                  className="rounded-2xl px-3 py-2"
                  style={{ background: T.inputBg }}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <div>
                      <span
                        style={{
                          color: rep.color,
                          fontSize: 10,
                          fontWeight: 900,
                        }}
                      >
                        {rep.name}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {" "}
                        · {rep.role}
                      </span>
                    </div>
                    <span
                      style={{
                        background: `${rep.color}18`,
                        color: rep.color,
                        fontSize: 8,
                        fontWeight: 900,
                        padding: "2px 7px",
                        borderRadius: 9,
                        whiteSpace: "nowrap",
                      }}
                    >
                      +{rep.deltaMin} min
                    </span>
                  </div>
                  <p style={{ color: T.text, fontSize: 11, lineHeight: 1.5 }}>
                    {rep.msg}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reply input */}
      <div className="flex items-center gap-2.5 px-4 pb-3">
        <CFAvatar initials="AN" color={RED} size={28} />
        <div
          className="flex-1 flex items-center rounded-2xl px-3 py-2"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write follow-up..."
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: T.text,
              fontSize: 12,
            }}
          />
        </div>
      </div>
    </div>
  )
}

export function CFtalkScreen({
  onClose,
  initialType,
  initialDrillView,
  initialFilter,
  initialReportId,
}: {
  onClose: () => void
  initialType?: "cf" | "ct"
  initialDrillView?: TalkDrillView
  initialFilter?: FeedStatusFilter
  initialReportId?: string
}) {
  const { T } = useTheme()
  const [talkType, setTalkType] = useState<"cf" | "ct">(initialType ?? "cf")
  const [showRequest, setShowRequest] = useState(false)
  const [drillView, setDrillView] = useState<TalkDrillView>(() =>
    initialReportId ? "feed" : (initialDrillView ?? "none"),
  )
  const [feedFilter, setFeedFilter] = useState<FeedStatusFilter>(
    initialFilter ?? "all",
  )
  const [selReport, setSelReport] = useState<CFReport | CTReport | null>(() => {
    if (!initialReportId) return null
    const pool = initialType === "ct" ? CT_REPORTS : CF_REPORTS
    return pool.find((r) => r.id === initialReportId) ?? null
  })
  const [searchQuery, setSearchQuery] = useState("")
  const [ctSelCabang, setCtSelCabang] = useState<string | null>(null)

  const isCf = talkType === "cf"
  const accent = isCf ? GREEN : RED
  const grad = isCf
    ? "linear-gradient(135deg,#059669 0%,#047857 100%)"
    : "linear-gradient(135deg,#EF4444 0%,#DC2626 100%)"

  const screenReports = isCf ? CF_REPORTS : CT_REPORTS
  const portNat = talkNasional(talkType)
  const nat = {
    temuan: screenReports.length,
    done: screenReports.filter(
      (r) => r.status === "done" || r.status === "finish",
    ).length,
    in_progress: screenReports.filter((r) => r.status === "in_progress").length,
    pending: screenReports.filter((r) => r.status === "pending").length,
  }
  const avgRespon =
    portNat.temuan > 0 ? Math.round(portNat.totalResp / portNat.temuan) : 0
  const selesaiPct =
    nat.temuan > 0 ? Math.round((nat.done / nat.temuan) * 100) : 0

  // ── Feed drill-down ──────────────────────────────────────────────────────────
  if (drillView === "feed") {
    if (selReport) {
      if ("ctCode" in selReport) {
        return (
          <CTReportDetail
            r={selReport as CTReport}
            T={T}
            onBack={() => setSelReport(null)}
          />
        )
      }
      return (
        <CFReportDetail
          r={selReport as CFReport}
          T={T}
          onBack={() => setSelReport(null)}
        />
      )
    }
    const q = searchQuery.toLowerCase()
    const filteredCF = CF_REPORTS.filter((r) => {
      const matchStatus = feedFilter === "all" || r.status === feedFilter
      const matchQ =
        !q ||
        r.project.toLowerCase().includes(q) ||
        r.reporter.name.toLowerCase().includes(q)
      return matchStatus && matchQ
    })
    const filteredCT = CT_REPORTS.filter((r) => {
      const matchStatus = feedFilter === "all" || r.status === feedFilter
      const matchQ =
        !q ||
        r.project.toLowerCase().includes(q) ||
        r.client.name.toLowerCase().includes(q)
      return matchStatus && matchQ
    })
    const newCount = isCf
      ? CF_REPORTS.filter((r) => r.isNew).length
      : CT_REPORTS.filter((r) => r.isNew).length

    // Status tab config — CTalk includes "Finish"
    const cfTabs: [FeedStatusFilter, string][] = [
      ["all", "All"],
      ["pending", "Pending"],
      ["in_progress", "In Progress"],
      ["done", "Done"],
    ]
    const ctTabs: [FeedStatusFilter, string][] = [
      ["all", "All"],
      ["pending", "Pending"],
      ["in_progress", "In Progress"],
      ["done", "Done"],
      ["finish", "Finish"],
    ]
    const tabs = isCf ? cfTabs : ctTabs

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
              onClick={() => {
                setDrillView("none")
                setSearchQuery("")
                setFeedFilter("all")
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
            </button>
            <div className="flex items-center gap-2 flex-1">
              {isCf ? (
                <ForumRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
              ) : (
                <ChatBubbleOutlineRoundedIcon
                  sx={{ fontSize: 16, color: RED }}
                />
              )}
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 15,
                    fontFamily: FPOP,
                  }}
                >
                  {isCf ? "CFtalk" : "CTalk"}
                  {newCount > 0 && (
                    <span
                      style={{
                        marginLeft: 6,
                        background: `${RED}18`,
                        color: RED,
                        fontSize: 9,
                        fontWeight: 900,
                        padding: "2px 7px",
                        borderRadius: 9,
                      }}
                    >
                      {newCount} New
                    </span>
                  )}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9 }}>
                  {isCf
                    ? "Cleanliness reports from manager"
                    : "Cleanliness reports from client"}
                </p>
              </div>
            </div>
          </div>
          {/* Search bar */}
          <div className="px-4 pb-2">
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <span style={{ color: T.textFaint, fontSize: 13 }}>🔍</span>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isCf
                    ? "Search by Project or Reporter Name..."
                    : "Search by Project or Client Name..."
                }
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: T.text,
                  fontSize: 11,
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{ color: T.textFaint, fontSize: 12, fontWeight: 900 }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
          {/* Status filter tabs */}
          <div
            className="flex gap-3 px-4 pb-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {tabs.map(([key, label]) => {
              const count = isCf
                ? key === "all"
                  ? CF_REPORTS.length
                  : CF_REPORTS.filter((r) => r.status === key).length
                : key === "all"
                  ? CT_REPORTS.length
                  : CT_REPORTS.filter((r) => r.status === key).length
              const tabAccent = key === "finish" ? "#10B981" : accent
              return (
                <button
                  key={key}
                  onClick={() => setFeedFilter(key)}
                  className="flex items-center gap-1 pb-2 flex-shrink-0"
                  style={{
                    borderBottom:
                      feedFilter === key
                        ? `2px solid ${tabAccent}`
                        : "2px solid transparent",
                  }}
                >
                  <span
                    style={{
                      color: feedFilter === key ? tabAccent : T.textFaint,
                      fontWeight: feedFilter === key ? 800 : 600,
                      fontSize: 11,
                    }}
                  >
                    {label}
                  </span>
                  <span
                    style={{
                      background:
                        feedFilter === key ? `${tabAccent}18` : T.inputBg,
                      color: feedFilter === key ? tabAccent : T.textFaint,
                      fontSize: 8,
                      fontWeight: 900,
                      padding: "1px 5px",
                      borderRadius: 8,
                    }}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {isCf
            ? filteredCF.map((r) => (
                <CFReportCard
                  key={r.id}
                  r={r}
                  T={T}
                  onExpand={() => setSelReport(r)}
                />
              ))
            : filteredCT.map((r) => (
                <CTReportCard
                  key={r.id}
                  r={r}
                  T={T}
                  onExpand={() => setSelReport(r)}
                />
              ))}
          {(isCf ? filteredCF : filteredCT).length === 0 && (
            <div className="flex flex-col items-center py-16 gap-3">
              <span style={{ fontSize: 40 }}>{searchQuery ? "🔍" : "✅"}</span>
              <p style={{ color: T.textFaint, fontSize: 13 }}>
                {searchQuery ? `No results for "${searchQuery}"` : "No reports"}
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── Respon Time drill-down ────────────────────────────────────────────────────
  if (drillView === "respon") {
    const sorted = [...TALK_PROYEK].sort(
      (a, b) => b[talkType].responMenit - a[talkType].responMenit,
    )
    const maxRespon = sorted[0]?.[talkType]?.responMenit ?? 1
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
              onClick={() => setDrillView("none")}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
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
                AVG Response Time
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {isCf ? "CFtalk" : "CTalk"} · Worst to Best
              </p>
            </div>
            <div
              className="px-2.5 py-1 rounded-full"
              style={{ background: `${ORANGE}15` }}
            >
              <span style={{ color: ORANGE, fontSize: 9, fontWeight: 900 }}>
                ⏱ Minutes
              </span>
            </div>
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8 flex flex-col gap-2"
          style={{ scrollbarWidth: "none" }}
        >
          {sorted.map((p, idx) => {
            const respon = p[talkType].responMenit
            const barPct = Math.round((respon / maxRespon) * 100)
            const col = respon >= 70 ? RED : respon >= 50 ? ORANGE : GREEN
            return (
              <div
                key={p.name}
                className="rounded-2xl px-4 py-3"
                style={{
                  background: T.card,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${col}18` }}
                    >
                      <span
                        style={{ color: col, fontWeight: 900, fontSize: 9 }}
                      >
                        #{idx + 1}
                      </span>
                    </div>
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
                        {p.name}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        {p.cabang} · {p[talkType].temuan} findings
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p
                      style={{
                        color: col,
                        fontWeight: 900,
                        fontSize: 20,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {respon}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>minutes</p>
                  </div>
                </div>
                <div
                  className="rounded-full overflow-hidden"
                  style={{ height: 5, background: T.trackColor }}
                >
                  <div
                    style={{
                      width: `${barPct}%`,
                      height: "100%",
                      background: col,
                      borderRadius: 9999,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (drillView === "customers") {
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CTCustomerRegistryScreen T={T} onBack={() => setDrillView("none")} />
      </div>
    )
  }

  if (showRequest) {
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
              onClick={() => setShowRequest(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
            </button>
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                }}
              >
                Submit CFTalk Report
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                Internal manager findings report
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-3"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Photo requirement banner */}
          <div
            className="rounded-2xl px-4 py-3 flex items-start gap-3"
            style={{ background: `${GREEN}12`, border: `1px solid ${GREEN}30` }}
          >
            <span style={{ fontSize: 20 }}>📸</span>
            <div>
              <p
                style={{
                  color: GREEN,
                  fontWeight: 900,
                  fontSize: 12,
                  fontFamily: FPOP,
                }}
              >
                Finding Photo Required
              </p>
              <p style={{ color: T.textSub, fontSize: 10, marginTop: 2 }}>
                At least 1 photo of the finding must be attached before the
                report can be submitted.
              </p>
            </div>
          </div>
          {/* Form fields */}
          {[
            { label: "Project / Location", placeholder: "Select project..." },
            {
              label: "Finding Category",
              placeholder: "e.g., Dirty Toilet, Trash Pile...",
            },
            {
              label: "Description",
              placeholder: "Describe the finding condition in detail...",
            },
          ].map((f) => (
            <div key={f.label}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {f.label.toUpperCase()}
              </p>
              <div
                className="rounded-xl px-3 py-2.5"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <p style={{ color: T.textFaint, fontSize: 12 }}>
                  {f.placeholder}
                </p>
              </div>
            </div>
          ))}
          {/* Photo upload box */}
          <div>
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              FINDING PHOTO *
            </p>
            <div
              className="rounded-xl flex flex-col items-center justify-center gap-2 py-6"
              style={{ background: T.inputBg, border: `2px dashed ${GREEN}40` }}
            >
              <span style={{ fontSize: 28 }}>📷</span>
              <p style={{ color: GREEN, fontWeight: 800, fontSize: 12 }}>
                Tap to take / select photo
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                Min. 1 photo, max. 5 photos
              </p>
            </div>
          </div>
          <button
            className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all mt-2"
            style={{ background: grad }}
          >
            <ForumRoundedIcon sx={{ fontSize: 18, color: "white" }} />
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              Submit CFTalk
            </span>
          </button>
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
        <div className="px-4 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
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
              {isCf ? "CFtalk" : "CTalk"}
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {isCf
                ? "Internal manager → project findings"
                : "Findings / feedback from client"}
            </p>
          </div>
        </div>
        {/* Toggle — hidden when already inside CTalk */}
        {isCf && (
          <div
            className="flex mx-4 mb-3 rounded-full p-0.5"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            {[
              {
                key: "cf" as const,
                label: "CFtalk",
                Icon: ForumRoundedIcon,
                col: GREEN,
              },
              {
                key: "ct" as const,
                label: "CTalk",
                Icon: ChatBubbleOutlineRoundedIcon,
                col: RED,
              },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => {
                  setTalkType(t.key)
                  setDrillView("none")
                  setCtSelCabang(null)
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full transition-all"
                style={
                  talkType === t.key
                    ? {
                        background:
                          t.key === "cf"
                            ? "linear-gradient(135deg,#059669 0%,#047857 100%)"
                            : "linear-gradient(135deg,#EF4444 0%,#DC2626 100%)",
                        boxShadow: `0 2px 8px ${t.col}40`,
                      }
                    : { background: "transparent" }
                }
              >
                <t.Icon
                  sx={{
                    fontSize: 12,
                    color: talkType === t.key ? "white" : T.textFaint,
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: talkType === t.key ? "white" : T.textFaint,
                    fontFamily: FPOP,
                  }}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── 2 National summary cards ── */}
        <div className="px-4 pt-3 grid grid-cols-2 gap-2 mb-3">
          <button
            onClick={() => setDrillView("feed")}
            className="rounded-2xl p-3 flex flex-col items-center gap-0.5 active:scale-[0.97] transition-all"
            style={{
              background: T.card,
              border: `1px solid ${accent}30`,
              boxShadow: `0 2px 10px ${accent}12`,
            }}
          >
            <span style={{ fontSize: 18 }}>🔍</span>
            <p
              style={{
                color: accent,
                fontWeight: 900,
                fontSize: 26,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {nat.temuan}
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 8,
                fontWeight: 700,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              Total Findings
              <br />
              this month
            </p>
          </button>
          <button
            onClick={() => setDrillView("respon")}
            className="rounded-2xl p-3 flex flex-col items-center gap-0.5 active:scale-[0.97] transition-all"
            style={{
              background: T.card,
              border: `1px solid ${ORANGE}30`,
              boxShadow: `0 2px 10px ${ORANGE}12`,
            }}
          >
            <span style={{ fontSize: 18 }}>⏱️</span>
            <p
              style={{
                color: ORANGE,
                fontWeight: 900,
                fontSize: 26,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {avgRespon}
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 8,
                fontWeight: 700,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              AVG Response Time
              <br />
              minutes
            </p>
          </button>
        </div>

        {/* ── Status summary bar ── */}
        <div className="px-4 mb-3">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: grad }}
          >
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 9 }}>
                    National · This Month
                  </p>
                  <p
                    style={{
                      color: "white",
                      fontWeight: 900,
                      fontSize: 28,
                      fontFamily: FPOP,
                      lineHeight: 1,
                    }}
                  >
                    {selesaiPct}%{" "}
                    <span
                      style={{ fontSize: 12, fontWeight: 600, opacity: 0.8 }}
                    >
                      resolved
                    </span>
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  {[
                    {
                      label: "Done",
                      val: nat.done,
                      col: "rgba(255,255,255,0.9)",
                    },
                    {
                      label: "In Progress",
                      val: nat.in_progress,
                      col: "rgba(255,255,255,0.6)",
                    },
                    {
                      label: "Pending",
                      val: nat.pending,
                      col: "rgba(255,255,255,0.35)",
                    },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center gap-1.5">
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          background: s.col,
                        }}
                      />
                      <span
                        style={{ color: "white", fontSize: 9, fontWeight: 700 }}
                      >
                        {s.val} {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Progress bar */}
              <div
                className="rounded-full overflow-hidden"
                style={{ height: 5, background: "rgba(0,0,0,0.25)" }}
              >
                <div className="flex h-full">
                  {[
                    { v: nat.done, cl: "rgba(255,255,255,0.9)" },
                    { v: nat.in_progress, cl: "rgba(255,255,255,0.45)" },
                    { v: nat.pending, cl: "rgba(255,255,255,0.2)" },
                  ].map((s, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${
                          nat.temuan > 0
                            ? ((s.v / nat.temuan) * 100).toFixed(1)
                            : 0
                        }%`,
                        background: s.cl,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CTalk: Cabang → Project drill-down / CFtalk: flat project list ── */}
        {!isCf ? (
          ctSelCabang === null ? (
            /* ── Cabang list (CTalk) sorted by total temuan desc ── */
            <div className="px-4 mb-3 flex flex-col gap-2">
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                TOTAL CTALK PER BRANCH — HIGHEST
              </p>
              {[...TALK_CABANG]
                .sort((a, b) => b.ct.temuan - a.ct.temuan)
                .map((c, idx) => {
                  const d = c.ct
                  const pct =
                    d.temuan > 0 ? Math.round((d.selesai / d.temuan) * 100) : 0
                  const barCol = pct >= 80 ? GREEN : pct >= 50 ? ORANGE : RED
                  const maxTemuan = Math.max(
                    ...TALK_CABANG.map((x) => x.ct.temuan),
                  )
                  return (
                    <button
                      key={c.name}
                      onClick={() => setCtSelCabang(c.name)}
                      className="w-full text-left rounded-2xl active:scale-[0.98] transition-all"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="px-4 py-3">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            {/* Rank badge */}
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                              style={{
                                background: `${RED}15`,
                                border: `1px solid ${RED}30`,
                              }}
                            >
                              <span
                                style={{
                                  color: RED,
                                  fontWeight: 900,
                                  fontSize: 10,
                                  fontFamily: FPOP,
                                }}
                              >
                                #{idx + 1}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                style={{
                                  color: T.text,
                                  fontWeight: 900,
                                  fontSize: 14,
                                  fontFamily: FPOP,
                                }}
                              >
                                {c.name}
                              </p>
                              <p style={{ color: T.textFaint, fontSize: 9 }}>
                                {
                                  TALK_PROYEK.filter((p) => p.cabang === c.name)
                                    .length
                                }{" "}
                                projects · avg {d.responMenit} min
                              </p>
                            </div>
                          </div>
                          <div
                            className="flex flex-col items-center px-3 py-1 rounded-xl flex-shrink-0"
                            style={{
                              background: `${RED}12`,
                              border: `1px solid ${RED}25`,
                            }}
                          >
                            <span
                              style={{
                                color: RED,
                                fontWeight: 900,
                                fontSize: 22,
                                fontFamily: FPOP,
                                lineHeight: 1,
                              }}
                            >
                              {d.temuan}
                            </span>
                            <span
                              style={{
                                color: RED,
                                fontSize: 7,
                                fontWeight: 700,
                              }}
                            >
                              findings
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 mb-2">
                          {[
                            { label: "Done", val: d.selesai, col: GREEN },
                            { label: "In Progress", val: d.proses, col: BLUE },
                            {
                              label: "Pending",
                              val: d.menunggu,
                              col: "#F59E0B",
                            },
                          ].map((s) => (
                            <div
                              key={s.label}
                              className="flex-1 rounded-lg py-1.5 text-center"
                              style={{ background: `${s.col}12` }}
                            >
                              <p
                                style={{
                                  color: s.col,
                                  fontWeight: 900,
                                  fontSize: 14,
                                  fontFamily: FPOP,
                                }}
                              >
                                {s.val}
                              </p>
                              <p
                                style={{
                                  color: s.col,
                                  fontSize: 7,
                                  fontWeight: 700,
                                }}
                              >
                                {s.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div
                          className="rounded-full overflow-hidden"
                          style={{ height: 5, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              background: barCol,
                              borderRadius: 9999,
                            }}
                          />
                        </div>
                        <div className="flex items-center justify-between mt-1.5">
                          <span style={{ color: T.textFaint, fontSize: 9 }}>
                            {pct}% done
                          </span>
                          <span
                            style={{ color: RED, fontSize: 9, fontWeight: 700 }}
                          >
                            View Projects →
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
            </div>
          ) : (
            /* ── Project list for selected Cabang (CTalk) ── */
            <div className="px-4 mb-3 flex flex-col gap-2">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 mb-1">
                <button
                  onClick={() => setCtSelCabang(null)}
                  style={{ color: RED, fontSize: 10, fontWeight: 800 }}
                >
                  ← Branch
                </button>
                <span style={{ color: T.textFaint, fontSize: 10 }}>›</span>
                <span style={{ color: T.text, fontSize: 10, fontWeight: 800 }}>
                  {ctSelCabang}
                </span>
              </div>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                {ctSelCabang.toUpperCase()} PROJECTS — MOST FINDINGS
              </p>
              {[...TALK_PROYEK]
                .filter((p) => p.cabang === ctSelCabang)
                .map((p) => ({ ...p, d: p.ct }))
                .sort((a, b) => b.d.temuan - a.d.temuan)
                .map((p, idx) => {
                  const pct =
                    p.d.temuan > 0
                      ? Math.round((p.d.selesai / p.d.temuan) * 100)
                      : 0
                  const barCol = pct >= 80 ? GREEN : pct >= 50 ? ORANGE : RED
                  return (
                    <div
                      key={p.name}
                      className="rounded-2xl"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      <div className="px-4 py-3">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                              style={{ background: `${RED}15` }}
                            >
                              <span
                                style={{
                                  color: RED,
                                  fontWeight: 900,
                                  fontSize: 9,
                                }}
                              >
                                #{idx + 1}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                style={{
                                  color: T.text,
                                  fontWeight: 900,
                                  fontSize: 12,
                                  fontFamily: FPOP,
                                  lineHeight: 1.3,
                                }}
                              >
                                {p.name}
                              </p>
                              <p style={{ color: T.textFaint, fontSize: 9 }}>
                                avg response {p.d.responMenit} min
                              </p>
                            </div>
                          </div>
                          <div
                            className="flex flex-col items-center px-3 py-1 rounded-xl flex-shrink-0"
                            style={{
                              background: `${RED}12`,
                              border: `1px solid ${RED}25`,
                            }}
                          >
                            <span
                              style={{
                                color: RED,
                                fontWeight: 900,
                                fontSize: 20,
                                fontFamily: FPOP,
                                lineHeight: 1,
                              }}
                            >
                              {p.d.temuan}
                            </span>
                            <span
                              style={{
                                color: RED,
                                fontSize: 7,
                                fontWeight: 700,
                              }}
                            >
                              findings
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 mb-2">
                          {[
                            { label: "Done", val: p.d.selesai, col: GREEN },
                            {
                              label: "In Progress",
                              val: p.d.proses,
                              col: BLUE,
                            },
                            {
                              label: "Pending",
                              val: p.d.menunggu,
                              col: "#F59E0B",
                            },
                          ].map((s) => (
                            <div
                              key={s.label}
                              className="flex-1 rounded-lg py-1.5 text-center"
                              style={{ background: `${s.col}12` }}
                            >
                              <p
                                style={{
                                  color: s.col,
                                  fontWeight: 900,
                                  fontSize: 13,
                                  fontFamily: FPOP,
                                }}
                              >
                                {s.val}
                              </p>
                              <p
                                style={{
                                  color: s.col,
                                  fontSize: 7,
                                  fontWeight: 700,
                                }}
                              >
                                {s.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div
                          className="rounded-full overflow-hidden"
                          style={{ height: 4, background: T.trackColor }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              background: barCol,
                              borderRadius: 9999,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
          )
        ) : (
          /* ── CFtalk: flat project list sorted by temuan ── */
          <div className="px-4 mb-3 flex flex-col gap-2">
            <p
              style={{
                color: T.textFaint,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              ALL PROJECTS — MOST FINDINGS
            </p>
            {[...TALK_PROYEK]
              .map((p) => ({ ...p, d: p[talkType] }))
              .sort((a, b) => b.d.temuan - a.d.temuan)
              .map((p) => {
                const pct =
                  p.d.temuan > 0
                    ? Math.round((p.d.selesai / p.d.temuan) * 100)
                    : 0
                const barCol = pct >= 80 ? GREEN : pct >= 50 ? ORANGE : RED
                return (
                  <div
                    key={p.name}
                    className="rounded-2xl"
                    style={{
                      background: T.card,
                      border: `1px solid ${T.cardBorder}`,
                    }}
                  >
                    <div className="px-4 py-3">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              color: T.text,
                              fontWeight: 900,
                              fontSize: 12,
                              fontFamily: FPOP,
                              lineHeight: 1.3,
                            }}
                          >
                            {p.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span style={{ color: T.textFaint, fontSize: 9 }}>
                              avg response {p.d.responMenit} min
                            </span>
                            <span
                              style={{
                                color: "white",
                                fontWeight: 800,
                                fontSize: 7,
                                background: accent,
                                paddingLeft: 5,
                                paddingRight: 5,
                                paddingTop: 1,
                                paddingBottom: 1,
                                borderRadius: 4,
                              }}
                            >
                              {p.cabang
                                .replace("Cabang ", "")
                                .replace("Jawa ", "J.")}
                            </span>
                          </div>
                        </div>
                        <div
                          className="flex flex-col items-center px-3 py-1 rounded-xl flex-shrink-0"
                          style={{
                            background: `${accent}15`,
                            border: `1px solid ${accent}30`,
                          }}
                        >
                          <span
                            style={{
                              color: accent,
                              fontWeight: 900,
                              fontSize: 20,
                              fontFamily: FPOP,
                              lineHeight: 1,
                            }}
                          >
                            {p.d.temuan}
                          </span>
                          <span
                            style={{
                              color: accent,
                              fontSize: 7,
                              fontWeight: 700,
                            }}
                          >
                            findings
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 mb-2">
                        {[
                          { label: "Done", val: p.d.selesai, col: GREEN },
                          {
                            label: "In Progress",
                            val: p.d.proses,
                            col: ORANGE,
                          },
                          { label: "Pending", val: p.d.menunggu, col: RED },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="flex-1 rounded-lg py-1.5 text-center"
                            style={{ background: `${s.col}12` }}
                          >
                            <p
                              style={{
                                color: s.col,
                                fontWeight: 900,
                                fontSize: 13,
                                fontFamily: FPOP,
                              }}
                            >
                              {s.val}
                            </p>
                            <p
                              style={{
                                color: s.col,
                                fontSize: 7,
                                fontWeight: 700,
                              }}
                            >
                              {s.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div
                        className="rounded-full overflow-hidden"
                        style={{ height: 4, background: T.trackColor }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background: barCol,
                            borderRadius: 9999,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        )}
      </div>

      {/* FAB — Request CFTalk (internal) or Total Customer (CTalk) */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-2"
        style={{
          background: `linear-gradient(to top, ${T.bg} 70%, transparent)`,
        }}
      >
        {isCf ? (
          <button
            onClick={() => setShowRequest(true)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl active:scale-[0.98] transition-all"
            style={{ background: grad, boxShadow: `0 4px 16px ${GREEN}50` }}
          >
            <AddCircleRoundedIcon sx={{ fontSize: 18, color: "white" }} />
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              New CFTalk Request
            </span>
          </button>
        ) : (
          <button
            onClick={() => setDrillView("customers")}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl active:scale-[0.98] transition-all"
            style={{ background: grad, boxShadow: `0 4px 16px ${RED}50` }}
          >
            <Groups2RoundedIcon sx={{ fontSize: 18, color: "white" }} />
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              Total Customer
            </span>
            <span
              style={{
                background: "rgba(255,255,255,0.25)",
                color: "white",
                fontSize: 11,
                fontWeight: 900,
                padding: "1px 8px",
                borderRadius: 20,
              }}
            >
              {CT_CUSTOMERS.length}
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
