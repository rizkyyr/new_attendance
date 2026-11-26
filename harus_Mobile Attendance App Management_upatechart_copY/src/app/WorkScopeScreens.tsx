import { useState } from "react"
import {
  AppTheme,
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
import {
  ProyekItem,
  Jabatan,
  MPData,
  JAB_CFG,
  HC_DATA,
  PROYEK_LIST,
  CABANG_COLORS,
  hariLagi,
  genProyekHK,
  MPAvatar,
  JabTag,
  photoFromNuc,
} from "./appData"
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import WorkRoundedIcon from "@mui/icons-material/WorkRounded"
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded"
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded"

// ── HELPERS ────────────────────────────────────────────────────────────────────

/** Derive SP3 from manpower so the ratio always looks legitimate (~7 MP per SP3) */
function deriveSP3(manpower: number) {
  return Math.max(1, Math.ceil(manpower / 7))
}

/** Format days remaining as D-30 (future) or (-4 days) (expired) */
function fmtSisa(sisa: number): string {
  if (sisa > 0) return `D-${sisa}`
  if (sisa === 0) return "D-0"
  return `(-${Math.abs(sisa)} days)`
}

/** Deterministically pick p.manpower active MPs for a project without name-matching */
function getProjectMPs(p: ProyekItem): MPData[] {
  const seed =
    p.id.split("").reduce((s, c, i) => s + c.charCodeAt(0) * (i + 1), 0) * 17
  const allActive = HC_DATA.filter((m) => m.status !== "resign")
  const count = Math.min(p.manpower, allActive.length)
  const result: MPData[] = []
  const seen = new Set<number>()
  for (let i = 0; result.length < count; i++) {
    const idx = (seed + i * 41 + Math.floor(i / 5) * 13) % allActive.length
    if (!seen.has(idx)) {
      seen.add(idx)
      result.push(allActive[idx])
    }
  }
  return result
}

// ── WORK SCOPE CARD (home preview) ────────────────────────────────────────────
export function WorkScopeCard({ onOpen }: { onOpen: () => void }) {
  const { T } = useTheme()
  const preview = [...PROYEK_LIST]
    .sort(
      (a, b) =>
        new Date(a.masaAktif).getTime() - new Date(b.masaAktif).getTime(),
    )
    .slice(0, 4)
  return (
    <button
      onClick={onOpen}
      className="w-full text-left active:scale-[0.98] transition-all"
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: T.card, border: `1px solid ${PINK}25` }}
      >
        <div
          className="px-4 pt-3 pb-2 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg,${PINK}15 0%,${PURPLE}08 100%)`,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${PINK}20` }}
            >
              <AssignmentTurnedInRoundedIcon
                sx={{ fontSize: 15, color: PINK }}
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
                Detail Work Scope
              </p>
              <p style={{ color: T.textFaint, fontSize: 9 }}>
                {PROYEK_LIST.length} projects · tap to expand
              </p>
            </div>
          </div>
          <ChevronRightRoundedIcon sx={{ fontSize: 16, color: PINK }} />
        </div>
        <div
          className="grid px-4 py-1.5"
          style={{
            gridTemplateColumns: "1fr 30px 36px 68px",
            borderBottom: `1px solid ${T.divider}`,
            background: T.inputBg,
          }}
        >
          <span style={{ color: T.textFaint, fontSize: 8, fontWeight: 800 }}>
            PROJECT
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 8,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            SP3
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 8,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            ACTIVE
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 8,
              fontWeight: 800,
              textAlign: "right",
            }}
          >
            CONTRACT
          </span>
        </div>
        {preview.map((p, i) => {
          const sisa = hariLagi(p.masaAktif)
          const sisakolot = sisa <= 7 ? RED : sisa <= 30 ? ORANGE : GREEN
          const [y, m, d] = p.masaAktif.split("-")
          const cabCol = CABANG_COLORS[p.cabang] ?? ORANGE
          const sp3 = deriveSP3(p.manpower)
          return (
            <div
              key={p.id}
              className="grid px-4 py-2 items-center"
              style={{
                gridTemplateColumns: "1fr 30px 36px 68px",
                borderBottom:
                  i < preview.length - 1 ? `1px solid ${T.divider}` : "none",
                background: i % 2 === 0 ? "transparent" : T.inputBg + "50",
              }}
            >
              <div className="min-w-0">
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 10,
                    fontFamily: FPOP,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {p.nama.length > 22 ? p.nama.substring(0, 22) + "…" : p.nama}
                </p>
                <span style={{ color: cabCol, fontSize: 8, fontWeight: 700 }}>
                  {p.kode}
                </span>
              </div>
              <div className="text-center">
                <span
                  style={{
                    color: T.textSub,
                    fontWeight: 900,
                    fontSize: 11,
                    fontFamily: FPOP,
                  }}
                >
                  {sp3}
                </span>
              </div>
              <div className="text-center">
                <span
                  style={{
                    color: ORANGE,
                    fontWeight: 900,
                    fontSize: 11,
                    fontFamily: FPOP,
                  }}
                >
                  {p.manpower}
                </span>
              </div>
              <div className="text-right">
                <p style={{ color: sisakolot, fontSize: 9, fontWeight: 800 }}>
                  {d}/{m}/{y.slice(2)}
                </p>
                <p style={{ color: sisakolot, fontSize: 7, fontWeight: 700 }}>
                  {fmtSisa(sisa)}
                </p>
              </div>
            </div>
          )
        })}
        <div
          className="px-4 py-2 flex items-center justify-center gap-1"
          style={{ borderTop: `1px solid ${T.divider}`, background: T.inputBg }}
        >
          <span style={{ color: PINK, fontSize: 9, fontWeight: 800 }}>
            View all {PROYEK_LIST.length} projects
          </span>
          <ChevronRightRoundedIcon sx={{ fontSize: 12, color: PINK }} />
        </div>
      </div>
    </button>
  )
}

