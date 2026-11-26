import { useState } from "react"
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
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import GavelRoundedIcon from "@mui/icons-material/GavelRounded"
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded"
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded"
import InfoRoundedIcon from "@mui/icons-material/InfoRounded"
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded"

interface Announcement {
  id: string
  date: string
  category: string
  color: string
  Icon: React.ElementType
  title: string
  excerpt: string
  body: string[]
  featured: boolean
}

const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "a01",
    date: "Sep 23, 2026",
    category: "Career Opportunity",
    color: ORANGE,
    Icon: WorkRoundedIcon,
    featured: true,
    title: "Carefast People — Level Up Your Career!",
    excerpt:
      "Exciting career advancement opportunities are now open for all Carefast employees across every branch.",
    body: [
      "We are thrilled to announce the opening of our Q4 2026 Internal Career Advancement Program. This initiative is designed to recognize high-performing employees and accelerate their growth within the Carefast ecosystem.",
      "All employees who have completed a minimum of 12 months of service, hold a minimum performance rating of 4.0 stars, and have no outstanding disciplinary records are eligible to apply. Positions available include Team Leader, Branch Coordinator, Area Supervisor, and Regional Manager.",
      "Assessment will be conducted in two phases: a written competency exam followed by a panel interview with HR and senior leadership. Successful candidates will receive a promotion letter and new salary structure effective January 1, 2027.",
      "To register, please submit your application through the Carefast HR Portal or contact your branch HR representative before October 15, 2026. We encourage every qualified employee to seize this opportunity and take your career to the next level!",
    ],
  },
  {
    id: "a02",
    date: "Sep 3, 2026",
    category: "HR Policy",
    color: BLUE,
    Icon: AccountBalanceWalletRoundedIcon,
    featured: false,
    title: "Salary Advance Program — Terms & Conditions",
    excerpt:
      "Important updates regarding eligibility, limits, and repayment for the Carefast Salary Advance (Kasbon) Program.",
    body: [
      "Dear all Carefast employees, please take note of the updated terms and conditions for the Salary Advance (Kasbon) Program effective immediately.",
      "Eligibility: Employees must have completed a minimum probation period of 3 months and maintain a good employment status. Employees with existing outstanding advances exceeding 50% of monthly salary are not eligible for a new advance.",
      "Maximum Advance: The maximum salary advance allowed is IDR 5,000,000 or 50% of the employee's basic monthly salary, whichever is lower. Advances exceeding this limit require Branch Manager approval.",
      "Repayment: The advance will be automatically deducted from the employee's next payroll in up to 3 equal installments. Early repayment is welcome without any penalty.",
      "All requests must be submitted through the official HR Portal at least 5 working days before the required disbursement date. Cash requests made outside the system will not be processed.",
    ],
  },
  {
    id: "a03",
    date: "Sep 3, 2026",
    category: "HR Announcement",
    color: TEAL,
    Icon: InfoRoundedIcon,
    featured: false,
    title: "Employee Salary Advance Facility via Mekari Flex",
    excerpt:
      "Carefast now offers on-demand salary access through Mekari Flex. Access your earned wages anytime, before payday.",
    body: [
      "We are pleased to announce the launch of our partnership with Mekari Flex, enabling all Carefast employees to access a portion of their already-earned salary before the official payday — at any time, on any day.",
      "How it works: Once you have worked at least 10 days in the current payroll cycle, you may withdraw up to 70% of your earned salary to date directly from the Mekari Flex app. The amount will be reflected in your next payslip as a deduction.",
      "There are no interest charges. Mekari Flex applies a flat service fee of IDR 5,000 per withdrawal transaction, which is far lower than any lending alternative.",
      "To activate: Download the Mekari Flex app, register using your Carefast employee ID and registered phone number, and complete OTP verification. Once verified, your account is live within 24 hours.",
      "For assistance or issues with activation, please contact your branch HR coordinator or reach the Carefast People Operations team via the internal support channel.",
    ],
  },
  {
    id: "a04",
    date: "Jul 9, 2026",
    category: "Compliance",
    color: PURPLE,
    Icon: GavelRoundedIcon,
    featured: false,
    title: "Employee Attendance Policy — Important Notice",
    excerpt:
      "A reminder of the official attendance rules, late-arrival policies, and disciplinary consequences for all employees.",
    body: [
      "Attendance and punctuality are fundamental to the success of our operations. This notice serves as an official reminder of Carefast's Employee Attendance Policy applicable to all staff across all branches.",
      "Working Hours: Standard working hours are 07:00–16:00 for field staff and 08:00–17:00 for office staff, Monday through Saturday. Exact schedules may vary by branch — confirm with your Branch Manager.",
      "Late Arrival: Arriving more than 15 minutes after your scheduled start time is considered late. Three (3) late arrivals within one payroll month will result in a formal written warning. Five (5) or more will be reflected in your performance rating and may trigger a salary adjustment.",
      "Absence Without Notice: Employees who are absent without prior approval or valid medical documentation will have their daily wage deducted for each absent day. Repeated unnotified absences of more than 3 consecutive days will be treated as resignation.",
      "If you have any questions or special circumstances, please communicate them proactively to your direct supervisor and HR representative. We value transparency and will always try to find a fair resolution.",
    ],
  },
  {
    id: "a05",
    date: "Mar 2, 2026",
    category: "Compliance",
    color: RED,
    Icon: WarningAmberRoundedIcon,
    featured: false,
    title: "Zero Tolerance: Illegal Loans & Solicitation",
    excerpt:
      "Carefast strictly prohibits solicitation, extortion, and borrowing money from colleagues or clients in any form.",
    body: [
      "Carefast has a zero-tolerance policy on any form of financial solicitation, unauthorized borrowing, or extortion involving employees, clients, vendors, or any external parties.",
      "Prohibited activities include: borrowing money from colleagues without their free and voluntary consent, soliciting cash, goods, or favors from clients or vendors in exchange for services or approvals, and any form of financial coercion between employees.",
      "If you are approached by another employee or external party with a request for money, gifts, or favors that seems inappropriate, you are required to report it immediately to your Branch Manager or the Carefast Ethics Hotline.",
      "Employees found guilty of violations will face immediate termination without severance and may be subject to legal proceedings under applicable Indonesian law.",
      "Carefast is committed to maintaining a professional, respectful, and ethical workplace. We thank all employees who continue to uphold our values of integrity and transparency.",
    ],
  },
  {
    id: "a06",
    date: "Jan 14, 2026",
    category: "Recognition",
    color: GREEN,
    Icon: EmojiEventsRoundedIcon,
    featured: false,
    title: "Best Employee Carefast 2025 — Congratulations!",
    excerpt:
      "Celebrating our outstanding performers from across all branches in the Carefast Best Employee Award 2025.",
    body: [
      "We are proud to announce the recipients of the Carefast Best Employee Award 2025. This annual recognition celebrates employees who have demonstrated exceptional dedication, outstanding performance, and exemplary character throughout the year.",
      "National Best Employee: Teuku Riski Rinaldi — Branch Jakarta Pusat. Teuku consistently achieved a 5-star rating across all performance categories, led his team to 100% project completion, and mentored 12 junior team members during the year.",
      "Regional Best Employees: Surabaya — Diana Permatasari; Bandung — Agus Setiawan; Medan — Nurul Fadhillah; Makassar — Bayu Pratama. Each recipient demonstrated excellence in client satisfaction, team collaboration, and operational efficiency.",
      "All recipients will receive a formal award certificate, a cash bonus of IDR 10,000,000, a commemorative gift set, and priority consideration in the next Internal Career Advancement Program.",
      "Congratulations to all winners and nominees! Your hard work and commitment inspire everyone at Carefast. We look forward to celebrating more achievements together in 2026.",
    ],
  },
]

