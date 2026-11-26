import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  useTheme,
  ORANGE,
  GREEN,
  RED,
  PURPLE,
  TEAL,
  PINK,
  BLUE,
  FPOP,
} from "./theme"
import { BatikBand } from "./shared"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded"
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"

type NotifCat = "approval" | "leave" | "ctalk" | "cftalk" | "newcomers" | "system"
export type NotifNavTarget = "leave" | "approval" | "ctalk" | "cftalk"

interface Notif {
  id: string
  cat: NotifCat
  title: string
  body: string
  time: string
  group: "today" | "yesterday" | "earlier"
  read: boolean
  icon: string
  color: string
  nav?: NotifNavTarget
  itemId?: string
  person?: string
}

const CAT_CFG: Record<NotifCat, { label: string; color: string }> = {
  approval: { label: "Approval", color: PURPLE },
  leave: { label: "Leave", color: PINK },
  ctalk: { label: "CTalk", color: RED },
  cftalk: { label: "CFtalk", color: ORANGE },
  newcomers: { label: "Newcomers", color: BLUE },
  system: { label: "System", color: TEAL },
}

const NOTIFS: Notif[] = [
  {
    id: "n01",
    cat: "leave",
    nav: "leave",
    itemId: "lv01",
    title: "New Leave Request",
    body: "Siti Aminah (Cleaner) submitted 3-day annual leave — 21–23 Jul 2026",
    person: "Siti Aminah",
    time: "Just now",
    group: "today",
    read: false,
    icon: "📋",
    color: ORANGE,
  },
  {
    id: "n16",
    cat: "newcomers",
    nav: "approval",
    title: "Manpower Request",
    body: "Budi Hartono (FM Jakarta) requested 3 new cleaners for Ciputra World — start Aug 2026",
    person: "Budi Hartono",
    time: "30m ago",
    group: "today",
    read: false,
    icon: "👤",
    color: BLUE,
  },
  {
    id: "n02",
    cat: "leave",
    nav: "leave",
    itemId: "lv03",
    title: "New Leave Request",
    body: "Fitri Handayani (Gondola) submitted 2-day personal leave — 22–23 Jul 2026",
    person: "Fitri Handayani",
    time: "12m ago",
    group: "today",
    read: false,
    icon: "📋",
    color: ORANGE,
  },
  {
    id: "n03",
    cat: "approval",
    nav: "approval",
    title: "BA Approved",
    body: "BA Sidak Operasional — Area Basement (The Papilion Kemang) has been approved",
    person: "Ratna Wulandari",
    time: "1h ago",
    group: "today",
    read: false,
    icon: "✅",
    color: GREEN,
  },
  {
    id: "n04",
    cat: "ctalk",
    nav: "ctalk",
    itemId: "CT-JKT-001",
    title: "New CTalk Report",
    body: "Dirty corridor complaint — Ciputra World Jakarta Estate reported by client. Needs follow-up.",
    person: "Ciputra World",
    time: "2h ago",
    group: "today",
    read: false,
    icon: "💬",
    color: RED,
  },
  {
    id: "n17",
    cat: "newcomers",
    title: "Newcomer Onboarding",
    body: "Rini Susanti joined as SPV Cleaning at Sequis Tower — Day 1 orientation completed",
    person: "Rini Susanti",
    time: "3h ago",
    group: "today",
    read: true,
    icon: "🎉",
    color: BLUE,
  },
  {
    id: "n06",
    cat: "approval",
    nav: "approval",
    title: "BA Submitted for Approval",
    body: "Ratna Wulandari submitted BA Pembayaran Juni 2026 — Sequis Tower",
    person: "Ratna Wulandari",
    time: "Yesterday 15:30",
    group: "yesterday",
    read: true,
    icon: "📄",
    color: ORANGE,
  },
  {
    id: "n07",
    cat: "leave",
    nav: "leave",
    itemId: "lv02",
    title: "Leave Approved",
    body: "Ahmad Ridwan's 2-day sick leave (19–20 Jul) approved by you",
    person: "Ahmad Ridwan",
    time: "Yesterday 11:00",
    group: "yesterday",
    read: true,
    icon: "✅",
    color: GREEN,
  },
  {
    id: "n08",
    cat: "approval",
    nav: "approval",
    title: "BA Rejection Processed",
    body: "BA Terminasi Kontrak Golf Residence rejected — contract renewal in progress",
    person: "Deni Kurniawan",
    time: "Yesterday 09:15",
    group: "yesterday",
    read: true,
    icon: "❌",
    color: RED,
  },
  {
    id: "n09",
    cat: "cftalk",
    nav: "cftalk",
    itemId: "CF-JKT-007",
    title: "CFtalk Response Needed",
    body: "Client feedback on Sequis Tower pool area awaiting your follow-up response",
    person: "Budi Santoso",
    time: "Yesterday 08:00",
    group: "yesterday",
    read: true,
    icon: "💬",
    color: ORANGE,
  },
  {
    id: "n18",
    cat: "newcomers",
    nav: "approval",
    title: "Manpower Request",
    body: "Hendra Kusuma (FM Jabar) requested 1 SPV and 2 operators for Waterpark Lippo Cikarang",
    person: "Hendra Kusuma",
    time: "14 Jul",
    group: "earlier",
    read: true,
    icon: "👤",
    color: BLUE,
  },
  {
    id: "n10",
    cat: "system",
    title: "Monthly Report Ready",
    body: "Rekap Periodik Juli 2026 compiled and ready for review",
    time: "18 Jul",
    group: "earlier",
    read: true,
    icon: "📊",
    color: PURPLE,
  },
  {
    id: "n11",
    cat: "approval",
    nav: "approval",
    title: "BA Mutasi Approved",
    body: "BA Mutasi SPV Unit Kemang → Fatmawati approved by management",
    person: "Fatmawati",
    time: "14 Jul",
    group: "earlier",
    read: true,
    icon: "✅",
    color: GREEN,
  },
  {
    id: "n12",
    cat: "leave",
    nav: "leave",
    itemId: "lv08",
    title: "Leave Request Rejected",
    body: "Agus Supriyono 7-day annual leave rejected — quota exceeded",
    person: "Agus Supriyono",
    time: "12 Jul",
    group: "earlier",
    read: true,
    icon: "❌",
    color: RED,
  },
  {
    id: "n13",
    cat: "system",
    title: "System Maintenance Done",
    body: "Carefast Operations maintenance complete — all features restored",
    time: "10 Jul",
    group: "earlier",
    read: true,
    icon: "⚙️",
    color: TEAL,
  },
  {
    id: "n15",
    cat: "cftalk",
    nav: "cftalk",
    itemId: "CF-JBR-003",
    title: "New CFtalk Report",
    body: "Lobby odor complaint at Waterpark Lippo Cikarang — submitted by FM. Unresolved for 2h.",
    person: "Toni Ramdani",
    time: "11 Jul",
    group: "earlier",
    read: true,
    icon: "💬",
    color: ORANGE,
  },
]

