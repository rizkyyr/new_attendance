import { useState, useEffect } from "react"
import {
  useTheme,
  ORANGE,
  BLUE,
  GREEN,
  RED,
  PURPLE,
  TEAL,
  FPOP,
  FJAK,
} from "./theme"
import { BatikBand } from "./shared"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"

const STAR_COLOR = "#F59E0B"

function StarRow({ size, filled }: { size: number; filled: number }) {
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

function StarRowPartial({ size, value }: { size: number; value: number }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          style={{
            fontSize: size,
            color: i <= Math.round(value) ? STAR_COLOR : "#D1D5DB",
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  )
}

interface BranchData {
  name: string
  mpsRated: number
  ratings: number
  avg: number
  color: string
}

interface RatingItem {
  id: string
  initials: string
  name: string
  role: string
  project: string
  raterType: string
  time: string
  stars: number
  comment: string
  branch: string
}

const BRANCHES: BranchData[] = [
  { name: "JAKARTA", mpsRated: 428, ratings: 9967, avg: 3.7, color: ORANGE },
  { name: "JAWA BARAT", mpsRated: 10, ratings: 18, avg: 4.6, color: BLUE },
  { name: "JAWA TENGAH", mpsRated: 5, ratings: 6, avg: 3.0, color: PURPLE },
  { name: "JAWA TIMUR", mpsRated: 4, ratings: 12, avg: 5.0, color: TEAL },
  { name: "SUMATERA", mpsRated: 10, ratings: 12, avg: 4.8, color: GREEN },
]

const TOTAL_RATINGS = 10019
const TOTAL_MPs = 461
const NATIONAL_AVG = 3.7

const LATEST_RATINGS: RatingItem[] = [
  {
    id: "r01",
    initials: "RH",
    name: "Reskiano Hernandes Fallah",
    role: "CS-Cleaner",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 14:02",
    stars: 3,
    comment:
      "Cleaning was adequate but some areas near the entrance were missed. Please pay more attention to detail next time.",
    branch: "JAKARTA",
  },
  {
    id: "r02",
    initials: "HF",
    name: "Helmer Fabiola Herrera",
    role: "CS-Cleaner",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 12:19",
    stars: 3,
    comment:
      "Work was completed on time. However, the lobby glass doors still had streaks after cleaning. Needs improvement.",
    branch: "JAKARTA",
  },
  {
    id: "r03",
    initials: "SA",
    name: "Syakira Al Khafid",
    role: "CS-Cleaner",
    project: "PT. Supa Surya Niaga",
    raterType: "SPV",
    time: "Today, 10:41",
    stars: 5,
    comment:
      "Outstanding performance! All areas were spotless and completed ahead of schedule. Excellent attitude and work ethic.",
    branch: "JAWA BARAT",
  },
  {
    id: "r04",
    initials: "IM",
    name: "Isbakh Mubarok",
    role: "CS-Gardener",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 09:58",
    stars: 3,
    comment:
      "Garden areas were trimmed but debris was not fully collected. Reminds to complete full cleanup after trimming.",
    branch: "JAKARTA",
  },
  {
    id: "r05",
    initials: "SH",
    name: "Sheri Heriyanto",
    role: "CS-Gardener",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 08:35",
    stars: 3,
    comment:
      "Routine maintenance completed. Watering schedule was followed. Some plant beds need additional attention.",
    branch: "JAKARTA",
  },
  {
    id: "r06",
    initials: "VI",
    name: "Viggy Indra Saputra",
    role: "CS-Cleaner",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 08:35",
    stars: 3,
    comment:
      "Work completed as per schedule. Toilet areas were clean but the pantry floor required re-mopping after inspection.",
    branch: "JAKARTA",
  },
  {
    id: "r07",
    initials: "MF",
    name: "Muhamad Fauzi",
    role: "CS-Gardener",
    project: "Menara BNI",
    raterType: "SPV",
    time: "Today, 08:20",
    stars: 3,
    comment:
      "Good effort on the outdoor areas. Chemical usage was correct. Please ensure gloves are worn at all times.",
    branch: "JAKARTA",
  },
  {
    id: "r08",
    initials: "EM",
    name: "Erik Maulana",
    role: "CS-Cleaner",
    project: "Universitas Tarumanagara",
    raterType: "SPV",
    time: "Yesterday, 17:48",
    stars: 4,
    comment:
      "Very good work overall. Hallways and classrooms were thoroughly cleaned. Minor issue with restocking soap dispenser.",
    branch: "JAKARTA",
  },
  {
    id: "r09",
    initials: "DW",
    name: "Dwi Rahayu",
    role: "CS-Cleaner",
    project: "Ciputra World Jakarta",
    raterType: "Client",
    time: "Yesterday, 15:30",
    stars: 5,
    comment:
      "The client is very satisfied with the cleanliness maintained. Top-notch professionalism demonstrated by the team. Highly recommended!",
    branch: "JAKARTA",
  },
  {
    id: "r10",
    initials: "BR",
    name: "Budiman Rajasa",
    role: "CS-Senior",
    project: "Sequis Tower",
    raterType: "SPV",
    time: "Yesterday, 14:00",
    stars: 4,
    comment:
      "Consistent performance. All areas within scope were covered. Please also coordinate with the building management on temporary storage use.",
    branch: "JAKARTA",
  },
  {
    id: "r11",
    initials: "AS",
    name: "Agus Supriyono",
    role: "CS-Cleaner",
    project: "Waterpark Lippo Cikarang",
    raterType: "Client",
    time: "Yesterday, 11:00",
    stars: 5,
    comment:
      "Exceptional cleanliness standards maintained throughout the facility. The pool area and locker rooms were immaculate.",
    branch: "JAWA BARAT",
  },
  {
    id: "r12",
    initials: "NR",
    name: "Nita Ratnasari",
    role: "CS-Cleaner",
    project: "Piazza Grande",
    raterType: "SPV",
    time: "23 Sep, 16:40",
    stars: 4,
    comment:
      "Tasks completed efficiently. Communication with team was good. One area was slightly delayed due to visitor traffic.",
    branch: "JAWA BARAT",
  },
  {
    id: "r13",
    initials: "RP",
    name: "Ridwan Pramono",
    role: "CS-Gardener",
    project: "Transmart Rungkut Surabaya",
    raterType: "SPV",
    time: "23 Sep, 14:15",
    stars: 4,
    comment:
      "Landscaping looks great. All weekly tasks done. Recommend adding extra manpower on peak days.",
    branch: "JAWA TIMUR",
  },
  {
    id: "r14",
    initials: "FH",
    name: "Fitri Handayani",
    role: "CS-Cleaner",
    project: "Transmart Sidoarjo",
    raterType: "Client",
    time: "23 Sep, 09:00",
    stars: 5,
    comment:
      "We are very pleased with the service quality. The shopping area is always clean even during busy hours. Please maintain this standard.",
    branch: "JAWA TIMUR",
  },
]

function RatingDetail({
  item,
  onBack,
}: {
  item: RatingItem
  onBack: () => void
}) {
  const { T } = useTheme()
  return (
    <div className="flex flex-col h-full">
      <div
        className="flex-shrink-0 px-4 pt-4 pb-3 flex items-center gap-3"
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
            Rating Detail
          </p>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            from {item.raterType} · {item.time}
          </p>
        </div>
        <StarRow size={14} filled={item.stars} />
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-4"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Employee card */}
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
            RATED EMPLOYEE
          </p>
          <div className="flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-base flex-shrink-0"
              style={{
                background: `${STAR_COLOR}20`,
                color: STAR_COLOR,
                fontFamily: FPOP,
              }}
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
              <p style={{ color: T.textFaint, fontSize: 10 }}>{item.project}</p>
            </div>
          </div>
          <div
            className="flex items-center justify-between mt-4 pt-3"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            <div>
              <p style={{ color: T.textFaint, fontSize: 9 }}>Branch</p>
              <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
                {item.branch}
              </p>
            </div>
            <div>
              <p
                style={{ color: T.textFaint, fontSize: 9, textAlign: "right" }}
              >
                Rated by
              </p>
              <p style={{ color: ORANGE, fontWeight: 800, fontSize: 11 }}>
                {item.raterType}
              </p>
            </div>
            <div>
              <p
                style={{ color: T.textFaint, fontSize: 9, textAlign: "right" }}
              >
                Time
              </p>
              <p style={{ color: T.text, fontWeight: 700, fontSize: 11 }}>
                {item.time}
              </p>
            </div>
          </div>
        </div>

        {/* Star score */}
        <div
          className="rounded-2xl p-4 flex items-center gap-4"
          style={{
            background: `${STAR_COLOR}10`,
            border: `1px solid ${STAR_COLOR}30`,
          }}
        >
          <span
            style={{
              color: STAR_COLOR,
              fontWeight: 900,
              fontSize: 40,
              fontFamily: FPOP,
              lineHeight: 1,
            }}
          >
            {item.stars}.0
          </span>
          <div>
            <StarRow size={20} filled={item.stars} />
            <p style={{ color: T.textFaint, fontSize: 10, marginTop: 4 }}>
              {item.stars === 5
                ? "Outstanding"
                : item.stars === 4
                  ? "Good"
                  : item.stars === 3
                    ? "Average"
                    : item.stars === 2
                      ? "Below Average"
                      : "Poor"}
            </p>
          </div>
        </div>

        {/* Comment */}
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
            COMMENT FROM {item.raterType.toUpperCase()}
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
            Submitted: {item.time}
          </p>
        </div>

        {/* Improvement note */}
        {item.stars < 5 && (
          <div
            className="rounded-2xl p-4"
            style={{ background: `${BLUE}08`, border: `1px solid ${BLUE}25` }}
          >
            <p
              style={{
                color: BLUE,
                fontWeight: 800,
                fontSize: 11,
                marginBottom: 6,
              }}
            >
              Follow-up Action
            </p>
            <p style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.5 }}>
              {item.stars <= 3
                ? "This rating requires attention. Supervisor should follow up with the employee regarding the feedback and create an improvement plan."
                : "Minor feedback noted. Supervisor to acknowledge and provide brief coaching to maintain and improve service quality."}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function FeedbackSheet({
  item,
  onClose,
}: {
  item: RatingItem
  onClose: () => void
}) {
  const { T } = useTheme()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(t)
  }, [])
  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end"
      style={{ transition: "opacity 0.2s", opacity: visible ? 1 : 0 }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.45)" }}
        onClick={onClose}
      />
      <div
        className="relative flex flex-col rounded-t-3xl overflow-hidden"
        style={{
          background: T.bg,
          maxHeight: "72vh",
          transform: visible ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.35s cubic-bezier(0.32,0.72,0,1)",
        }}
      >
        {/* Handle + header */}
        <div
          className="flex-shrink-0 px-4 pt-3 pb-3"
          style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
        >
          <div
            className="w-10 h-1 rounded-full mx-auto mb-3"
            style={{ background: T.divider }}
          />
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
              style={{
                background: `${STAR_COLOR}18`,
                color: STAR_COLOR,
                fontFamily: FPOP,
              }}
            >
              {item.initials}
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
                {item.name}
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                {item.role} · {item.project}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <CloseRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
            </button>
          </div>
        </div>

        {/* Comment content */}
        <div
          className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-4"
          style={{ scrollbarWidth: "none" }}
        >
          {/* Star score */}
          <div
            className="rounded-2xl p-4 flex items-center gap-4"
            style={{
              background: `${STAR_COLOR}10`,
              border: `1px solid ${STAR_COLOR}30`,
            }}
          >
            <span
              style={{
                color: STAR_COLOR,
                fontWeight: 900,
                fontSize: 36,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {item.stars}.0
            </span>
            <div>
              <StarRow size={18} filled={item.stars} />
              <p style={{ color: T.textFaint, fontSize: 10, marginTop: 3 }}>
                {item.stars === 5
                  ? "Outstanding"
                  : item.stars === 4
                    ? "Good"
                    : item.stars === 3
                      ? "Average"
                      : item.stars === 2
                        ? "Below Average"
                        : "Poor"}
              </p>
            </div>
          </div>

          {/* Comment card */}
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
              COMMENT FROM {item.raterType.toUpperCase()}
            </p>
            <div
              className="rounded-xl px-3 py-3"
              style={{ background: T.inputBg }}
            >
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
              Submitted: {item.time}
            </p>
          </div>

          {/* From + branch row */}
          <div className="flex gap-3">
            <div
              className="flex-1 rounded-xl px-3 py-2.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <p style={{ color: T.textFaint, fontSize: 8.5 }}>Rated by</p>
              <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12 }}>
                {item.raterType}
              </p>
            </div>
            <div
              className="flex-1 rounded-xl px-3 py-2.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <p style={{ color: T.textFaint, fontSize: 8.5 }}>Branch</p>
              <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                {item.branch}
              </p>
            </div>
            <div
              className="flex-1 rounded-xl px-3 py-2.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <p style={{ color: T.textFaint, fontSize: 8.5 }}>Time</p>
              <p style={{ color: T.text, fontWeight: 800, fontSize: 11 }}>
                {item.time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

type StarsTab = "national" | "branch" | "management"

export default function CarefastStarsScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const [tab, setTab] = useState<StarsTab>("national")
  const [selBranch, setSelBranch] = useState<string | null>(null)
  const [searchQ, setSearchQ] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [selRating, setSelRating] = useState<RatingItem | null>(null)
  const [selFeedback, setSelFeedback] = useState<RatingItem | null>(null)

  const displayFeed = showAll ? LATEST_RATINGS : LATEST_RATINGS.slice(0, 4)
  const filteredFeed = searchQ.trim()
    ? LATEST_RATINGS.filter(
        (r) =>
          r.name.toLowerCase().includes(searchQ.toLowerCase()) ||
          r.project.toLowerCase().includes(searchQ.toLowerCase()) ||
          r.role.toLowerCase().includes(searchQ.toLowerCase()),
      )
    : displayFeed

  if (selRating) {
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
        <RatingDetail item={selRating} onBack={() => setSelRating(null)} />
      </div>
    )
  }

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
      {/* Header */}
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-4 pt-3 pb-2 flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: `${STAR_COLOR}18` }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: STAR_COLOR }} />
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
              Carefast Stars
            </p>
            <p
              style={{
                color: STAR_COLOR,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              RATINGS FROM CLIENTS &amp; SUPERVISORS
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Top card */}
        <div
          className="mx-4 mt-4 rounded-2xl p-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${STAR_COLOR}20` }}
              >
                <span style={{ fontSize: 22 }}>⭐</span>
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
                  Carefast Stars
                </p>
                <p
                  style={{ color: T.textFaint, fontSize: 10, lineHeight: 1.4 }}
                >
                  Ratings from clients &amp;
                  <br />
                  supervisors
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSearch((v) => !v)}
                className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
                style={{ background: T.inputBg }}
              >
                <SearchRoundedIcon sx={{ fontSize: 18, color: T.textSub }} />
              </button>
              <button
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl active:scale-90 transition-all"
                style={{
                  background: `${STAR_COLOR}15`,
                  border: `1.5px solid ${STAR_COLOR}40`,
                }}
              >
                <QrCode2RoundedIcon sx={{ fontSize: 18, color: STAR_COLOR }} />
                <span
                  style={{
                    color: STAR_COLOR,
                    fontSize: 7.5,
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                  }}
                >
                  SCAN QR
                </span>
              </button>
            </div>
          </div>

          {/* Search bar */}
          {showSearch && (
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2 mb-3"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
              <input
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search employee, project..."
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: T.text,
                  fontSize: 12,
                  fontFamily: FJAK,
                }}
              />
              {searchQ && (
                <button onClick={() => setSearchQ("")}>
                  <CloseRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                </button>
              )}
            </div>
          )}

          {/* Tabs */}
          <div className="flex gap-2">
            {(["national", "branch", "management"] as StarsTab[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t)
                  setSelBranch(null)
                }}
                className="px-4 py-1.5 rounded-full text-[11px] font-black active:scale-95 transition-all"
                style={
                  tab === t
                    ? {
                        background: STAR_COLOR,
                        color: "white",
                        fontFamily: FPOP,
                      }
                    : {
                        background: T.inputBg,
                        color: T.textSub,
                        border: `1px solid ${T.cardBorder}`,
                        fontFamily: FPOP,
                      }
                }
              >
                {t === "national"
                  ? "National"
                  : t === "branch"
                    ? "Branch"
                    : "Management"}
              </button>
            ))}
          </div>
        </div>

        {/* National / Branch / Management content */}
        {tab === "national" && !searchQ && (
          <>
            {/* Score summary */}
            <div
              className="mx-4 mt-3 rounded-2xl p-4"
              style={{
                background: `${STAR_COLOR}10`,
                border: `1px solid ${STAR_COLOR}30`,
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  style={{
                    color: STAR_COLOR,
                    fontWeight: 900,
                    fontSize: 38,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {NATIONAL_AVG.toFixed(1)}
                </span>
                <div>
                  <StarRowPartial size={20} value={NATIONAL_AVG} />
                  <p style={{ color: T.textFaint, fontSize: 10, marginTop: 4 }}>
                    {TOTAL_RATINGS.toLocaleString()} ratings · {TOTAL_MPs} MPs
                    rated · all branches
                  </p>
                </div>
              </div>
            </div>

            {/* Branch list */}
            <div
              className="mx-4 mt-3 rounded-2xl overflow-hidden"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {BRANCHES.map((b, i) => (
                <button
                  key={b.name}
                  onClick={() => {
                    setTab("branch")
                    setSelBranch(b.name)
                  }}
                  className="w-full text-left px-4 py-3.5 flex items-center gap-3 active:opacity-70 transition-all"
                  style={{
                    borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        color: T.text,
                        fontWeight: 900,
                        fontSize: 12,
                        fontFamily: FPOP,
                      }}
                    >
                      {b.name}
                    </p>
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 9.5,
                        marginTop: 1,
                      }}
                    >
                      {b.mpsRated} MPs rated · {b.ratings.toLocaleString()}{" "}
                      ratings
                    </p>
                    <div
                      className="rounded-full overflow-hidden mt-2"
                      style={{ height: 4, background: T.trackColor }}
                    >
                      <div
                        style={{
                          width: `${(b.avg / 5) * 100}%`,
                          height: "100%",
                          background: `linear-gradient(90deg,${STAR_COLOR},#FCD34D)`,
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span
                      style={{
                        color: STAR_COLOR,
                        fontWeight: 900,
                        fontSize: 13,
                        fontFamily: FPOP,
                      }}
                    >
                      {b.avg.toFixed(1)}
                    </span>
                    <span style={{ fontSize: 12, color: STAR_COLOR }}>★</span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {tab === "branch" && (
          <>
            {/* Branch selector */}
            <div
              className="flex gap-2 px-4 mt-3 overflow-x-auto"
              style={{ scrollbarWidth: "none" }}
            >
              {BRANCHES.map((b) => (
                <button
                  key={b.name}
                  onClick={() => setSelBranch(b.name)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-[10px] font-black active:scale-95 transition-all"
                  style={
                    selBranch === b.name
                      ? {
                          background: STAR_COLOR,
                          color: "white",
                          fontFamily: FPOP,
                        }
                      : {
                          background: T.inputBg,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                          fontFamily: FPOP,
                        }
                  }
                >
                  {b.name.replace("JAWA ", "J.")}
                </button>
              ))}
            </div>

            {selBranch &&
              (() => {
                const bd = BRANCHES.find((b) => b.name === selBranch)!
                return (
                  <>
                    <div
                      className="mx-4 mt-3 rounded-2xl p-4"
                      style={{
                        background: `${STAR_COLOR}10`,
                        border: `1px solid ${STAR_COLOR}30`,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            color: STAR_COLOR,
                            fontWeight: 900,
                            fontSize: 32,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {bd.avg.toFixed(1)}
                        </span>
                        <div>
                          <StarRowPartial size={16} value={bd.avg} />
                          <p
                            style={{
                              color: T.textFaint,
                              fontSize: 10,
                              marginTop: 3,
                            }}
                          >
                            {bd.ratings.toLocaleString()} ratings ·{" "}
                            {bd.mpsRated} MPs rated · {bd.name}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="mx-4 mt-3 rounded-2xl overflow-hidden"
                      style={{
                        background: T.card,
                        border: `1px solid ${T.cardBorder}`,
                      }}
                    >
                      {LATEST_RATINGS.filter((r) => r.branch === selBranch)
                        .slice(0, 5)
                        .map((r, i, arr) => (
                          <button
                            key={r.id}
                            onClick={() => setSelRating(r)}
                            className="w-full text-left px-4 py-3 flex items-center gap-3 active:opacity-70 transition-all"
                            style={{
                              borderTop:
                                i > 0 ? `1px solid ${T.divider}` : "none",
                            }}
                          >
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                              style={{
                                background: `${STAR_COLOR}18`,
                                color: STAR_COLOR,
                                fontFamily: FPOP,
                              }}
                            >
                              {r.initials}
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
                                {r.name}
                              </p>
                              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                                {r.role} · {r.project}
                              </p>
                              <p style={{ color: T.textFaint, fontSize: 9 }}>
                                from{" "}
                                <span
                                  style={{ color: ORANGE, fontWeight: 700 }}
                                >
                                  {r.raterType}
                                </span>{" "}
                                · {r.time}
                              </p>
                            </div>
                            <StarRow size={11} filled={r.stars} />
                          </button>
                        ))}
                    </div>
                  </>
                )
              })()}
          </>
        )}

        {tab === "management" && (
          <div
            className="mx-4 mt-3 rounded-2xl p-6 flex flex-col items-center justify-center gap-3"
            style={{
              background: T.card,
              border: `1px solid ${T.cardBorder}`,
              minHeight: 160,
            }}
          >
            <span style={{ fontSize: 32 }}>📊</span>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
                textAlign: "center",
              }}
            >
              Management View
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 11,
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              Performance analytics for management review. Available for Area
              Manager level and above.
            </p>
          </div>
        )}

        {/* Latest Ratings section */}
        {tab !== "management" && !searchQ && (
          <div className="mx-4 mt-4">
            <div className="flex items-center justify-between mb-3">
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                }}
              >
                LATEST RATINGS
              </p>
              <button
                onClick={() => setShowAll((v) => !v)}
                className="px-3 py-1.5 rounded-full active:scale-95 transition-all"
                style={{
                  background: `${STAR_COLOR}15`,
                  border: `1px solid ${STAR_COLOR}30`,
                }}
              >
                <span
                  style={{ color: STAR_COLOR, fontWeight: 800, fontSize: 10 }}
                >
                  {showAll ? "Show Less" : "View Latest"}
                </span>
              </button>
            </div>

            {/* Mini score summary card */}
            <div
              className="rounded-2xl mb-3 px-4 py-3.5"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <div className="flex items-center gap-3">
                <div>
                  <div className="flex items-end gap-1.5">
                    <span
                      style={{
                        fontSize: 34,
                        fontWeight: 900,
                        color: T.text,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {NATIONAL_AVG.toFixed(1)}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: T.textFaint,
                        marginBottom: 3,
                      }}
                    >
                      /5.0
                    </span>
                  </div>
                  <StarRow size={13} filled={Math.round(NATIONAL_AVG)} />
                </div>
                <div className="flex-1">
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9.5,
                      lineHeight: 1.5,
                    }}
                  >
                    {TOTAL_RATINGS.toLocaleString()} ratings · {TOTAL_MPs} MPs
                    rated · all branches
                  </p>
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {(showAll ? LATEST_RATINGS : LATEST_RATINGS.slice(0, 4)).map(
                (r, i) => (
                  <div
                    key={r.id}
                    className="px-4 py-3.5 flex items-center gap-3"
                    style={{
                      borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                      style={{
                        background: `${STAR_COLOR}18`,
                        color: STAR_COLOR,
                        fontFamily: FPOP,
                      }}
                    >
                      {r.initials}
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
                        {r.name.toUpperCase()}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                        {r.role} · {r.project}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        from{" "}
                        <span style={{ color: ORANGE, fontWeight: 700 }}>
                          {r.raterType}
                        </span>{" "}
                        · {r.time}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <div className="flex gap-1">
                        <button
                          onClick={() => setSelFeedback(r)}
                          className="px-2 py-0.5 rounded-full active:scale-95 transition-all"
                          style={{
                            background: `${ORANGE}18`,
                            border: `1px solid ${ORANGE}35`,
                          }}
                        >
                          <span
                            style={{
                              color: ORANGE,
                              fontWeight: 800,
                              fontSize: 8,
                            }}
                          >
                            Feedback
                          </span>
                        </button>
                        <button
                          onClick={() => setSelRating(r)}
                          className="px-2 py-0.5 rounded-full active:scale-95 transition-all"
                          style={{
                            background: `${TEAL}18`,
                            border: `1px solid ${TEAL}35`,
                          }}
                        >
                          <span
                            style={{
                              color: TEAL,
                              fontWeight: 800,
                              fontSize: 8,
                            }}
                          >
                            Show Detail
                          </span>
                        </button>
                      </div>
                      <StarRow size={12} filled={r.stars} />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        )}

        {/* Search results */}
        {searchQ && (
          <div className="mx-4 mt-3">
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              {filteredFeed.length} result{filteredFeed.length !== 1 ? "s" : ""}{" "}
              for "{searchQ}"
            </p>
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: T.card,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              {filteredFeed.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p style={{ color: T.textFaint, fontSize: 12 }}>
                    No results found
                  </p>
                </div>
              ) : (
                filteredFeed.map((r, i) => (
                  <div
                    key={r.id}
                    className="px-4 py-3.5 flex items-center gap-3"
                    style={{
                      borderTop: i > 0 ? `1px solid ${T.divider}` : "none",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                      style={{
                        background: `${STAR_COLOR}18`,
                        color: STAR_COLOR,
                        fontFamily: FPOP,
                      }}
                    >
                      {r.initials}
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
                        {r.name.toUpperCase()}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                        {r.role} · {r.project}
                      </p>
                      <p style={{ color: T.textFaint, fontSize: 9 }}>
                        from{" "}
                        <span style={{ color: ORANGE, fontWeight: 700 }}>
                          {r.raterType}
                        </span>{" "}
                        · {r.time}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <div className="flex gap-1">
                        <button
                          onClick={() => setSelFeedback(r)}
                          className="px-2 py-0.5 rounded-full active:scale-95 transition-all"
                          style={{
                            background: `${ORANGE}18`,
                            border: `1px solid ${ORANGE}35`,
                          }}
                        >
                          <span
                            style={{
                              color: ORANGE,
                              fontWeight: 800,
                              fontSize: 8,
                            }}
                          >
                            Feedback
                          </span>
                        </button>
                        <button
                          onClick={() => setSelRating(r)}
                          className="px-2 py-0.5 rounded-full active:scale-95 transition-all"
                          style={{
                            background: `${TEAL}18`,
                            border: `1px solid ${TEAL}35`,
                          }}
                        >
                          <span
                            style={{
                              color: TEAL,
                              fontWeight: 800,
                              fontSize: 8,
                            }}
                          >
                            Show Detail
                          </span>
                        </button>
                      </div>
                      <StarRow size={12} filled={r.stars} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Feedback bottom sheet overlay */}
      {selFeedback && (
        <FeedbackSheet
          item={selFeedback}
          onClose={() => setSelFeedback(null)}
        />
      )}
    </div>
  )
}