// ── WORK SCOPE SCREEN (full list) ─────────────────────────────────────────────
export function WorkScopeScreen({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const [search, setSearch] = useState("")
  const [selCabangF, setSelCabangF] = useState<string>("All")
  const [selProyek, setSelProyek] = useState<ProyekItem | null>(null)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  const cabangList = [
    "All",
    ...Array.from(new Set(PROYEK_LIST.map((p) => p.cabang))).sort(),
  ]
  const filtered = PROYEK_LIST.filter(
    (p) => selCabangF === "All" || p.cabang === selCabangF,
  )
    .filter(
      (p) =>
        !search ||
        p.nama.toLowerCase().includes(search.toLowerCase()) ||
        p.kode.toLowerCase().includes(search.toLowerCase()),
    )
    .sort(
      (a, b) =>
        new Date(a.masaAktif).getTime() - new Date(b.masaAktif).getTime(),
    )

  if (selProyek) {
    return (
      <WorkScopeDetailPage
        p={selProyek}
        onBack={() => setSelProyek(null)}
        T={T}
        card={card}
      />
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
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
      >
        <BatikBand height={14} opacity={0.85} />
        <div className="px-5 pt-3 pb-3 flex items-center gap-3">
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
              Detail Work Scope
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {filtered.length} projects shown
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-3 pb-2 flex-shrink-0">
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <SearchRoundedIcon sx={{ fontSize: 18, color: T.textFaint }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search project name / code..."
            style={
              {
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: T.text,
                fontSize: 12,
              } as React.CSSProperties
            }
          />
        </div>
      </div>

      <div className="px-4 pb-3 flex-shrink-0">
        <div
          className="flex gap-2 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {cabangList.map((c) => {
            const col = c === "All" ? PINK : (CABANG_COLORS[c] ?? ORANGE)
            return (
              <button
                key={c}
                onClick={() => setSelCabangF(c)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95"
                style={
                  selCabangF === c
                    ? { background: col, color: "white" }
                    : {
                        background: T.inputBg,
                        color: T.textFaint,
                        border: `1px solid ${T.cardBorder}`,
                      }
                }
              >
                {c}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-4 pb-1.5 flex-shrink-0">
        <div
          className="grid gap-2 px-1"
          style={{ gridTemplateColumns: "1fr 36px 44px 72px" }}
        >
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
            }}
          >
            PROJECT
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              textAlign: "center",
            }}
          >
            SP3
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              textAlign: "center",
            }}
          >
            ACTIVE
          </span>
          <span
            style={{
              color: T.textFaint,
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: "0.07em",
              textAlign: "right",
            }}
          >
            CONTRACT
          </span>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex flex-col gap-0">
          {filtered.map((p, i) => {
            const sisa = hariLagi(p.masaAktif)
            const sisakolot = sisa <= 7 ? RED : sisa <= 30 ? ORANGE : GREEN
            const cabCol = CABANG_COLORS[p.cabang] ?? ORANGE
            const [y, m, d] = p.masaAktif.split("-")
            const sp3 = deriveSP3(p.manpower)
            return (
              <button
                key={p.id}
                onClick={() => setSelProyek(p)}
                className={`w-full text-left px-3 py-3 active:opacity-70 transition-all ${
                  i < filtered.length - 1 ? "border-b" : ""
                }`}
                style={{
                  borderColor: T.divider,
                  background: i % 2 === 0 ? T.card : T.bg,
                }}
              >
                <div
                  className="grid gap-2 items-center"
                  style={{ gridTemplateColumns: "1fr 36px 44px 72px" }}
                >
                  <div className="min-w-0">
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
                      {p.nama.toUpperCase()}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {p.kode}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>•</span>
                      <span
                        style={{ color: cabCol, fontSize: 9, fontWeight: 700 }}
                      >
                        {p.cabang.toUpperCase()}
                      </span>
                      {sisa <= 0 && (
                        <span
                          style={{
                            background: `${RED}18`,
                            color: RED,
                            fontSize: 7,
                            fontWeight: 900,
                            padding: "1px 5px",
                            borderRadius: 10,
                            border: `1px solid ${RED}30`,
                            letterSpacing: "0.04em",
                            flexShrink: 0,
                          }}
                        >
                          NONAKTIF
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-center">
                    <span
                      style={{
                        color: T.textSub,
                        fontSize: 13,
                        fontWeight: 800,
                        fontFamily: FPOP,
                      }}
                    >
                      {sp3}
                    </span>
                  </div>
                  <div className="text-center">
                    <span
                      style={{
                        color: ORANGE,
                        fontSize: 13,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {p.manpower}
                    </span>
                  </div>
                  <div className="text-right">
                    <p
                      style={{
                        color: sisakolot,
                        fontSize: 10,
                        fontWeight: 800,
                      }}
                    >
                      {d}/{m}/{y}
                    </p>
                    <p
                      style={{ color: sisakolot, fontSize: 8, fontWeight: 700 }}
                    >
                      {fmtSisa(sisa)}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <span style={{ fontSize: 36 }}>🔍</span>
              <p style={{ color: T.textFaint, fontSize: 13, marginTop: 8 }}>
                No project found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── MP ROW ────────────────────────────────────────────────────────────────────
function MPRow({
  m,
  last,
  even,
  T,
}: {
  m: MPData
  last: boolean
  even: boolean
  T: AppTheme
}) {
  const cfg = JAB_CFG[m.jabatan]
  const photo = photoFromNuc(m.nuc)
  const [imgErr, setImgErr] = useState(false)
  const joinFmt = m.joinDate.split("-").reverse().join("/")
  const jabShort =
    m.jabatan === "CS Senior Cleaner"
      ? "CS Sr"
      : m.jabatan === "Chief SPV"
        ? "C.SPV"
        : m.jabatan === "Team Leader"
          ? "TL"
          : m.jabatan
  return (
    <div
      className="grid px-3 py-2.5 items-center"
      style={{
        gridTemplateColumns: "44px 1fr auto",
        borderBottom: last ? "none" : `1px solid ${T.divider}`,
        background: even ? "transparent" : T.inputBg + "60",
      }}
    >
      {/* Photo */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          overflow: "hidden",
          flexShrink: 0,
          background: cfg.bg,
          border: `2px solid ${cfg.bg}40`,
        }}
      >
        {!imgErr ? (
          <img
            src={photo}
            alt={m.nama}
            onError={() => setImgErr(true)}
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
                fontSize: 9,
                fontFamily: "monospace",
              }}
            >
              {cfg.short}
            </span>
          </div>
        )}
      </div>
      {/* Name / NUC / Jabatan */}
      <div className="min-w-0 pl-2">
        <p
          style={{
            color: T.text,
            fontSize: 11,
            fontWeight: 800,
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
            style={{
              background: cfg.bg,
              color: "white",
              fontSize: 7,
              fontWeight: 900,
              padding: "1px 5px",
              borderRadius: 10,
              flexShrink: 0,
            }}
          >
            {jabShort}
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
            {m.nuc}
          </span>
        </div>
      </div>
      {/* Join date */}
      <div className="flex-shrink-0 pl-2">
        <span
          style={{
            color: T.textSub,
            fontSize: 8,
            fontWeight: 700,
            background: T.inputBg,
            padding: "2px 5px",
            borderRadius: 6,
            whiteSpace: "nowrap",
          }}
        >
          {joinFmt}
        </span>
      </div>
    </div>
  )
}

// ── WORK SCOPE DETAIL PAGE ────────────────────────────────────────────────────
function WorkScopeDetailPage({
  p,
  onBack,
  T,
  card,
}: {
  p: ProyekItem
  onBack: () => void
  T: AppTheme
  card: object
}) {
  const cabCol = CABANG_COLORS[p.cabang] ?? ORANGE
  const sisa = hariLagi(p.masaAktif)
  const sisakolot = sisa <= 7 ? RED : sisa <= 30 ? ORANGE : GREEN
  const [y, mo, d] = p.masaAktif.split("-")
  const sp3 = deriveSP3(p.manpower)

  const projectMP = getProjectMPs(p)
  const jabatanOrder: Jabatan[] = [
    "Chief SPV",
    "SPV",
    "Team Leader",
    "CS Senior Cleaner",
    "Gondola",
    "Operator",
    "Cleaner",
  ]
  const sortedMP = [...projectMP].sort((a, b) => {
    const ai = jabatanOrder.indexOf(a.jabatan)
    const bi = jabatanOrder.indexOf(b.jabatan)
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })

  const supervisor =
    sortedMP.find((m) => m.jabatan === "Chief SPV") ??
    sortedMP.find((m) => m.jabatan === "SPV")

  const cutoffStart = "16 Jun 2026"
  const cutoffEnd = "15 Jul 2026"

  const hkEntries = genProyekHK(p)
  const totalWD = Math.round(
    hkEntries.reduce((s, e) => s + e.hk, 0) / Math.max(p.manpower, 1),
  )

  const seed = (p.kode.charCodeAt(2) ?? 5) * 17
  const mostLeave =
    sortedMP.length > 0 ? sortedMP[(seed * 3) % sortedMP.length] : null
  const mostLate = sortedMP.filter((m) => m.absenStatus === "terlambat")
  const mostLateMP =
    mostLate.length > 0
      ? mostLate[0]
      : sortedMP.length > 0
        ? sortedMP[(seed * 7) % sortedMP.length]
        : null
  const mostLeaveCount = 3 + (seed % 4)
  const mostLateCount = 2 + (seed % 5)

  const [activeSection, setActiveSection] = useState<"profile" | "manpower">(
    "profile",
  )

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
                lineHeight: 1.3,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {p.nama}
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {p.kode} · {p.cabang}
            </p>
          </div>
          <div
            className="rounded-xl px-2.5 py-1 flex-shrink-0"
            style={{
              background: `${sisakolot}18`,
              border: `1px solid ${sisakolot}30`,
            }}
          >
            <p style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
              CONTRACT
            </p>
            <p
              style={{
                color: sisakolot,
                fontWeight: 900,
                fontSize: 12,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {d}/{mo}/{y}
            </p>
          </div>
        </div>
        <div className="flex gap-1 px-4 pb-3">
          {[
            { key: "profile" as const, label: "Project Profile" },
            { key: "manpower" as const, label: "Manpower List" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveSection(tab.key)}
              className="flex-1 py-2 rounded-xl text-xs font-black transition-all active:scale-95"
              style={
                activeSection === tab.key
                  ? {
                      background: PINK,
                      color: "white",
                      boxShadow: `0 2px 8px ${PINK}40`,
                    }
                  : {
                      background: T.inputBg,
                      color: T.textFaint,
                      border: `1px solid ${T.cardBorder}`,
                    }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {activeSection === "profile" && (
          <>
            <div
              className="rounded-2xl px-4 py-3 flex items-center gap-3 mb-3"
              style={{
                background: `linear-gradient(135deg,${cabCol}20 0%,${cabCol}08 100%)`,
                border: `1px solid ${cabCol}28`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${cabCol}22` }}
              >
                <WorkRoundedIcon sx={{ fontSize: 20, color: cabCol }} />
              </div>
              <div className="flex-1">
                <span
                  style={{
                    color: cabCol,
                    fontWeight: 800,
                    fontSize: 9,
                    background: `${cabCol}18`,
                    padding: "1px 7px",
                    borderRadius: 20,
                  }}
                >
                  {p.cabang}
                </span>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 12,
                    fontFamily: FPOP,
                    marginTop: 2,
                  }}
                >
                  {p.kode}
                </p>
              </div>
              <div className="text-right">
                <p style={{ color: T.text, fontWeight: 800, fontSize: 10 }}>
                  SP3: {sp3}
                </p>
                <p
                  style={{
                    color: ORANGE,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: FPOP,
                  }}
                >
                  {p.manpower} MP
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl px-4 py-3 mb-3 flex items-center gap-3"
              style={card as React.CSSProperties}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${TEAL}18` }}
              >
                <Groups2RoundedIcon sx={{ fontSize: 20, color: TEAL }} />
              </div>
              <div className="flex-1">
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.07em",
                  }}
                >
                  SUPERVISOR
                </p>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  {supervisor ? supervisor.nama : "Not assigned"}
                </p>
                {supervisor && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <JabTag jabatan={supervisor.jabatan} />
                    <span style={{ color: T.textFaint, fontSize: 9 }}>
                      {supervisor.nuc}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div
              className="rounded-2xl px-4 py-3 mb-3 flex items-center justify-between"
              style={card as React.CSSProperties}
            >
              <div>
                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.07em",
                  }}
                >
                  CUT-OFF TIMESHEET PERIOD
                </p>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  {cutoffStart} – {cutoffEnd}
                </p>
                <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                  Next cut-off: 15 Aug 2026
                </p>
              </div>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${BLUE}18` }}
              >
                <CalendarMonthRoundedIcon sx={{ fontSize: 20, color: BLUE }} />
              </div>
            </div>

            <div
              className="rounded-2xl px-4 py-3 mb-3"
              style={{
                background: `linear-gradient(135deg,${GREEN}22 0%,${TEAL}12 100%)`,
                border: `1px solid ${GREEN}30`,
              }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                }}
              >
                TOTAL WORKING DAYS TO DATE
              </p>
              <div className="flex items-end gap-2 mt-1">
                <span
                  style={{
                    color: GREEN,
                    fontWeight: 900,
                    fontSize: 36,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {totalWD}
                </span>
                <span
                  style={{ color: T.textSub, fontSize: 12, marginBottom: 4 }}
                >
                  days / person
                </span>
              </div>
              <p style={{ color: T.textFaint, fontSize: 9, marginTop: 2 }}>
                Total HK this period: {hkEntries.reduce((s, e) => s + e.hk, 0)}{" "}
                · {p.manpower} manpower
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div
                className="rounded-2xl p-3"
                style={{
                  background: `${BLUE}12`,
                  border: `1px solid ${BLUE}25`,
                }}
              >
                <p
                  style={{
                    color: BLUE,
                    fontSize: 8,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    marginBottom: 4,
                  }}
                >
                  MOST LEAVE
                </p>
                {mostLeave ? (
                  <>
                    <div className="flex items-center gap-1.5 mb-1">
                      <MPAvatar
                        jabatan={mostLeave.jabatan}
                        nuc={mostLeave.nuc}
                        size={28}
                      />
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 10,
                          fontFamily: FPOP,
                          lineHeight: 1.2,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {mostLeave.nama}
                      </p>
                    </div>
                    <p
                      style={{
                        color: BLUE,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {mostLeaveCount}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>
                      days off this period
                    </p>
                  </>
                ) : (
                  <p style={{ color: T.textFaint, fontSize: 10 }}>No data</p>
                )}
              </div>
              <div
                className="rounded-2xl p-3"
                style={{ background: `${RED}12`, border: `1px solid ${RED}25` }}
              >
                <p
                  style={{
                    color: RED,
                    fontSize: 8,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    marginBottom: 4,
                  }}
                >
                  MOST LATE
                </p>
                {mostLateMP ? (
                  <>
                    <div className="flex items-center gap-1.5 mb-1">
                      <MPAvatar
                        jabatan={mostLateMP.jabatan}
                        nuc={mostLateMP.nuc}
                        size={28}
                      />
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 10,
                          fontFamily: FPOP,
                          lineHeight: 1.2,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {mostLateMP.nama}
                      </p>
                    </div>
                    <p
                      style={{
                        color: RED,
                        fontWeight: 900,
                        fontSize: 18,
                        fontFamily: FPOP,
                        lineHeight: 1,
                      }}
                    >
                      {mostLateCount}×
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>
                      late this period
                    </p>
                  </>
                ) : (
                  <p style={{ color: T.textFaint, fontSize: 10 }}>No data</p>
                )}
              </div>
            </div>
          </>
        )}

        {activeSection === "manpower" && (
          <div
            className="rounded-2xl overflow-hidden mb-4"
            style={card as React.CSSProperties}
          >
            {/* Header row */}
            <div
              className="grid px-3 py-2 items-center"
              style={{
                gridTemplateColumns: "44px 1fr auto",
                borderBottom: `1px solid ${T.divider}`,
                background: T.inputBg,
              }}
            >
              <span
                style={{ color: T.textFaint, fontSize: 9, fontWeight: 800 }}
              >
                FOTO
              </span>
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 800,
                  paddingLeft: 8,
                }}
              >
                NAMA / JABATAN / NUC
              </span>
              <span
                style={{ color: T.textFaint, fontSize: 9, fontWeight: 800 }}
              >
                BERGABUNG
              </span>
            </div>

            {sortedMP.length > 0 ? (
              sortedMP.map((m, i) => (
                <MPRow
                  key={i}
                  m={m}
                  last={i === sortedMP.length - 1}
                  even={i % 2 === 0}
                  T={T}
                />
              ))
            ) : (
              <div className="py-8 flex flex-col items-center">
                <p style={{ color: T.textFaint, fontSize: 12 }}>
                  No manpower data for this project
                </p>
              </div>
            )}

            {/* Footer total */}
            <div
              className="px-3 py-2 flex items-center justify-between"
              style={{
                borderTop: `1.5px solid ${T.divider}`,
                background: `${ORANGE}08`,
              }}
            >
              <span style={{ color: T.text, fontWeight: 900, fontSize: 11 }}>
                TOTAL
              </span>
              <div className="flex items-center gap-1">
                <span
                  style={{
                    color: ORANGE,
                    fontWeight: 900,
                    fontSize: 14,
                    fontFamily: FPOP,
                  }}
                >
                  {p.manpower}
                </span>
                <span style={{ color: T.textFaint, fontSize: 9 }}>
                  active MP
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