const FILTER_TABS: { key: NotifCat | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "approval", label: "Approval" },
  { key: "leave", label: "Leave" },
  { key: "newcomers", label: "Newcomers" },
  { key: "ctalk", label: "CTalk" },
  { key: "cftalk", label: "CFtalk" },
]

const GROUP_LABEL: Record<Notif["group"], string> = {
  today: "Today",
  yesterday: "Yesterday",
  earlier: "Earlier",
}

const NAV_HINT: Record<NotifNavTarget, string> = {
  leave: "Review leave request",
  approval: "Open for approval",
  ctalk: "View in CTalk",
  cftalk: "View in CFtalk",
}

export default function NotificationScreen({
  onClose,
  onNavigate,
}: {
  onClose: () => void
  onNavigate?: (target: NotifNavTarget, itemId?: string) => void
}) {
  const { T } = useTheme()
  const [notifs, setNotifs] = useState<Notif[]>(NOTIFS)
  const [filter, setFilter] = useState<NotifCat | "all">("all")
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const unread = notifs.filter((n) => !n.read).length

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  function closeSearch() {
    setSearchOpen(false)
    setSearchQuery("")
  }

  function markAllRead() {
    setNotifs((p) => p.map((n) => ({ ...n, read: true })))
  }

  function handleTap(n: Notif) {
    setNotifs((p) => p.map((x) => (x.id === n.id ? { ...x, read: true } : x)))
    if (n.nav && onNavigate) onNavigate(n.nav, n.itemId)
  }

  const q = searchQuery.toLowerCase().trim()
  const visible = notifs.filter((n) => {
    const matchCat = filter === "all" || n.cat === filter
    const matchQ =
      !q ||
      (n.person ?? "").toLowerCase().includes(q) ||
      n.title.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  const groups = (["today", "yesterday", "earlier"] as const)
    .map((g) => ({ g, items: visible.filter((n) => n.group === g) }))
    .filter(({ items }) => items.length > 0)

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
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />

        {/* Title row */}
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
              Notifications
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {unread > 0 ? `${unread} unread` : "All caught up"}
            </p>
          </div>

          {/* Search icon */}
          <button
            onClick={() => setSearchOpen((o) => !o)}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90"
            style={{
              background: searchOpen ? `${ORANGE}20` : T.inputBg,
              border: searchOpen
                ? `1px solid ${ORANGE}50`
                : "1px solid transparent",
            }}
          >
            <SearchRoundedIcon
              sx={{ fontSize: 19, color: searchOpen ? ORANGE : T.textSub }}
            />
          </button>

          {unread > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full active:scale-95 transition-all"
              style={{
                background: `${GREEN}15`,
                border: `1px solid ${GREEN}30`,
              }}
            >
              <DoneAllRoundedIcon sx={{ fontSize: 13, color: GREEN }} />
              <span style={{ color: GREEN, fontWeight: 800, fontSize: 10 }}>
                Mark all read
              </span>
            </button>
          )}
        </div>

        {/* Expandable search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div className="px-5 pb-3">
                <div
                  className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5"
                  style={{
                    background: T.inputBg,
                    border: `1.5px solid ${ORANGE}40`,
                  }}
                >
                  <SearchRoundedIcon
                    sx={{ fontSize: 16, color: ORANGE, flexShrink: 0 }}
                  />
                  <input
                    ref={inputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, title…"
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: T.text,
                      fontSize: 13,
                      fontFamily: FPOP,
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="flex-shrink-0"
                    >
                      <CloseRoundedIcon
                        sx={{ fontSize: 15, color: T.textFaint }}
                      />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter tabs */}
        <div className="px-5 pb-3">
          <div
            className="flex gap-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {FILTER_TABS.map((f) => {
              const active = filter === f.key
              const col =
                f.key === "all"
                  ? T.text
                  : (CAT_CFG[(f.key as NotifCat)]?.color ?? ORANGE)
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95"
                  style={
                    active
                      ? {
                          background: col,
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
              )
            })}
          </div>
        </div>
      </div>

      {/* ── List ── */}
      <div
        className="flex-1 overflow-y-auto pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Search result hint */}
        {searchOpen && q && (
          <div className="px-5 pt-3 pb-1 flex items-center gap-2">
            <span style={{ color: T.textFaint, fontSize: 10, fontWeight: 700 }}>
              {visible.length === 0
                ? `No results for "${searchQuery}"`
                : `${visible.length} result${
                    visible.length > 1 ? "s" : ""
                  } for "${searchQuery}"`}
            </span>
            {visible.length > 0 && (
              <div className="flex-1 h-px" style={{ background: T.divider }} />
            )}
          </div>
        )}

        {groups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <NotificationsRoundedIcon
              sx={{ fontSize: 48, color: T.textFaint, opacity: 0.3 }}
            />
            <p style={{ color: T.textFaint, fontSize: 13, marginTop: 12 }}>
              {q ? `No results for "${searchQuery}"` : "No notifications"}
            </p>
          </div>
        ) : (
          groups.map(({ g, items }) => (
            <div key={g}>
              <div className="flex items-center gap-3 px-5 pt-4 pb-2">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.07em",
                  }}
                >
                  {GROUP_LABEL[g].toUpperCase()}
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: T.divider }}
                />
              </div>
              <div className="px-4 flex flex-col gap-2">
                {items.map((n) => {
                  const catCfg = CAT_CFG[n.cat]
                  const hasNav = !!n.nav

                  // Highlight matched name in title row
                  const personMatch = q && n.person?.toLowerCase().includes(q)

                  return (
                    <button
                      key={n.id}
                      onClick={() => handleTap(n)}
                      className="w-full text-left rounded-2xl overflow-hidden active:scale-[0.98] transition-all"
                      style={{
                        background: T.card,
                        border: `1px solid ${
                          n.read ? T.cardBorder : n.color + "45"
                        }`,
                        boxShadow: n.read ? "none" : `0 0 0 1px ${n.color}18`,
                      }}
                    >
                      {!n.read && (
                        <div
                          style={{
                            height: 2.5,
                            background: n.color,
                            opacity: 0.85,
                          }}
                        />
                      )}
                      <div className="p-3.5 flex items-start gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `${n.color}15` }}
                        >
                          <span style={{ fontSize: 16 }}>{n.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <p
                              style={{
                                color: n.read ? T.textSub : T.text,
                                fontWeight: n.read ? 700 : 900,
                                fontSize: 12,
                                fontFamily: FPOP,
                              }}
                            >
                              {n.title}
                            </p>
                            {!n.read && (
                              <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ background: n.color }}
                              />
                            )}
                          </div>
                          {/* Person chip when search matches */}
                          {personMatch && n.person && (
                            <div className="flex items-center gap-1 mb-1">
                              <span
                                style={{
                                  background: `${n.color}18`,
                                  color: n.color,
                                  fontSize: 9,
                                  fontWeight: 800,
                                  padding: "1px 7px",
                                  borderRadius: 9,
                                }}
                              >
                                👤 {n.person}
                              </span>
                            </div>
                          )}
                          <p
                            style={{
                              color: T.textFaint,
                              fontSize: 10,
                              lineHeight: 1.5,
                              marginBottom: 4,
                            }}
                          >
                            {n.body}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                style={{
                                  background: `${catCfg.color}15`,
                                  color: catCfg.color,
                                  fontSize: 8,
                                  fontWeight: 800,
                                  padding: "1px 6px",
                                  borderRadius: 10,
                                }}
                              >
                                {catCfg.label.toUpperCase()}
                              </span>
                              <span style={{ color: T.textFaint, fontSize: 9 }}>
                                {n.time}
                              </span>
                            </div>
                            {hasNav && (
                              <div className="flex items-center gap-0.5 flex-shrink-0">
                                <span
                                  style={{
                                    color: n.color,
                                    fontSize: 8,
                                    fontWeight: 700,
                                  }}
                                >
                                  {NAV_HINT[n.nav!]}
                                </span>
                                <ChevronRightRoundedIcon
                                  sx={{ fontSize: 12, color: n.color }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