// ── DETAIL VIEW ───────────────────────────────────────────────────────────────
function AnnouncementDetail({
  item,
  onBack,
}: {
  item: Announcement
  onBack: () => void
}) {
  const { T } = useTheme()
  return (
    <div
      className="flex flex-col h-full"
      style={{ background: T.bg, fontFamily: FJAK }}
    >
      {/* Hero banner */}
      <div className="relative flex-shrink-0" style={{ height: 220 }}>
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(145deg, ${item.color} 0%, ${item.color}CC 60%, ${item.color}88 100%)`,
          }}
        />
        {/* Abstract decorative circles */}
        <div
          className="absolute"
          style={{
            top: -30,
            right: -30,
            width: 160,
            height: 160,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: -20,
            left: -20,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        <div
          className="absolute"
          style={{
            top: 40,
            left: 40,
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center active:opacity-70 transition-all"
          style={{ background: "rgba(0,0,0,0.25)" }}
        >
          <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: "white" }} />
        </button>
        {/* Icon centered */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.18)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          >
            <item.Icon sx={{ fontSize: 40, color: "white" }} />
          </div>
        </div>
        {/* Category + date at bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
          <div className="flex items-center justify-between">
            <div
              className="px-3 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <span
                style={{
                  color: "white",
                  fontWeight: 800,
                  fontSize: 9,
                  letterSpacing: "0.07em",
                }}
              >
                {item.category.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <CalendarTodayRoundedIcon
                sx={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}
              />
              <span
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 10,
                  fontWeight: 600,
                }}
              >
                {item.date}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Title section */}
      <div
        className="px-5 py-4 flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <p
          style={{
            color: T.text,
            fontWeight: 900,
            fontSize: 18,
            fontFamily: FPOP,
            lineHeight: 1.3,
          }}
        >
          {item.title}
        </p>
        <p
          style={{
            color: item.color,
            fontWeight: 600,
            fontSize: 11,
            marginTop: 6,
          }}
        >
          {item.excerpt}
        </p>
      </div>

      {/* Body */}
      <div
        className="flex-1 overflow-y-auto px-5 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        {item.body.map((para, i) => (
          <p
            key={i}
            style={{
              color: T.text,
              fontSize: 13,
              lineHeight: 1.75,
              marginBottom: i < item.body.length - 1 ? 16 : 0,
            }}
          >
            {para}
          </p>
        ))}
        <div
          className="mt-6 pt-4"
          style={{ borderTop: `1px solid ${T.divider}` }}
        >
          <p style={{ color: T.textFaint, fontSize: 10, textAlign: "center" }}>
            Published by Carefast HR · {item.date}
          </p>
        </div>
        <div className="h-8" />
      </div>
    </div>
  )
}

// ── FEATURED CARD ─────────────────────────────────────────────────────────────
function FeaturedCard({
  item,
  onOpen,
}: {
  item: Announcement
  onOpen: () => void
}) {
  return (
    <button
      onClick={onOpen}
      className="w-full rounded-3xl overflow-hidden active:scale-[0.98] transition-all mb-3"
      style={{ boxShadow: `0 8px 24px ${item.color}35` }}
    >
      <div
        className="relative p-5"
        style={{
          background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}CC 100%)`,
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute"
          style={{
            top: -20,
            right: -20,
            width: 130,
            height: 130,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: -10,
            left: 60,
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        {/* Tag */}
        <div className="flex items-center justify-between mb-4">
          <div
            className="px-3 py-1 rounded-full flex items-center gap-1.5"
            style={{
              background: "rgba(255,255,255,0.22)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <item.Icon sx={{ fontSize: 10, color: "white" }} />
            <span
              style={{
                color: "white",
                fontWeight: 800,
                fontSize: 9,
                letterSpacing: "0.05em",
              }}
            >
              {item.category.toUpperCase()}
            </span>
          </div>
          <span
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: 9,
              fontWeight: 600,
            }}
          >
            {item.date}
          </span>
        </div>
        {/* Title */}
        <p
          style={{
            color: "white",
            fontWeight: 900,
            fontSize: 18,
            fontFamily: FPOP,
            lineHeight: 1.25,
            marginBottom: 8,
          }}
        >
          {item.title}
        </p>
        <p
          style={{
            color: "rgba(255,255,255,0.8)",
            fontSize: 11,
            lineHeight: 1.5,
            marginBottom: 16,
          }}
        >
          {item.excerpt}
        </p>
        {/* CTA */}
        <div
          className="flex items-center gap-1.5 px-4 py-2 rounded-2xl self-start w-fit"
          style={{ background: "rgba(255,255,255,0.95)" }}
        >
          <span style={{ color: item.color, fontWeight: 800, fontSize: 11 }}>
            Read Article
          </span>
          <ChevronRightRoundedIcon sx={{ fontSize: 14, color: item.color }} />
        </div>
      </div>
    </button>
  )
}

// ── REGULAR CARD ──────────────────────────────────────────────────────────────
function AnnouncementCard({
  item,
  onOpen,
}: {
  item: Announcement
  onOpen: () => void
}) {
  const { T } = useTheme()
  return (
    <button
      onClick={onOpen}
      className="w-full rounded-2xl overflow-hidden active:scale-[0.98] transition-all mb-3 flex items-stretch text-left"
      style={{
        background: T.card,
        border: `1px solid ${T.cardBorder}`,
        boxShadow: `0 2px 8px ${item.color}10`,
      }}
    >
      {/* Color bar */}
      <div className="w-1 flex-shrink-0" style={{ background: item.color }} />
      <div className="flex-1 p-3.5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${item.color}18` }}
            >
              <item.Icon sx={{ fontSize: 13, color: item.color }} />
            </div>
            <div
              className="px-2 py-0.5 rounded-full"
              style={{
                background: `${item.color}15`,
                border: `1px solid ${item.color}30`,
              }}
            >
              <span
                style={{
                  color: item.color,
                  fontWeight: 800,
                  fontSize: 8.5,
                  letterSpacing: "0.04em",
                }}
              >
                {item.category.toUpperCase()}
              </span>
            </div>
          </div>
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 600,
              flexShrink: 0,
              marginTop: 1,
            }}
          >
            {item.date}
          </span>
        </div>
        <p
          style={{
            color: T.text,
            fontWeight: 800,
            fontSize: 13,
            lineHeight: 1.3,
            marginBottom: 4,
          }}
        >
          {item.title}
        </p>
        <p
          style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.5 }}
          className="line-clamp-2"
        >
          {item.excerpt}
        </p>
        <div className="flex items-center gap-0.5 mt-2.5">
          <span style={{ color: item.color, fontWeight: 800, fontSize: 10 }}>
            Read More
          </span>
          <ChevronRightRoundedIcon sx={{ fontSize: 12, color: item.color }} />
        </div>
      </div>
    </button>
  )
}

