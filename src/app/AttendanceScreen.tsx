import { useState } from "react"
import { useTheme, ORANGE, BLUE, GREEN, RED, PURPLE, FPOP } from "./theme"
import { BatikBand } from "./shared"
import {
  ProyekItem,
  MPData,
  JAB_CFG,
  HC_DATA,
  CABANG_COLORS,
  photoFromNuc,
} from "./appData"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded"

const SHIFT_CFG = {
  pagi: {
    label: "Morning Shift",
    hours: "06:00 – 14:00",
    startH: 6,
    color: ORANGE,
    icon: "☀️",
  },
  siang: {
    label: "Afternoon Shift",
    hours: "14:00 – 22:00",
    startH: 14,
    color: BLUE,
    icon: "🌤",
  },
  malam: {
    label: "Night Shift",
    hours: "22:00 – 06:00",
    startH: 22,
    color: PURPLE,
    icon: "🌙",
  },
} as const

const DATE_STRIP = [
  { d: 14, label: "14", day: "Mon" },
  { d: 15, label: "15", day: "Tue" },
  { d: 16, label: "16", day: "Wed" },
  { d: 17, label: "17", day: "Thu" },
  { d: 18, label: "18", day: "Fri" },
  { d: 19, label: "19", day: "Sat" },
  { d: 20, label: "20", day: "Sun" },
]

function timeDeltaStr(
  checkIn: string,
  startH: number,
): { text: string; color: string } {
  const [h, m] = checkIn.split(":").map(Number)
  const delta = (h - startH) * 60 + m
  if (delta <= 0) return { text: `${Math.abs(delta)} min early`, color: GREEN }
  return { text: `${delta} min late`, color: RED }
}

