import { useCallback, useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { BatikBand } from "./shared"
import { FPOP, GREEN, ORANGE, RED, TEAL, useTheme } from "./theme"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded"
import WcRoundedIcon from "@mui/icons-material/WcRounded"

type ToiletStatus = {
  id: string
  name: string
  floor: string
  available: boolean
  lastUse: string
}

const DEFAULT_TOILETS: ToiletStatus[] = [
  {
    id: "toilet-female-floor-1",
    name: "Toilet Female",
    floor: "Floor 1",
    available: true,
    lastUse: "09:02",
  },
  {
    id: "toilet-male-floor-1",
    name: "Toilet Male",
    floor: "Floor 1",
    available: false,
    lastUse: "09:07",
  },
  {
    id: "toilet-floor-2",
    name: "Toilet",
    floor: "Floor 2",
    available: true,
    lastUse: "08:54",
  },
  {
    id: "toilet-floor-3",
    name: "Toilet",
    floor: "Floor 3",
    available: true,
    lastUse: "08:48",
  },
  {
    id: "toilet-floor-4",
    name: "Toilet",
    floor: "Floor 4",
    available: false,
    lastUse: "09:05",
  },
]

function normaliseApiData(payload: unknown): ToiletStatus[] | null {
  const rows = Array.isArray(payload)
    ? payload
    : payload &&
        typeof payload === "object" &&
        Array.isArray((payload as { toilets?: unknown }).toilets)
      ? (payload as { toilets: unknown[] }).toilets
      : null

  if (!rows) return null
  const byId = new Map(DEFAULT_TOILETS.map((item) => [item.id, item]))

  return rows
    .map((row): ToiletStatus | null => {
      if (!row || typeof row !== "object") return null
      const item = row as Record<string, unknown>
      const id = String(item.id ?? item.toilet_id ?? "")
      const fallback = byId.get(id)
      if (!id || !fallback) return null
      return {
        ...fallback,
        available: Boolean(item.available ?? item.is_available),
        lastUse: String(item.lastUse ?? item.last_use ?? fallback.lastUse),
      }
    })
    .filter((item): item is ToiletStatus => item !== null)
}

export default function ToiletScreen({ onClose }: { onClose: () => void }) {
  const { T } = useTheme()
  const [toilets, setToilets] = useState(DEFAULT_TOILETS)
  const [selected, setSelected] = useState<ToiletStatus | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState("Just now")

  const refreshStatus = useCallback(async () => {
    const endpoint = import.meta.env.VITE_TOILET_API_URL as string | undefined
    setRefreshing(true)

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          headers: { Accept: "application/json" },
        })
        if (!response.ok)
          throw new Error(`Toilet API returned ${response.status}`)
        const next = normaliseApiData(await response.json())
        if (next?.length) setToilets(next)
      } catch {
        // Keep the most recently available state if the API is temporarily unreachable.
      }
    }

    setLastUpdated(
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    )
    setRefreshing(false)
  }, [])

  useEffect(() => {
    void refreshStatus()
    const interval = window.setInterval(() => void refreshStatus(), 30000)
    return () => window.clearInterval(interval)
  }, [refreshStatus])

  useEffect(() => {
    if (!selected) return
    const next = toilets.find((item) => item.id === selected.id)
    if (next) setSelected(next)
  }, [toilets, selected?.id])

  const availableCount = toilets.filter((item) => item.available).length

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
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: T.textSub }} />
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
              Toilet
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              Real-time facility availability
            </p>
          </div>
          <button
            onClick={() => void refreshStatus()}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
            style={{ background: `${TEAL}14`, border: `1px solid ${TEAL}30` }}
          >
            <RefreshRoundedIcon
              className={refreshing ? "animate-spin" : ""}
              sx={{ fontSize: 18, color: TEAL }}
            />
          </button>
        </div>

        <div className="px-4 pb-4">
          <div
            className="rounded-2xl px-4 py-3 flex items-center gap-3"
            style={{
              background: `linear-gradient(135deg,${TEAL} 0%,#34D399 100%)`,
              boxShadow: `0 6px 18px ${TEAL}30`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.18)" }}
            >
              <WcRoundedIcon sx={{ fontSize: 23, color: "white" }} />
            </div>
            <div className="flex-1">
              <p
                style={{
                  color: "rgba(255,255,255,0.72)",
                  fontSize: 9,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                }}
              >
                AVAILABLE NOW
              </p>
              <p
                style={{
                  color: "white",
                  fontSize: 20,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1.15,
                }}
              >
                {availableCount}{" "}
                <span style={{ fontSize: 11, fontWeight: 700 }}>
                  / {toilets.length} toilets
                </span>
              </p>
            </div>
            <div
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1"
              style={{ background: "rgba(255,255,255,0.16)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span style={{ color: "white", fontSize: 8.5, fontWeight: 800 }}>
                {lastUpdated}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex items-center justify-between mb-2.5 px-1">
          <p
            style={{
              color: T.textSub,
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: "0.07em",
            }}
          >
            TOILET LIST
          </p>
          <p style={{ color: T.textFaint, fontSize: 9 }}>Tap to view status</p>
        </div>

        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          {toilets.map((toilet, index) => {
            const color = toilet.available ? GREEN : RED
            return (
              <button
                key={toilet.id}
                onClick={() => setSelected(toilet)}
                className="w-full flex items-center gap-3 px-3.5 py-3 text-left active:opacity-65 transition-all"
                style={{
                  borderBottom:
                    index < toilets.length - 1
                      ? `1px solid ${T.divider}`
                      : "none",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${color}12`,
                    border: `1px solid ${color}24`,
                  }}
                >
                  <WcRoundedIcon sx={{ fontSize: 20, color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      color: T.text,
                      fontWeight: 850,
                      fontSize: 12.5,
                      fontFamily: FPOP,
                    }}
                  >
                    {toilet.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span style={{ color: T.textFaint, fontSize: 9.5 }}>
                      {toilet.floor}
                    </span>
                    <span style={{ color: T.textFaint, fontSize: 8 }}>•</span>
                    <AccessTimeRoundedIcon
                      sx={{ fontSize: 10, color: T.textFaint }}
                    />
                    <span style={{ color: T.textFaint, fontSize: 9 }}>
                      Last use {toilet.lastUse}
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1.5 px-2 py-1 rounded-full"
                  style={{ background: `${color}12` }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: color,
                    }}
                  />
                  <span style={{ color, fontSize: 8.5, fontWeight: 900 }}>
                    {toilet.available ? "Available" : "In Use"}
                  </span>
                </div>
                <ChevronRightRoundedIcon
                  sx={{ fontSize: 14, color: T.textFaint }}
                />
              </button>
            )
          })}
        </div>

        <div
          className="mt-3 rounded-xl px-3 py-2.5 flex items-start gap-2"
          style={{ background: `${ORANGE}0D`, border: `1px solid ${ORANGE}20` }}
        >
          <RefreshRoundedIcon
            sx={{ fontSize: 14, color: ORANGE, marginTop: "1px" }}
          />
          <p style={{ color: T.textFaint, fontSize: 9.5, lineHeight: 1.45 }}>
            Availability refreshes automatically every 30 seconds.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col justify-end"
            style={{
              background: "rgba(0,0,0,0.48)",
              backdropFilter: "blur(3px)",
            }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 330, damping: 32 }}
              className="rounded-t-3xl overflow-hidden"
              style={{ background: T.card }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex justify-center pt-3">
                <div
                  style={{
                    width: 36,
                    height: 4,
                    borderRadius: 99,
                    background: T.divider,
                  }}
                />
              </div>
              <div className="px-5 pt-3 pb-5">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${selected.available ? GREEN : RED}14`,
                    }}
                  >
                    <WcRoundedIcon
                      sx={{
                        fontSize: 23,
                        color: selected.available ? GREEN : RED,
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <p
                      style={{
                        color: T.text,
                        fontSize: 15,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {selected.name}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 10 }}>
                      {selected.floor}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: T.inputBg }}
                  >
                    <CloseRoundedIcon
                      sx={{ fontSize: 16, color: T.textFaint }}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    className="rounded-2xl p-3.5"
                    style={{ background: T.inputBg }}
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 8.5,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                      }}
                    >
                      AVAILABLE
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <CheckCircleRoundedIcon
                        sx={{
                          fontSize: 16,
                          color: selected.available ? GREEN : RED,
                        }}
                      />
                      <p
                        style={{
                          color: selected.available ? GREEN : RED,
                          fontSize: 14,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        {selected.available ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>
                  <div
                    className="rounded-2xl p-3.5"
                    style={{ background: T.inputBg }}
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 8.5,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                      }}
                    >
                      LAST USE
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <AccessTimeRoundedIcon
                        sx={{ fontSize: 16, color: ORANGE }}
                      />
                      <p
                        style={{
                          color: T.text,
                          fontSize: 14,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        {selected.lastUse}
                      </p>
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    color: T.textFaint,
                    fontSize: 8.5,
                    marginTop: 12,
                    textAlign: "center",
                  }}
                >
                  API ID: {selected.id}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
