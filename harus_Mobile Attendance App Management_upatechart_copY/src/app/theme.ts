import { createContext, useContext } from "react"

export interface AppTheme {
  isDark: boolean
  bg: string
  card: string
  card2: string
  cardBorder: string
  text: string
  textSub: string
  textFaint: string
  divider: string
  inputBg: string
  navBg: string
  navBorder: string
  statusBg: string
  trackColor: string
}

export const DARK_THEME: AppTheme = {
  isDark: true,
  bg: "#0F0F0F",
  card: "#1C1C1C",
  card2: "#242424",
  cardBorder: "rgba(255,255,255,0.07)",
  text: "#FFFFFF",
  textSub: "#9CA3AF",
  textFaint: "#4B5563",
  divider: "rgba(255,255,255,0.05)",
  inputBg: "#252525",
  navBg: "#0F0F0F",
  navBorder: "rgba(255,255,255,0.06)",
  statusBg: "#141414",
  trackColor: "#2A2A2A",
}

export const LIGHT_THEME: AppTheme = {
  isDark: false,
  bg: "#FFF8F2",
  card: "#FFFFFF",
  card2: "#FFF3EA",
  cardBorder: "rgba(249,115,22,0.12)",
  text: "#1A0800",
  textSub: "#8C6A4E",
  textFaint: "#C4A882",
  divider: "rgba(249,115,22,0.08)",
  inputBg: "#FFF0E4",
  navBg: "#FFFFFF",
  navBorder: "rgba(249,115,22,0.15)",
  statusBg: "#FFF8F2",
  trackColor: "#F5E4D4",
}

export const ORANGE = "#F97316"
export const ORANGE2 = "#FB923C"
export const GREEN = "#10B981"
export const BLUE = "#3B82F6"
export const RED = "#EF4444"
export const PURPLE = "#A855F7"
export const TEAL = "#06B6D4"
export const PINK = "#EC4899"

export const ThemeCtx = createContext<{
  T: AppTheme
  isDark: boolean
  toggle: () => void
}>({
  T: DARK_THEME,
  isDark: true,
  toggle: () => {},
})
export const useTheme = () => useContext(ThemeCtx)

export type Tab = "beranda" | "kalender" | "laporan" | "profil" // internal IDs kept as-is
export function fmt2(n: number) {
  return String(n).padStart(2, "0")
}
export const FPOP = "'Poppins', sans-serif"
export const FJAK = "'Plus Jakarta Sans', sans-serif"