export function AttendancePhotoScreen({
  p,
  onBack,
}: {
  p: ProyekItem
  onBack: () => void
}) {
  const { T } = useTheme()
  const [selDate, setSelDate] = useState(20)
  const [detailMP, setDetailMP] = useState<MPData | null>(null)

  const cabCol = CABANG_COLORS[p.cabang] ?? ORANGE
  const projectMP = HC_DATA.filter(
    (m) => m.project === p.nama && m.status !== "resign",
  )

  const dateSeed = p.kode.charCodeAt(0) * 7 + selDate * 13
  const izinSet = new Set(
    projectMP
      .map((_, i) => i)
      .filter((i) => (dateSeed + i * 11) % 9 === 0)
      .slice(0, Math.max(1, Math.round(projectMP.length * 0.06))),
  )

  const pagiMP = projectMP.filter(
    (m) => m.shift === "pagi" && !izinSet.has(projectMP.indexOf(m)),
  )
  const siangMP = projectMP.filter(
    (m) => m.shift === "siang" && !izinSet.has(projectMP.indexOf(m)),
  )
  const malamMP = projectMP.filter(
    (m) => m.shift === "malam" && !izinSet.has(projectMP.indexOf(m)),
  )
  const izinMP = projectMP.filter((_, i) => izinSet.has(i))

  const countPresent = projectMP.filter(
    (m, i) => !izinSet.has(i) && m.absenStatus === "hadir",
  ).length
  const countLate = projectMP.filter(
    (m, i) => !izinSet.has(i) && m.absenStatus === "terlambat",
  ).length
  const countAbsent = projectMP.filter(
    (m, i) => !izinSet.has(i) && m.absenStatus === "belum",
  ).length
  const countIzin = izinMP.length

  if (detailMP) {
    const shiftKey = (detailMP.shift ?? "pagi") as "pagi" | "siang" | "malam"
    const cfg = SHIFT_CFG[shiftKey]
    const jabCfg = JAB_CFG[detailMP.jabatan]
    const delta = detailMP.checkInTime
      ? timeDeltaStr(detailMP.checkInTime, cfg.startH)
      : null
    const photo = photoFromNuc(detailMP.nuc)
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
              onClick={() => setDetailMP(null)}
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
                  fontSize: 15,
                  fontFamily: FPOP,
                }}
              >
                {detailMP.nama}
              </p>
              <p style={{ color: T.textFaint, fontSize: 10 }}>
                {detailMP.nuc} · {detailMP.jabatan}
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
          style={{ scrollbarWidth: "none" }}
        >
          <div
            className="rounded-2xl overflow-hidden mb-4 relative"
            style={{
              aspectRatio: "3/4",
              background: T.card,
              border: `1px solid ${T.cardBorder}`,
            }}
          >
            <img
              src={photo}
              alt="Attendance selfie"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
            <div
              style={{ position: "absolute", bottom: 12, left: 12, right: 12 }}
            >
              <div
                className="px-3 py-2 rounded-xl flex items-center gap-2"
                style={{
                  background: "rgba(0,0,0,0.65)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background:
                      detailMP.absenStatus === "hadir"
                        ? GREEN
                        : detailMP.absenStatus === "terlambat"
                          ? ORANGE
                          : RED,
                  }}
                />
                <span
                  style={{
                    color: "white",
                    fontWeight: 900,
                    fontSize: 12,
                    fontFamily: FPOP,
                  }}
                >
                  {detailMP.absenStatus === "hadir"
                    ? "Present"
                    : detailMP.absenStatus === "terlambat"
                      ? "Late"
                      : "Not yet"}
                </span>
                {detailMP.checkInTime && (
                  <span
                    style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}
                  >
                    · {detailMP.checkInTime}
                    {detailMP.checkOutTime && ` → ${detailMP.checkOutTime}`}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div
            className="rounded-2xl p-4 mb-3"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {[
              {
                label: "SHIFT",
                val: `${cfg.icon} ${cfg.label}`,
                sub: cfg.hours,
                color: cfg.color,
              },
              {
                label: "CHECK-IN",
                val: detailMP.checkInTime ?? "—",
                sub: delta ? delta.text : "Not checked in yet",
                color: delta?.color ?? T.textFaint,
              },
              ...(detailMP.checkOutTime
                ? [
                    {
                      label: "CHECK-OUT",
                      val: detailMP.checkOutTime,
                      sub: "Shift completed",
                      color: RED,
                    },
                  ]
                : []),
              {
                label: "ROLE",
                val: detailMP.jabatan,
                sub: detailMP.nuc,
                color: jabCfg.bg,
              },
              {
                label: "PROJECT",
                val: p.nama,
                sub: p.kode + " · " + p.cabang,
                color: cabCol,
              },
            ].map((r, i, arr) => (
              <div
                key={r.label}
                className="flex items-center gap-3 py-3"
                style={{
                  borderBottom:
                    i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${r.color}15` }}
                >
                  <span style={{ fontSize: 14 }}>
                    {r.label === "SHIFT"
                      ? cfg.icon
                      : r.label === "CHECK-IN"
                        ? "🕐"
                        : r.label === "CHECK-OUT"
                          ? "🏁"
                          : r.label === "ROLE"
                            ? "👤"
                            : "🏢"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.textFaint,
                      fontSize: 9,
                      fontWeight: 800,
                      letterSpacing: "0.07em",
                    }}
                  >
                    {r.label}
                  </p>
                  <p
                    style={{
                      color: r.color,
                      fontWeight: 900,
                      fontSize: 13,
                      fontFamily: FPOP,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {r.val}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>{r.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function ShiftSection({
    list,
    shiftKey,
  }: {
    list: MPData[]
    shiftKey: "pagi" | "siang" | "malam"
  }) {
    const cfg = SHIFT_CFG[shiftKey]
    if (list.length === 0) return null
    return (
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2.5 px-1">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            style={{ background: `${cfg.color}18` }}
          >
            <span style={{ fontSize: 12 }}>{cfg.icon}</span>
            <span
              style={{
                color: cfg.color,
                fontWeight: 900,
                fontSize: 11,
                fontFamily: FPOP,
              }}
            >
              {cfg.label}
            </span>
          </div>
          <span style={{ color: T.textFaint, fontSize: 10 }}>{cfg.hours}</span>
          <span
            style={{ color: T.textFaint, fontSize: 10, marginLeft: "auto" }}
          >
            {list.length} MP
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {list.map((m) => {
            const isLate = m.absenStatus === "terlambat"
            const isAbsent = m.absenStatus === "belum"
            const statusColor = isAbsent ? T.textFaint : isLate ? ORANGE : GREEN
            const delta = m.checkInTime
              ? timeDeltaStr(m.checkInTime, cfg.startH)
              : null
            const photo = photoFromNuc(m.nuc)
            const jabCfg = JAB_CFG[m.jabatan]
            return (
              <button
                key={m.nuc}
                onClick={() => setDetailMP(m)}
                className="w-full text-left active:opacity-70 transition-all rounded-2xl overflow-hidden"
                style={{
                  background: T.card,
                  border: `1px solid ${
                    isLate
                      ? ORANGE + "35"
                      : isAbsent
                        ? T.cardBorder
                        : GREEN + "30"
                  }`,
                }}
              >
                <div className="flex items-stretch">
                  <div
                    style={{ width: 72, flexShrink: 0, position: "relative" }}
                  >
                    {isAbsent ? (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          minHeight: 80,
                          background: T.inputBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <FingerprintRoundedIcon
                          sx={{
                            fontSize: 30,
                            color: T.textFaint,
                            opacity: 0.4,
                          }}
                        />
                      </div>
                    ) : (
                      <img
                        src={photo}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          minHeight: 80,
                          objectFit: "cover",
                          objectPosition: "center top",
                          display: "block",
                        }}
                      />
                    )}
                    <div
                      style={{
                        position: "absolute",
                        top: 6,
                        left: 6,
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: statusColor,
                        border: "2px solid white",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                      }}
                    />
                  </div>
                  <div className="flex-1 px-3 py-2.5 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span
                        style={{
                          background: jabCfg.bg,
                          color: "white",
                          fontSize: 7,
                          fontWeight: 900,
                          padding: "1px 5px",
                          borderRadius: 10,
                          flexShrink: 0,
                        }}
                      >
                        {JAB_CFG[m.jabatan].short}
                      </span>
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
                        {m.nama}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <span style={{ fontSize: 10 }}>{cfg.icon}</span>
                      <span style={{ color: T.textFaint, fontSize: 10 }}>
                        {cfg.hours}
                      </span>
                    </div>
                    {isAbsent ? (
                      <div className="flex items-center gap-1">
                        <FingerprintRoundedIcon
                          sx={{ fontSize: 12, color: T.textFaint }}
                        />
                        <span style={{ color: T.textFaint, fontSize: 10 }}>
                          Not checked in yet
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <div
                          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                          style={{ background: `${statusColor}15` }}
                        >
                          <AccessTimeRoundedIcon
                            sx={{ fontSize: 9, color: statusColor }}
                          />
                          <span
                            style={{
                              color: statusColor,
                              fontWeight: 900,
                              fontSize: 9,
                              fontFamily: FPOP,
                            }}
                          >
                            {m.checkInTime}
                          </span>
                        </div>
                        {m.checkOutTime ? (
                          <div
                            className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                            style={{ background: `${RED}15` }}
                          >
                            <LogoutRoundedIcon
                              sx={{ fontSize: 9, color: RED }}
                            />
                            <span
                              style={{
                                color: RED,
                                fontWeight: 900,
                                fontSize: 9,
                                fontFamily: FPOP,
                              }}
                            >
                              {m.checkOutTime}
                            </span>
                          </div>
                        ) : delta ? (
                          <span
                            style={{
                              color: delta.color,
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            ({delta.text})
                          </span>
                        ) : null}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center pr-2 flex-shrink-0">
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 14, color: T.textFaint }}
                    />
                  </div>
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
              background: `${ORANGE}18`,
              border: `1px solid ${ORANGE}30`,
            }}
          >
            <p style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
              Total MP
            </p>
            <p
              style={{
                color: ORANGE,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {p.manpower}
            </p>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div
            className="flex gap-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {DATE_STRIP.map(({ d, label, day }) => {
              const isSel = d === selDate
              const isToday = d === 20
              return (
                <button
                  key={d}
                  onClick={() => setSelDate(d)}
                  className="flex flex-col items-center flex-shrink-0 active:scale-90 transition-all"
                  style={{ minWidth: 40 }}
                >
                  <span
                    style={{
                      color: isSel ? ORANGE : T.textFaint,
                      fontSize: 9,
                      fontWeight: 700,
                      marginBottom: 3,
                    }}
                  >
                    {day}
                  </span>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isSel
                        ? ORANGE
                        : isToday
                          ? `${ORANGE}18`
                          : "transparent",
                      border:
                        isToday && !isSel ? `1.5px solid ${ORANGE}50` : "none",
                    }}
                  >
                    <span
                      style={{
                        color: isSel ? "white" : T.text,
                        fontWeight: isSel ? 900 : 600,
                        fontSize: 13,
                        fontFamily: FPOP,
                      }}
                    >
                      {label}
                    </span>
                  </div>
                  {isToday && (
                    <span
                      style={{
                        fontSize: 7,
                        color: isSel ? "white" : ORANGE,
                        fontWeight: 700,
                        marginTop: 2,
                        opacity: isSel ? 0 : 1,
                      }}
                    >
                      TODAY
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="px-4 py-3 flex gap-2">
        {[
          { label: "Present", count: countPresent, color: GREEN },
          { label: "Late", count: countLate, color: ORANGE },
          { label: "Absent", count: countAbsent, color: RED },
          { label: "Leave", count: countIzin, color: BLUE },
        ].map((s) => (
          <div
            key={s.label}
            className="flex-1 rounded-xl py-2 text-center"
            style={{
              background: `${s.color}12`,
              border: `1px solid ${s.color}25`,
            }}
          >
            <p
              style={{
                color: s.color,
                fontWeight: 900,
                fontSize: 17,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {s.count}
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 8,
                fontWeight: 700,
                marginTop: 2,
              }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <ShiftSection list={pagiMP} shiftKey="pagi" />
        <ShiftSection list={siangMP} shiftKey="siang" />
        <ShiftSection list={malamMP} shiftKey="malam" />

        {izinMP.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2.5 px-1">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: `${BLUE}18` }}
              >
                <span style={{ fontSize: 12 }}>🏥</span>
                <span
                  style={{
                    color: BLUE,
                    fontWeight: 900,
                    fontSize: 11,
                    fontFamily: FPOP,
                  }}
                >
                  Leave / Sick
                </span>
              </div>
              <span
                style={{ color: T.textFaint, fontSize: 10, marginLeft: "auto" }}
              >
                {izinMP.length} MP
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {izinMP.map((m) => {
                const jabCfg = JAB_CFG[m.jabatan]
                const leaveType =
                  m.nuc.charCodeAt(2) % 3 === 0 ? "Sick Leave" : "Annual Leave"
                return (
                  <div
                    key={m.nuc}
                    className="w-full rounded-2xl overflow-hidden flex items-stretch"
                    style={{
                      background: T.card,
                      border: `1px solid ${BLUE}25`,
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        flexShrink: 0,
                        position: "relative",
                        background: `${BLUE}10`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontSize: 28 }}>🏥</span>
                    </div>
                    <div className="flex-1 px-3 py-2.5 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          style={{
                            background: jabCfg.bg,
                            color: "white",
                            fontSize: 7,
                            fontWeight: 900,
                            padding: "1px 5px",
                            borderRadius: 10,
                            flexShrink: 0,
                          }}
                        >
                          {jabCfg.short}
                        </span>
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
                          {m.nama}
                        </p>
                      </div>
                      <p style={{ color: T.textFaint, fontSize: 10 }}>
                        {m.nuc}
                      </p>
                      <div
                        className="flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full"
                        style={{
                          background: `${BLUE}15`,
                          width: "fit-content",
                        }}
                      >
                        <span
                          style={{ color: BLUE, fontSize: 9, fontWeight: 800 }}
                        >
                          {leaveType}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {projectMP.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <span style={{ fontSize: 40 }}>👥</span>
            <p style={{ color: T.textFaint, fontSize: 13, marginTop: 8 }}>
              No manpower data for this project
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
