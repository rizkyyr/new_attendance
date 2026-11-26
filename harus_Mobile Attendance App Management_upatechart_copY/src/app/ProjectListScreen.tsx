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
import {
  ProyekItem,
  PropertyType,
  Jabatan,
  HC_DATA,
  HC_CABANG,
  PROYEK_LIST,
  CABANG_COLORS,
} from "./appData"
import { AttendancePhotoScreen } from "./AttendanceScreen"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded"
import CheckRoundedIcon from "@mui/icons-material/CheckRounded"

const PROPERTY_TYPES: PropertyType[] = [
  "BANK / FINANCIAL SECTOR",
  "BUMN / GOVERNMENT",
  "HOSPITAL",
  "HOTEL, APARTMENT & RESIDENCE",
  "INDUSTRY / MANUFACTURING",
  "MALL / SHOPPING CENTER",
  "OFFICE / HIGH RISE BUILDING",
  "OTHER",
  "UNIVERSITY / SCHOOL",
]

export default function ProyekListScreen({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const [search, setSearch] = useState("")
  const [selCabangF, setSelCabangF] = useState<string>("All")
  const [selPropType, setSelPropType] = useState<PropertyType | null>(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [selProyek, setSelProyek] = useState<ProyekItem | null>(null)

  const cabangList = [
    "All",
    ...Array.from(new Set(PROYEK_LIST.map((p) => p.cabang))).sort(),
  ]
  const filtered = PROYEK_LIST.filter(
    (p) => selCabangF === "All" || p.cabang === selCabangF,
  )
    .filter((p) => !selPropType || p.propertyType === selPropType)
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
      <AttendancePhotoScreen p={selProyek} onBack={() => setSelProyek(null)} />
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
              Project List
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              {filtered.length} projects
            </p>
          </div>
        </div>
      </div>

      {/* National Composition Chart — only when "All" is selected */}
      {selCabangF === "All" &&
        (() => {
          const jabatanKeys: Jabatan[] = [
            "Cleaner",
            "CS Senior Cleaner",
            "Team Leader",
            "SPV",
            "Chief SPV",
            "Gondola",
            "Operator",
          ]
          const jabColors: Record<string, string> = {
            Cleaner: ORANGE,
            "CS Senior Cleaner": "#F59E0B",
            "Team Leader": PURPLE,
            SPV: TEAL,
            "Chief SPV": RED,
            Gondola: BLUE,
            Operator: GREEN,
          }
          const nasionalComp = jabatanKeys.map((j) => ({
            name:
              j === "CS Senior Cleaner"
                ? "CS Sr"
                : j === "Chief SPV"
                  ? "C.SPV"
                  : j === "Team Leader"
                    ? "TL"
                    : j,
            total: HC_DATA.filter(
              (m) => m.jabatan === j && m.status !== "resign",
            ).length,
            color: jabColors[j],
          }))
          const cabangComp = HC_CABANG.map((cab) => {
            const list = HC_DATA.filter(
              (m) => m.cabang === cab && m.status !== "resign",
            )
            return {
              name: cab.replace("Jawa ", "J."),
              total: list.length,
              color: CABANG_COLORS[cab] ?? ORANGE,
            }
          })
          return (
            <div className="px-4 pt-3 pb-2">
              <div
                className="rounded-2xl overflow-hidden mb-2"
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
                    National Manpower Composition
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    Total{" "}
                    {HC_DATA.filter(
                      (m) => m.status !== "resign",
                    ).length.toLocaleString()}{" "}
                    active MP
                  </p>
                </div>
                <div className="px-3 pb-2 pt-1">
                  {(() => {
                    const svgW = 320,
                      svgH = 120,
                      padL = 32,
                      padB = 18,
                      padT = 16,
                      padR = 6
                    const iW = svgW - padL - padR,
                      iH = svgH - padT - padB
                    const maxV = Math.max(
                      ...nasionalComp.map((d) => d.total),
                      1,
                    )
                    const gW = iW / nasionalComp.length
                    const bw = Math.min(26, gW * 0.55)
                    const yTicks = [0, Math.round(maxV * 0.5), maxV]
                    return (
                      <svg
                        viewBox={`0 0 ${svgW} ${svgH}`}
                        width="100%"
                        style={{ display: "block" }}
                      >
                        {yTicks.map((v, i) => {
                          const y = padT + iH - (v / maxV) * iH
                          return (
                            <g key={`yt-${i}`}>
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
                                {v.toLocaleString()}
                              </text>
                            </g>
                          )
                        })}
                        {nasionalComp.map((d, i) => {
                          const cx = padL + i * gW + gW / 2
                          const bh = Math.max((d.total / maxV) * iH, 2)
                          const bx = cx - bw / 2,
                            by = padT + iH - bh
                          return (
                            <g key={`b-${i}`}>
                              <rect
                                x={bx}
                                y={by}
                                width={bw}
                                height={bh}
                                rx={3}
                                fill={d.color}
                              />
                              <text
                                x={cx}
                                y={by - 3}
                                textAnchor="middle"
                                fontSize={8}
                                fontWeight={700}
                                fill={d.color}
                              >
                                {d.total}
                              </text>
                              <text
                                x={cx}
                                y={svgH - 2}
                                textAnchor="middle"
                                fontSize={7}
                                fill={T.textFaint}
                              >
                                {d.name}
                              </text>
                            </g>
                          )
                        })}
                        <line
                          x1={padL}
                          y1={padT + iH}
                          x2={svgW - padR}
                          y2={padT + iH}
                          stroke={T.divider}
                          strokeWidth={1}
                        />
                      </svg>
                    )
                  })()}
                </div>
                <div
                  className="px-4 pb-3"
                  style={{ borderTop: `1px solid ${T.divider}` }}
                >
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9,
                      fontWeight: 700,
                      marginTop: 8,
                      marginBottom: 6,
                    }}
                  >
                    BY BRANCH
                  </p>
                  {(() => {
                    const maxCab = Math.max(
                      ...cabangComp.map((c) => c.total),
                      1,
                    )
                    return (
                      <div className="flex flex-col gap-1.5">
                        {cabangComp.map((c) => (
                          <div key={c.name} className="flex items-center gap-2">
                            <span
                              style={{
                                color: c.color,
                                fontWeight: 800,
                                fontSize: 10,
                                width: 52,
                                flexShrink: 0,
                              }}
                            >
                              {c.name}
                            </span>
                            <div
                              className="flex-1 rounded-full overflow-hidden"
                              style={{ height: 6, background: T.trackColor }}
                            >
                              <div
                                style={{
                                  width: `${Math.round((c.total / maxCab) * 100)}%`,
                                  height: "100%",
                                  background: c.color,
                                  borderRadius: 9999,
                                }}
                              />
                            </div>
                            <span
                              style={{
                                color: T.text,
                                fontSize: 9,
                                fontWeight: 800,
                                width: 36,
                                textAlign: "right",
                                flexShrink: 0,
                              }}
                            >
                              {c.total.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )
                  })()}
                </div>
              </div>
            </div>
          )
        })()}

      {/* Cabang composition when cabang is selected */}
      {selCabangF !== "All" &&
        (() => {
          const cabList = HC_DATA.filter(
            (m) => m.cabang === selCabangF && m.status !== "resign",
          )
          const jabatanKeys: Jabatan[] = [
            "Cleaner",
            "CS Senior Cleaner",
            "Team Leader",
            "SPV",
            "Chief SPV",
            "Gondola",
            "Operator",
          ]
          const jabColors: Record<string, string> = {
            Cleaner: ORANGE,
            "CS Senior Cleaner": "#F59E0B",
            "Team Leader": PURPLE,
            SPV: TEAL,
            "Chief SPV": RED,
            Gondola: BLUE,
            Operator: GREEN,
          }
          const compData = jabatanKeys
            .map((j) => ({
              name:
                j === "CS Senior Cleaner"
                  ? "CS Sr"
                  : j === "Chief SPV"
                    ? "C.SPV"
                    : j === "Team Leader"
                      ? "TL"
                      : j,
              total: cabList.filter((m) => m.jabatan === j).length,
              color: jabColors[j],
              fullName: j,
            }))
            .filter((d) => d.total > 0)
          return (
            <div className="px-4 pt-3 pb-2">
              <div
                className="rounded-2xl overflow-hidden mb-2"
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
                    Manpower Composition · {selCabangF}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>
                    {cabList.length.toLocaleString()} active MP
                  </p>
                </div>
                <div className="px-3 pb-2 pt-1">
                  {(() => {
                    const svgW = 320,
                      svgH = 120,
                      padL = 32,
                      padB = 18,
                      padT = 16,
                      padR = 6
                    const iW = svgW - padL - padR,
                      iH = svgH - padT - padB
                    const maxV = Math.max(...compData.map((d) => d.total), 1)
                    const gW = iW / compData.length
                    const bw = Math.min(30, gW * 0.6)
                    const yTicks = [0, Math.round(maxV * 0.5), maxV]
                    return (
                      <svg
                        viewBox={`0 0 ${svgW} ${svgH}`}
                        width="100%"
                        style={{ display: "block" }}
                      >
                        {yTicks.map((v, i) => {
                          const y = padT + iH - (v / maxV) * iH
                          return (
                            <g key={`yt-${i}`}>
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
                                {v.toLocaleString()}
                              </text>
                            </g>
                          )
                        })}
                        {compData.map((d, i) => {
                          const cx = padL + i * gW + gW / 2
                          const bh = Math.max((d.total / maxV) * iH, 2)
                          const bx = cx - bw / 2,
                            by = padT + iH - bh
                          return (
                            <g key={`bc-${i}`}>
                              <rect
                                x={bx}
                                y={by}
                                width={bw}
                                height={bh}
                                rx={3}
                                fill={d.color}
                              />
                              <text
                                x={cx}
                                y={by - 3}
                                textAnchor="middle"
                                fontSize={8}
                                fontWeight={700}
                                fill={d.color}
                              >
                                {d.total}
                              </text>
                              <text
                                x={cx}
                                y={svgH - 2}
                                textAnchor="middle"
                                fontSize={7}
                                fill={T.textFaint}
                              >
                                {d.name}
                              </text>
                            </g>
                          )
                        })}
                        <line
                          x1={padL}
                          y1={padT + iH}
                          x2={svgW - padR}
                          y2={padT + iH}
                          stroke={T.divider}
                          strokeWidth={1}
                        />
                      </svg>
                    )
                  })()}
                </div>
              </div>
            </div>
          )
        })()}

      {/* Search + Filter */}
      <div className="px-4 pt-2 pb-2 flex-shrink-0 relative">
        <div className="flex items-center gap-2">
          {/* Filter funnel button */}
          <button
            onClick={() => setFilterOpen((o) => !o)}
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 active:scale-95 transition-all"
            style={{ background: selPropType ? ORANGE : `${ORANGE}15` }}
          >
            <FilterListRoundedIcon
              sx={{ fontSize: 20, color: selPropType ? "white" : ORANGE }}
            />
          </button>
          {/* Search input */}
          <div
            className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl"
            style={{
              background: T.inputBg,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama / kode project..."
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

        {/* Active filter badge */}
        {selPropType && (
          <button
            onClick={() => setSelPropType(null)}
            className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full active:scale-95"
            style={{
              background: `${ORANGE}15`,
              border: `1px solid ${ORANGE}30`,
            }}
          >
            <span style={{ color: ORANGE, fontSize: 10, fontWeight: 700 }}>
              {selPropType}
            </span>
            <span style={{ color: ORANGE, fontSize: 11, fontWeight: 900 }}>
              ×
            </span>
          </button>
        )}

        {/* Dropdown */}
        {filterOpen && (
          <div
            className="absolute left-4 right-4 top-12 z-50 rounded-2xl overflow-hidden shadow-xl"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <button
              onClick={() => {
                setSelPropType(null)
                setFilterOpen(false)
              }}
              className="w-full flex items-center justify-between px-5 py-4 active:opacity-60"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <span
                style={{
                  color: !selPropType ? ORANGE : T.text,
                  fontWeight: !selPropType ? 800 : 500,
                  fontSize: 14,
                }}
              >
                Semua Property Type
              </span>
              {!selPropType && (
                <CheckRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
              )}
            </button>
            {PROPERTY_TYPES.map((pt) => (
              <button
                key={pt}
                onClick={() => {
                  setSelPropType(pt)
                  setFilterOpen(false)
                }}
                className="w-full flex items-center justify-between px-5 py-4 active:opacity-60"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <span
                  style={{
                    color: selPropType === pt ? ORANGE : T.text,
                    fontWeight: selPropType === pt ? 800 : 500,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: "0.02em",
                  }}
                >
                  {pt}
                </span>
                {selPropType === pt && (
                  <CheckRoundedIcon sx={{ fontSize: 16, color: ORANGE }} />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tap outside to close filter */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setFilterOpen(false)}
        />
      )}

      {/* Branch filter */}
      <div className="px-4 pb-2 flex-shrink-0">
        <div
          className="flex gap-2 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {cabangList.map((c) => {
            const col = c === "All" ? ORANGE : (CABANG_COLORS[c] ?? ORANGE)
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

      {/* Column headers */}
      <div className="px-4 pb-1.5 flex-shrink-0">
        <div
          className="grid gap-2 px-1"
          style={{ gridTemplateColumns: "1fr 80px" }}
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
              textAlign: "right",
            }}
          >
            MANPOWER
          </span>
        </div>
      </div>

      {/* List */}
      <div
        className="flex-1 overflow-y-auto px-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex flex-col gap-0">
          {filtered.map((p, i) => {
            const cabCol = CABANG_COLORS[p.cabang] ?? ORANGE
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
                  style={{ gridTemplateColumns: "1fr 80px" }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <p
                        style={{
                          color: T.text,
                          fontWeight: 800,
                          fontSize: 12,
                          fontFamily: FPOP,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          minWidth: 0,
                          flex: 1,
                        }}
                      >
                        {p.nama.toUpperCase()}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {p.kode}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>•</span>
                      <span
                        style={{ color: cabCol, fontSize: 9, fontWeight: 700 }}
                      >
                        {p.cabang.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      style={{
                        color: ORANGE,
                        fontWeight: 900,
                        fontSize: 14,
                        fontFamily: FPOP,
                      }}
                    >
                      {p.manpower}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 8 }}>active MP</p>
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