// ── MAIN SCREEN ───────────────────────────────────────────────────────────────
export default function AnnouncementsScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const [sel, setSel] = useState<Announcement | null>(null)

  if (sel) {
    return <AnnouncementDetail item={sel} onBack={() => setSel(null)} />
  }

  const featured = ANNOUNCEMENTS.find((a) => a.featured)!
  const rest = ANNOUNCEMENTS.filter((a) => !a.featured)

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: T.bg, fontFamily: FJAK }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${ORANGE} 0%, #FBBF24 100%)`,
        }}
      >
        <BatikBand height={18} opacity={0.35} />
        <div className="flex items-center gap-3 px-4 pt-3 pb-4">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center active:opacity-70 transition-all flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.25)" }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: "white" }} />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <CampaignRoundedIcon sx={{ fontSize: 20, color: "white" }} />
            <div>
              <p
                style={{
                  color: "white",
                  fontWeight: 900,
                  fontSize: 16,
                  fontFamily: FPOP,
                  lineHeight: 1,
                }}
              >
                Announcements
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: 9.5,
                  fontWeight: 600,
                }}
              >
                {ANNOUNCEMENTS.length} announcements · Stay up to date
              </p>
            </div>
          </div>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.2)" }}
          >
            <span
              style={{
                color: "white",
                fontWeight: 900,
                fontSize: 12,
                fontFamily: FPOP,
              }}
            >
              {ANNOUNCEMENTS.length}
            </span>
          </div>
        </div>
      </div>

      {/* List */}
      <div
        className="flex-1 overflow-y-auto px-4 pt-4"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Featured */}
        <FeaturedCard item={featured} onOpen={() => setSel(featured)} />

        {/* Section header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="h-px flex-1" style={{ background: T.divider }} />
          <span
            style={{
              color: T.textFaint,
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: "0.06em",
            }}
          >
            ALL ANNOUNCEMENTS
          </span>
          <div className="h-px flex-1" style={{ background: T.divider }} />
        </div>

        {/* Regular items */}
        {rest.map((item) => (
          <AnnouncementCard
            key={item.id}
            item={item}
            onOpen={() => setSel(item)}
          />
        ))}

        <div className="h-6" />
      </div>
    </div>
  )
}
