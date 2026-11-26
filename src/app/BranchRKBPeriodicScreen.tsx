import { useState, useMemo } from "react"
import { ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"
import rkbFullData from "./data/rkb_full_data.json"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import SearchRoundedIcon from "@mui/icons-material/SearchRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import WarningRoundedIcon from "@mui/icons-material/WarningRounded"
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded"

// ── Types ─────────────────────────────────────────────────────────────────────
export interface BranchRkbSummaryItem {
  rank: number
  cabang: string
  totalProject: number
  projectMemilikiRkb: number
  pctProjectMemilikiRkb: number
  projectRealisasiRkb: number
  pctProjectRealisasi: number
  totalVolumeRkb: number
  totalRealisasiRkb: number
  totalNotRealisasi: number
  totalPlanning: number
  totalDiversion: number
  pctRealisasiVolume: number
  color: string
}

export interface ProjectOperationPic {
  name: string
  role: string
  raw: string
}

export interface ProjectRkbItem {
  id: string
  name: string
  kode: string
  cabang: string
  hasRkb: boolean
  totalRkb: number
  totalRealisasi: number
  totalNotRealisasi: number
  totalPlanning: number
  totalDiversion: number
  op1: ProjectOperationPic | null
  op2?: ProjectOperationPic | null
  op3?: ProjectOperationPic | null
  op4?: ProjectOperationPic | null
  op5?: ProjectOperationPic | null
  startProject?: string
  endProject?: string
}

const CABANG_COLOR_MAP: Record<string, string> = {
  JAKARTA: "#F97316",
  "JAWA BARAT": "#3B82F6",
  "JAWA TIMUR": "#8B5CF6",
  SUMATERA: "#14B8A6",
  "JAWA TENGAH": "#EAB308",
  BALI: "#10B981",
  KALIMANTAN: "#64748B",
  SULAWESI: "#64748B",
  MALUKU: "#64748B",
}

// ── Exported Data directly from Official Excel (rkb_full_data.json) ───────────
export const BRANCH_RKB_SUMMARY: BranchRkbSummaryItem[] =
  rkbFullData.summary.map((item) => ({
    ...item,
    color: CABANG_COLOR_MAP[item.cabang] ?? ORANGE,
  }))

export const NATIONAL_RKB_TOTAL = rkbFullData.national

export const PROJECTS_RKB_DIRECTORY: ProjectRkbItem[] =
  rkbFullData.projects as unknown as ProjectRkbItem[]

function waLink(name: string, project: ProjectRkbItem) {
  const cleanName = name.split(",")[0].trim()
  const text = encodeURIComponent(
    `Hello Mr./Ms. ${cleanName}, regarding the Periodic RKB monitoring for project *${project.name}* (Code: ${project.kode}) in ${project.cabang}. Current status: ${
      project.hasRkb ? `${project.totalRkb} RKB (${project.totalRealisasi.toLocaleString()} Realized)` : "No Periodic RKB"
    }. Please advise.`,
  )
  return `https://wa.me/?text=${text}`
}

export function getProjectOps(p: ProjectRkbItem) {
  const ops = [p.op1, p.op2, p.op3, p.op4, p.op5].filter(Boolean) as ProjectOperationPic[]
  const gmList = ops.filter((o) => o.role === "GM")
  const omList = ops.filter((o) => o.role === "OM")
  const fmList = ops.filter((o) => o.role === "FM")

  return {
    gm: gmList.length > 0 ? gmList.map((o) => o.name).join(", ") : null,
    om: omList.length > 0 ? omList.map((o) => o.name).join(", ") : null,
    fm: fmList.length > 0 ? fmList.map((o) => o.name).join(", ") : null,
    firstGm: gmList[0]?.name || null,
    firstOm: omList[0]?.name || null,
    firstFm: fmList[0]?.name || null,
  }
}

// ── Screen Component: Detail Rekapitulasi RKB & PIC Operation ────────────────
export default function BranchRKBPeriodicDetailScreen({
  initialBranch = "JAKARTA",
  onBack,
  T,
}: {
  initialBranch?: string
  onBack: () => void
  T: any
}) {
  const [selectedBranch, setSelectedBranch] = useState(
    initialBranch ? initialBranch.toUpperCase() : "JAKARTA",
  )
  const [filterType, setFilterType] = useState<"all" | "has_rkb" | "no_rkb">(
    "all",
  )
  const [searchQuery, setSearchQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(40)

  const branchesList = useMemo(
    () => ["ALL", ...BRANCH_RKB_SUMMARY.map((b) => b.cabang)],
    [],
  )

  const currentBranchStats = useMemo(() => {
    if (selectedBranch === "ALL") {
      return {
        cabang: "ALL BRANCHES (NATIONAL)",
        totalProject: NATIONAL_RKB_TOTAL.totalProject,
        projectMemilikiRkb: NATIONAL_RKB_TOTAL.projectMemilikiRkb,
        pctProjectMemilikiRkb: NATIONAL_RKB_TOTAL.pctProjectMemilikiRkb,
        projectBelumRkb:
          NATIONAL_RKB_TOTAL.totalProject -
          NATIONAL_RKB_TOTAL.projectMemilikiRkb,
        totalVolumeRkb: NATIONAL_RKB_TOTAL.totalVolumeRkb,
        totalRealisasiRkb: NATIONAL_RKB_TOTAL.totalRealisasiRkb,
        pctRealisasiVolume: NATIONAL_RKB_TOTAL.pctRealisasiVolume,
        color: ORANGE,
      }
    }
    const found = BRANCH_RKB_SUMMARY.find(
      (b) => b.cabang.toUpperCase() === selectedBranch.toUpperCase(),
    )
    if (found) {
      return {
        ...found,
        projectBelumRkb: found.totalProject - found.projectMemilikiRkb,
      }
    }
    return {
      cabang: selectedBranch,
      totalProject: 0,
      projectMemilikiRkb: 0,
      pctProjectMemilikiRkb: 0,
      projectBelumRkb: 0,
      totalVolumeRkb: 0,
      totalRealisasiRkb: 0,
      pctRealisasiVolume: 0,
      color: ORANGE,
    }
  }, [selectedBranch])

  const poolByBranch = useMemo(() => {
    return PROJECTS_RKB_DIRECTORY.filter((p) => {
      // Exclude projects with no GM, OM, or FM assigned
      const ops = [p.op1, p.op2, p.op3, p.op4, p.op5].filter(Boolean) as ProjectOperationPic[]
      const hasAnyOp = ops.some(
        (o) => o.role === "GM" || o.role === "OM" || o.role === "FM",
      )
      if (!hasAnyOp) return false

      return (
        selectedBranch === "ALL" ||
        p.cabang.toUpperCase() === selectedBranch.toUpperCase()
      )
    })
  }, [selectedBranch])

  const counts = useMemo(() => {
    return {
      all: poolByBranch.length,
      hasRkb: poolByBranch.filter((p) => p.hasRkb).length,
      noRkb: poolByBranch.filter((p) => !p.hasRkb).length,
    }
  }, [poolByBranch])

  const filteredProjects = useMemo(() => {
    return poolByBranch.filter((p) => {
      const matchFilter =
        filterType === "all"
          ? true
          : filterType === "has_rkb"
            ? p.hasRkb
            : !p.hasRkb
      if (!matchFilter) return false
      if (!searchQuery) return true
      const q = searchQuery.toLowerCase().trim()
      const ops = [p.op1, p.op2, p.op3, p.op4, p.op5].filter(Boolean) as ProjectOperationPic[]
      const opsMatch = ops.some(
        (op) =>
          op.name.toLowerCase().includes(q) ||
          op.role.toLowerCase().includes(q)
      )
      return (
        p.name.toLowerCase().includes(q) ||
        p.kode.toLowerCase().includes(q) ||
        p.cabang.toLowerCase().includes(q) ||
        opsMatch
      )
    })
  }, [poolByBranch, filterType, searchQuery])

  const displayedProjects = useMemo(() => {
    return filteredProjects.slice(0, visibleCount)
  }, [filteredProjects, visibleCount])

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
        <div className="px-4 pt-3 pb-2.5 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-all"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
          </button>
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: T.text,
                fontSize: 16,
                fontWeight: 900,
                fontFamily: FPOP,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Periodic RKB: {selectedBranch}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9.5 }}>
              Real Data · {counts.all} Projects with Operation PICs
            </p>
          </div>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${ORANGE}15`, border: `1px solid ${ORANGE}30` }}
          >
            <FactCheckRoundedIcon sx={{ fontSize: 18, color: ORANGE }} />
          </div>
        </div>

        {/* Horizontal Branch Selector Chips */}
        <div className="px-4 pb-3">
          <div
            className="flex gap-1.5 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {branchesList.map((br) => {
              const active = selectedBranch === br
              return (
                <button
                  key={br}
                  onClick={() => {
                    setSelectedBranch(br)
                    setVisibleCount(40)
                  }}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full transition-all"
                  style={
                    active
                      ? {
                          background: ORANGE,
                          color: "#FFFFFF",
                          fontWeight: 900,
                          fontSize: 9,
                          boxShadow: "0 2px 8px rgba(234, 88, 12, 0.3)",
                        }
                      : {
                          background: T.inputBg,
                          color: T.textSub,
                          fontWeight: 800,
                          fontSize: 9,
                          border: `1px solid ${T.cardBorder}`,
                        }
                  }
                >
                  {br}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div
        className="flex-1 overflow-y-auto px-4 py-3.5"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Executive Summary Card for Selected Branch */}
        <div
          className="rounded-2xl p-3.5 mb-3.5"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: currentBranchStats.color }}
              />
              <p
                style={{
                  color: T.text,
                  fontSize: 12.5,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                {currentBranchStats.cabang}
              </p>
            </div>
            <span
              className="px-2 py-0.5 rounded-full"
              style={{
                background: `${GREEN}15`,
                color: GREEN,
                fontSize: 8.5,
                fontWeight: 900,
              }}
            >
              {currentBranchStats.pctRealisasiVolume > 0
                ? `${currentBranchStats.pctRealisasiVolume}% Realized`
                : "0% Realized"}
            </span>
          </div>

          {/* 4 Stat Boxes */}
          <div className="grid grid-cols-2 gap-2 mb-2.5">
            {/* Box 1: Total Projects */}
            <div className="p-2.5 rounded-xl" style={{ background: T.inputBg }}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 7.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                Total Projects
              </p>
              <p
                style={{
                  color: T.text,
                  fontSize: 18,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginTop: 1,
                }}
              >
                {currentBranchStats.totalProject}
              </p>
              <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                Branch: {currentBranchStats.cabang}
              </p>
            </div>

            {/* Box 2: With Periodic RKB */}
            <div
              className="p-2.5 rounded-xl"
              style={{ background: `${GREEN}0E`, border: `1px solid ${GREEN}20` }}
            >
              <p
                style={{
                  color: GREEN,
                  fontSize: 7.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                With Periodic RKB
              </p>
              <p
                style={{
                  color: GREEN,
                  fontSize: 18,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginTop: 1,
                }}
              >
                {currentBranchStats.projectMemilikiRkb}
              </p>
              <p style={{ color: GREEN, fontSize: 7.5, fontWeight: 700 }}>
                {currentBranchStats.pctProjectMemilikiRkb}% of Total Projects
              </p>
            </div>

            {/* Box 3: Without Periodic RKB */}
            <div
              className="p-2.5 rounded-xl"
              style={{ background: `${RED}0C`, border: `1px solid ${RED}1C` }}
            >
              <p
                style={{
                  color: RED,
                  fontSize: 7.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                Without Periodic RKB
              </p>
              <p
                style={{
                  color: RED,
                  fontSize: 18,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginTop: 1,
                }}
              >
                {currentBranchStats.projectBelumRkb}
              </p>
              <p style={{ color: RED, fontSize: 7.5, fontWeight: 700 }}>
                Action Required · Needs RKB
              </p>
            </div>

            {/* Box 4: RKB Volume & Realization */}
            <div className="p-2.5 rounded-xl" style={{ background: T.inputBg }}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 7.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                RKB Volume & Realization
              </p>
              <p
                style={{
                  color: T.text,
                  fontSize: 13,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  marginTop: 2,
                }}
              >
                {currentBranchStats.totalRealisasiRkb.toLocaleString()}
              </p>
              <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                of {currentBranchStats.totalVolumeRkb.toLocaleString()} Volume
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="pt-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span style={{ color: T.textFaint, fontSize: 8 }}>
                Periodic RKB Ownership Rate:
              </span>
              <span style={{ color: GREEN, fontSize: 8.5, fontWeight: 900 }}>
                {currentBranchStats.pctProjectMemilikiRkb}%
              </span>
            </div>
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: T.inputBg }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${currentBranchStats.pctProjectMemilikiRkb}%`,
                  background: GREEN,
                }}
              />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1.5 mb-2.5">
          <button
            onClick={() => {
              setFilterType("all")
              setVisibleCount(40)
            }}
            className="flex-1 py-1.5 rounded-xl transition-all"
            style={
              filterType === "all"
                ? {
                    background: ORANGE,
                    color: "white",
                    fontWeight: 900,
                    fontSize: 9.5,
                  }
                : {
                    background: T.inputBg,
                    color: T.textFaint,
                    fontWeight: 800,
                    fontSize: 9.5,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            All ({counts.all})
          </button>
          <button
            onClick={() => {
              setFilterType("has_rkb")
              setVisibleCount(40)
            }}
            className="flex-1 py-1.5 rounded-xl transition-all"
            style={
              filterType === "has_rkb"
                ? {
                    background: GREEN,
                    color: "white",
                    fontWeight: 900,
                    fontSize: 9.5,
                  }
                : {
                    background: T.inputBg,
                    color: T.textFaint,
                    fontWeight: 800,
                    fontSize: 9.5,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            ✅ With RKB ({counts.hasRkb})
          </button>
          <button
            onClick={() => {
              setFilterType("no_rkb")
              setVisibleCount(40)
            }}
            className="flex-1 py-1.5 rounded-xl transition-all"
            style={
              filterType === "no_rkb"
                ? {
                    background: RED,
                    color: "white",
                    fontWeight: 900,
                    fontSize: 9.5,
                  }
                : {
                    background: T.inputBg,
                    color: T.textFaint,
                    fontWeight: 800,
                    fontSize: 9.5,
                    border: `1px solid ${T.cardBorder}`,
                  }
            }
          >
            ⚠️ No RKB ({counts.noRkb})
          </button>
        </div>

        {/* Search Bar */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl mb-3"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <SearchRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
          <input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setVisibleCount(40)
            }}
            placeholder="Search project, code, or Operation PIC..."
            className="flex-1 bg-transparent outline-none text-xs"
            style={{ color: T.text, fontFamily: FPOP }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-[10px] text-zinc-400 font-bold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Project Directory List Section */}
        <div className="pb-6">
          {displayedProjects.length === 0 ? (
          <div
            className="p-6 text-center rounded-2xl mb-6"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <p style={{ color: T.textFaint, fontSize: 11, fontWeight: 800 }}>
              No projects match the selected filter.
            </p>
          </div>
        ) : (
          <div
            className="rounded-2xl overflow-hidden mb-4"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {displayedProjects.map((p, idx) => {
              const { gm, om, fm, firstGm, firstOm, firstFm } = getProjectOps(p)
              const primaryPic = firstOm || firstGm || firstFm || null
              const isLast = idx === displayedProjects.length - 1

              return (
                <div
                  key={p.id}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors hover:bg-black/5"
                  style={{
                    borderBottom: !isLast ? `1px solid ${T.divider}` : "none",
                  }}
                >
                  <div className="flex-1 min-w-0">
                    {/* Line 1: Code · Branch · Status */}
                    <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                      <span
                        className="px-1 py-0.2 rounded text-[7px] font-mono font-bold"
                        style={{
                          background: T.inputBg,
                          color: T.textSub,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        {p.kode}
                      </span>
                      <span
                        className="px-1 py-0.2 rounded text-[7px] font-black uppercase"
                        style={{
                          background: `${ORANGE}14`,
                          color: ORANGE,
                        }}
                      >
                        {p.cabang}
                      </span>
                      {p.hasRkb ? (
                        <span
                          className="px-1 py-0.2 rounded text-[7px] font-black flex items-center gap-0.5"
                          style={{
                            background: `${GREEN}15`,
                            color: GREEN,
                          }}
                        >
                          <CheckCircleRoundedIcon sx={{ fontSize: 9 }} />
                          {p.totalRkb} RKB ({p.totalRealisasi.toLocaleString()} Realized)
                        </span>
                      ) : (
                        <span
                          className="px-1 py-0.2 rounded text-[7px] font-black flex items-center gap-0.5"
                          style={{
                            background: `${RED}14`,
                            color: RED,
                          }}
                        >
                          <WarningRoundedIcon sx={{ fontSize: 9 }} />
                          No Periodic RKB
                        </span>
                      )}
                    </div>

                    {/* Line 2: Project Name */}
                    <p
                      style={{
                        color: T.text,
                        fontSize: 11,
                        fontWeight: 900,
                        fontFamily: FPOP,
                        lineHeight: 1.25,
                      }}
                    >
                      {p.name}
                    </p>

                    {/* Line 3: PIC Operations Inline (GM, OM, FM) */}
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      {gm && (
                        <div className="flex items-center gap-1">
                          <span
                            className="text-[6.5px] font-black px-1 py-0.2 rounded"
                            style={{
                              background: `${PURPLE}18`,
                              color: PURPLE,
                            }}
                          >
                            GM
                          </span>
                          <span
                            style={{
                              color: T.text,
                              fontSize: 8.5,
                              fontWeight: 800,
                            }}
                          >
                            {gm}
                          </span>
                          {firstGm && (
                            <a
                              href={waLink(firstGm, p)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:text-emerald-700 active:scale-95"
                              title={`Chat GM: ${firstGm}`}
                            >
                              <WhatsAppIcon sx={{ fontSize: 10 }} />
                            </a>
                          )}
                        </div>
                      )}

                      {om && (
                        <div className="flex items-center gap-1">
                          <span
                            className="text-[6.5px] font-black px-1 py-0.2 rounded"
                            style={{
                              background: `${BLUE}18`,
                              color: BLUE,
                            }}
                          >
                            OM
                          </span>
                          <span
                            style={{
                              color: T.text,
                              fontSize: 8.5,
                              fontWeight: 800,
                            }}
                          >
                            {om}
                          </span>
                          {firstOm && (
                            <a
                              href={waLink(firstOm, p)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:text-emerald-700 active:scale-95"
                              title={`Chat OM: ${firstOm}`}
                            >
                              <WhatsAppIcon sx={{ fontSize: 10 }} />
                            </a>
                          )}
                        </div>
                      )}

                      {fm && (
                        <div className="flex items-center gap-1">
                          <span
                            className="text-[6.5px] font-black px-1 py-0.2 rounded"
                            style={{
                              background: `${TEAL}18`,
                              color: TEAL,
                            }}
                          >
                            FM
                          </span>
                          <span
                            style={{
                              color: T.text,
                              fontSize: 8.5,
                              fontWeight: 800,
                            }}
                          >
                            {fm}
                          </span>
                          {firstFm && (
                            <a
                              href={waLink(firstFm, p)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:text-emerald-700 active:scale-95"
                              title={`Chat FM: ${firstFm}`}
                            >
                              <WhatsAppIcon sx={{ fontSize: 10 }} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Quick Chat CTA button */}
                  {primaryPic && (
                    <a
                      href={waLink(primaryPic, p)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl active:scale-95 transition-all flex-shrink-0"
                      style={{
                        background: "#25D36615",
                        border: "1px solid #25D36630",
                        color: "#16A34A",
                      }}
                      title={`Chat ${primaryPic} via WhatsApp`}
                    >
                      <WhatsAppIcon sx={{ fontSize: 12 }} />
                      <span style={{ fontSize: 8, fontWeight: 900 }}>Chat</span>
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        )}

          {/* Load More Button */}
          {visibleCount < filteredProjects.length && (
            <div className="pt-2 text-center">
              <button
                onClick={() => setVisibleCount((prev) => prev + 50)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md active:scale-95 transition-all flex items-center gap-1.5 mx-auto"
                style={{ background: ORANGE, fontFamily: FPOP }}
              >
                <ExpandMoreRoundedIcon sx={{ fontSize: 16 }} />
                <span>
                  Show More (Showing {displayedProjects.length} of{" "}
                  {filteredProjects.length})
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
