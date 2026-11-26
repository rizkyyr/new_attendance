import { useState } from "react"
import { useTheme, ORANGE, BLUE, GREEN, RED, FPOP } from "./theme"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"

type VisitType = "rutin" | "meeting" | "sidak"
interface VisitRecord {
  id: number
  project: string
  cabang: string
  tanggal: string
  type: VisitType
  jamMasuk: string
  jamKeluar: string
  durasi: string
}

const VISIT_TYPE_CFG: Record<VisitType, {
  label: string
  color: string
  bg: string
  icon: string
  desc: string
}> = {
  rutin: {
    label: "Routine",
    color: GREEN,
    bg: `${GREEN}15`,
    icon: "🔄",
    desc: "Daily operational visit",
  },
  meeting: {
    label: "Meeting",
    color: BLUE,
    bg: `${BLUE}15`,
    icon: "🤝",
    desc: "Meeting with client / team",
  },
  sidak: {
    label: "Spot Check",
    color: ORANGE,
    bg: `${ORANGE}15`,
    icon: "⚡",
    desc: "Unannounced visit / inspection",
  },
}

const VISIT_DATA: VisitRecord[] = [
  {
    id: 1,
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-20",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 2,
    project: "Sequis Tower",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-19",
    type: "sidak",
    jamMasuk: "09:30",
    jamKeluar: "11:00",
    durasi: "1h 30m",
  },
  {
    id: 3,
    project: "Transmart Setiabudi Semarang",
    cabang: "Jawa Tengah (CF5)",
    tanggal: "2026-07-18",
    type: "meeting",
    jamMasuk: "10:00",
    jamKeluar: "12:00",
    durasi: "2h",
  },
  {
    id: 4,
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-17",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 5,
    project: "Ciputra World Jakarta Facade",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-16",
    type: "rutin",
    jamMasuk: "08:00",
    jamKeluar: "16:00",
    durasi: "8h",
  },
  {
    id: 6,
    project: "Piazza Grande - Summarecon",
    cabang: "Jawa Barat (CF2)",
    tanggal: "2026-07-15",
    type: "sidak",
    jamMasuk: "13:00",
    jamKeluar: "14:30",
    durasi: "1h 30m",
  },
  {
    id: 7,
    project: "Unilever Indonesia HO",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-14",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 8,
    project: "Transmart Setiabudi Semarang",
    cabang: "Jawa Tengah (CF5)",
    tanggal: "2026-07-13",
    type: "rutin",
    jamMasuk: "06:00",
    jamKeluar: "14:00",
    durasi: "8h",
  },
  {
    id: 9,
    project: "Sequis Tower",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-11",
    type: "meeting",
    jamMasuk: "09:00",
    jamKeluar: "11:30",
    durasi: "2h 30m",
  },
  {
    id: 10,
    project: "Jakarta Integrated Terminal",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-10",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 11,
    project: "Lippo Plaza Yogyakarta",
    cabang: "Jawa Tengah (CF5)",
    tanggal: "2026-07-09",
    type: "sidak",
    jamMasuk: "10:00",
    jamKeluar: "11:00",
    durasi: "1h",
  },
  {
    id: 12,
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-08",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 13,
    project: "Ciputra World Jakarta Facade",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-07",
    type: "meeting",
    jamMasuk: "14:00",
    jamKeluar: "16:00",
    durasi: "2h",
  },
  {
    id: 14,
    project: "Waterpark Lippo Cikarang",
    cabang: "Jawa Barat (CF2)",
    tanggal: "2026-07-06",
    type: "rutin",
    jamMasuk: "08:00",
    jamKeluar: "16:00",
    durasi: "8h",
  },
  {
    id: 15,
    project: "Transmart Setiabudi Semarang",
    cabang: "Jawa Tengah (CF5)",
    tanggal: "2026-07-04",
    type: "sidak",
    jamMasuk: "11:00",
    jamKeluar: "12:00",
    durasi: "1h",
  },
  {
    id: 16,
    project: "Unilever Indonesia HO",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-03",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 17,
    project: "Cibinong City Mall",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-02",
    type: "meeting",
    jamMasuk: "13:00",
    jamKeluar: "15:00",
    durasi: "2h",
  },
  {
    id: 18,
    project: "Jakarta Integrated Terminal",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-01",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
  {
    id: 19,
    project: "Ciputra World Jakarta Estate",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-01",
    type: "sidak",
    jamMasuk: "09:00",
    jamKeluar: "09:45",
    durasi: "45m",
  },
  {
    id: 20,
    project: "Sequis Tower",
    cabang: "Jakarta (CF1)",
    tanggal: "2026-07-20",
    type: "rutin",
    jamMasuk: "08:00",
    jamKeluar: "16:00",
    durasi: "8h",
  },
  {
    id: 21,
    project: "Cibinong City Mall 2",
    cabang: "Jawa Barat (CF2)",
    tanggal: "2026-07-13",
    type: "meeting",
    jamMasuk: "10:00",
    jamKeluar: "12:00",
    durasi: "2h",
  },
  {
    id: 22,
    project: "Piazza Grande - Summarecon",
    cabang: "Jawa Barat (CF2)",
    tanggal: "2026-07-10",
    type: "sidak",
    jamMasuk: "08:30",
    jamKeluar: "09:15",
    durasi: "45m",
  },
  {
    id: 23,
    project: "Lippo Plaza Yogyakarta",
    cabang: "Jawa Tengah (CF5)",
    tanggal: "2026-07-17",
    type: "rutin",
    jamMasuk: "06:00",
    jamKeluar: "14:00",
    durasi: "8h",
  },
  {
    id: 24,
    project: "Transmart Pekanbaru",
    cabang: "Sumatera (CF4)",
    tanggal: "2026-07-15",
    type: "rutin",
    jamMasuk: "07:00",
    jamKeluar: "15:00",
    durasi: "8h",
  },
]

function fmtDate(iso: string) {
  const [, m, d] = iso.split("-")
  return `${parseInt(d)} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][parseInt(m) - 1]}`
}

export default function AbsensiHistoriScreen({
  onClose,
}: {
  onClose: () => void
}) {
  const { T } = useTheme()
  const [filterType, setFilterType] = useState<VisitType | "semua">("semua")
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  const sorted = [...VISIT_DATA].sort((a, b) =>
    b.tanggal.localeCompare(a.tanggal),
  )
  const filtered =
    filterType === "semua"
      ? sorted
      : sorted.filter((v) => v.type === filterType)

  const totalProyek = new Set(VISIT_DATA.map((v) => v.project)).size
  const totalEntries = VISIT_DATA.length
  const countByType = (t: VisitType) =>
    VISIT_DATA.filter((v) => v.type === t).length

  const grouped: Record<string, VisitRecord[]> = {}
  filtered.forEach((v) => {
    if (!grouped[v.tanggal]) grouped[v.tanggal] = []
    grouped[v.tanggal].push(v)
  })
  const dateKeys = Object.keys(grouped).sort((a, b) => b.localeCompare(a))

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
        className="px-5 pt-4 pb-3 flex items-center gap-3 flex-shrink-0"
        style={{ borderBottom: `1px solid ${T.divider}` }}
      >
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
            Visit History
          </p>
          <p style={{ color: T.textFaint, fontSize: 10 }}>
            July 2026 · {totalEntries} visits
          </p>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Summary cards */}
        <div className="px-4 pt-4 pb-3">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div className="rounded-2xl p-3.5" style={card}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  marginBottom: 6,
                }}
              >
                TOTAL PROJECTS
              </p>
              <div className="flex items-baseline gap-1">
                <span
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 26,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {totalProyek}
                </span>
                <span style={{ color: T.textFaint, fontSize: 11 }}>
                  projects
                </span>
              </div>
              <p style={{ color: T.textFaint, fontSize: 10, marginTop: 2 }}>
                visited this month
              </p>
            </div>
            <div className="rounded-2xl p-3.5" style={card}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  marginBottom: 6,
                }}
              >
                TOTAL WORK DAYS
              </p>
              <div className="flex items-baseline gap-1">
                <span
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 26,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  20
                </span>
                <span style={{ color: T.textFaint, fontSize: 11 }}>days</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span style={{ color: BLUE, fontSize: 10, fontWeight: 700 }}>
                  250 hrs
                </span>
                <span style={{ color: T.textFaint, fontSize: 10 }}>
                  total time
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["rutin", "meeting", "sidak"] as VisitType[]).map((t) => {
              const cfg = VISIT_TYPE_CFG[t]
              return (
                <div
                  key={t}
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: cfg.bg,
                    border: `1px solid ${cfg.color}25`,
                  }}
                >
                  <span style={{ fontSize: 18 }}>{cfg.icon}</span>
                  <p
                    style={{
                      color: cfg.color,
                      fontWeight: 900,
                      fontSize: 18,
                      fontFamily: FPOP,
                      lineHeight: 1.1,
                    }}
                  >
                    {countByType(t)}
                  </p>
                  <p
                    style={{
                      color: cfg.color,
                      fontSize: 9,
                      fontWeight: 700,
                      marginTop: 1,
                    }}
                  >
                    {cfg.label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="px-4 mb-3">
          <div className="flex gap-2">
            {([
              { key: "semua", label: "All", color: T.textSub },
              { key: "rutin", label: "Routine", color: GREEN },
              { key: "meeting", label: "Meeting", color: BLUE },
              { key: "sidak", label: "Spot Check", color: ORANGE },
            ] as {
              key: VisitType | "semua"
              label: string
              color: string
            }[]).map((f) => (
              <button
                key={f.key}
                onClick={() => setFilterType(f.key)}
                className="flex-1 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
                style={
                  filterType === f.key
                    ? {
                        background:
                          f.key === "semua"
                            ? T.text
                            : f.key === "rutin"
                              ? GREEN
                              : f.key === "meeting"
                                ? BLUE
                                : ORANGE,
                        color: f.key === "semua" ? T.bg : "white",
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

        {/* Visit type legend */}
        <div className="px-4 mb-3">
          <div
            className="rounded-xl px-3 py-2.5 flex flex-col gap-2"
            style={{ background: T.inputBg }}
          >
            {(["rutin", "meeting", "sidak"] as VisitType[]).map((t) => {
              const cfg = VISIT_TYPE_CFG[t]
              return (
                <div key={t} className="flex items-center gap-2.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: cfg.bg }}
                  >
                    <span style={{ fontSize: 14 }}>{cfg.icon}</span>
                  </div>
                  <div>
                    <span
                      style={{
                        color: cfg.color,
                        fontWeight: 800,
                        fontSize: 11,
                      }}
                    >
                      {cfg.label}
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 10 }}>
                      {" — "}
                      {cfg.desc}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Timeline list */}
        <div className="px-4 pb-8">
          {dateKeys.map((date) => (
            <div key={date} className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="px-2.5 py-1 rounded-full"
                  style={{ background: T.inputBg }}
                >
                  <span
                    style={{ color: T.textSub, fontSize: 10, fontWeight: 800 }}
                  >
                    {fmtDate(date)}
                  </span>
                </div>
                <div
                  className="flex-1 h-px"
                  style={{ background: T.divider }}
                />
              </div>

              <div className="flex flex-col gap-2">
                {grouped[date].map((v) => {
                  const cfg = VISIT_TYPE_CFG[v.type]
                  return (
                    <div
                      key={v.id}
                      className="rounded-2xl overflow-hidden"
                      style={card}
                    >
                      <div
                        className="h-1 w-full"
                        style={{ background: cfg.color, opacity: 0.7 }}
                      />
                      <div className="p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p
                              style={{
                                color: T.text,
                                fontWeight: 800,
                                fontSize: 13,
                                fontFamily: FPOP,
                                lineHeight: 1.3,
                              }}
                            >
                              {v.project}
                            </p>
                            <p
                              style={{
                                color: T.textFaint,
                                fontSize: 10,
                                marginTop: 1,
                              }}
                            >
                              {v.cabang}
                            </p>
                          </div>
                          <div
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full flex-shrink-0"
                            style={{
                              background: cfg.bg,
                              border: `1px solid ${cfg.color}30`,
                            }}
                          >
                            <span style={{ fontSize: 11 }}>{cfg.icon}</span>
                            <span
                              style={{
                                color: cfg.color,
                                fontWeight: 800,
                                fontSize: 10,
                              }}
                            >
                              {cfg.label}
                            </span>
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-3 mt-2.5 pt-2.5"
                          style={{ borderTop: `1px solid ${T.divider}` }}
                        >
                          <div className="flex items-center gap-1.5">
                            <AccessTimeRoundedIcon
                              sx={{ fontSize: 13, color: T.textFaint }}
                            />
                            <span style={{ color: T.textSub, fontSize: 11 }}>
                              {v.jamMasuk}
                            </span>
                            <span style={{ color: T.textFaint, fontSize: 10 }}>
                              →
                            </span>
                            <span style={{ color: T.textSub, fontSize: 11 }}>
                              {v.jamKeluar}
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                            style={{ background: `${BLUE}12` }}
                          >
                            <span
                              style={{
                                color: BLUE,
                                fontWeight: 800,
                                fontSize: 11,
                              }}
                            >
                              {v.durasi}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
