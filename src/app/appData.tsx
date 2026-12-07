// Shared data, types, and micro-components used across multiple screen files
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
  FPOP,
  FJAK,
} from "./theme"
import { BatikBand } from "./shared"
import ChevronLeftRoundedIcon from "@/icons/ChevronLeftRounded"
import SendRoundedIcon from "@/icons/SendRounded"
import PersonOffRoundedIcon from "@/icons/PersonOffRounded"
import PersonAddRoundedIcon from "@/icons/PersonAddRounded"
import PeopleAltRoundedIcon from "@/icons/PeopleAltRounded"

// ── TYPES ─────────────────────────────────────────────────────────────────────
export type MPStatus = "aktif" | "resign" | "newcomer"
export type Jabatan = "Cleaner" | "Gondola" | "Team Leader" | "SPV" | "Chief SPV" | "Operator" | "CS Senior Cleaner"
export interface MPData {
  nuc: string
  nama: string
  jabatan: Jabatan
  project: string
  cabang: string
  status: MPStatus
  joinDate: string
  resignDate?: string
  shift?: "pagi" | "siang" | "malam"
  absenStatus?: "hadir" | "terlambat" | "belum"
  checkInTime?: string
  checkOutTime?: string
}
export type PropertyType = "BANK / FINANCIAL SECTOR" | "BUMN / GOVERNMENT" | "HOSPITAL" | "HOTEL, APARTMENT & RESIDENCE" | "INDUSTRY / MANUFACTURING" | "MALL / SHOPPING CENTER" | "OFFICE / HIGH RISE BUILDING" | "OTHER" | "UNIVERSITY / SCHOOL"

export interface ProyekItem {
  id: string
  nama: string
  kode: string
  cabang: string
  sp3: number
  manpower: number
  masaAktif: string
  propertyType: PropertyType
}
export interface HKEntry {
  name: string
  jabatan: string
  hk: number
  nuc: string
  hkType: "reguler" | "reliver" | "lembur_ganti"
}

// ── PHOTO POOL ────────────────────────────────────────────────────────────────
export const PHOTO_POOL = [
  "https://images.unsplash.com/photo-1526218769555-7a8cced31a78?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1516011362164-3095a82b0af9?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1681151730474-bd3ddbd3c9cf?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1643712854985-79ff3bee400b?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1710488140888-88896ecafdcd?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1651001525995-b7171e96eef8?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1701721896871-b39a46ae0a77?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1701721865389-9935778b40e3?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1672748341520-6a839e6c05bb?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1556817977-00e61f659427?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1581065178026-390bc4e78dad?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1716237442735-92a23c08bdf3?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1692869439847-80c355a2b7f2?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1692488650090-e515b959d204?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1665578705764-5c8e6282c944?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1627439237894-ced5101eeefa?w=200&q=80&auto=format&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1629131973033-30f604f0434a?w=200&q=80&auto=format&fit=crop&crop=face",
]
export function photoFromNuc(nuc: string): string {
  const n = parseInt(nuc.replace(/\D+/g, "")) || 0
  return PHOTO_POOL[n % PHOTO_POOL.length]
}

export function photoFromName(name: string): string {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) & 0xfffff
  return PHOTO_POOL[Math.abs(h) % PHOTO_POOL.length]
}

// ── JAB CONFIG ────────────────────────────────────────────────────────────────
export const JAB_CFG: Record<Jabatan, {
  short: string
  color: string
  bg: string
}> = {
  Cleaner: { short: "C", color: "#FFFFFF", bg: ORANGE },
  Gondola: { short: "G", color: "#FFFFFF", bg: BLUE },
  "Team Leader": { short: "TL", color: "#FFFFFF", bg: PURPLE },
  SPV: { short: "S", color: "#FFFFFF", bg: TEAL },
  "Chief SPV": { short: "CS", color: "#FFFFFF", bg: RED },
  Operator: { short: "O", color: "#FFFFFF", bg: GREEN },
  "CS Senior Cleaner": { short: "CSS", color: "#FFFFFF", bg: "#F59E0B" },
}

// ── HC DATA GENERATORS ────────────────────────────────────────────────────────
export const HC_CABANG = [
  "Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Sumatera",
  "Bali",
  "RRA",
]

export const _PROJ_HC: Record<string, string[]> = {
  Jakarta: [
    "CIPUTRA WORLD JAKARTA ESTATE",
    "SEQUIS TOWER",
    "DARMAWANGSA SQUARE",
    "CAPITAL PLACE ESTATE",
    "APARTEMENT PIK TOKYO RIVERSIDE",
    "CAPITAL PLACE OFFICE",
    "MAL ATRIUM SENEN",
    "PT TELKOM LANDMARK TOWER ( TOWER 1 & 2)",
    "PURI MANSION APARTMENT",
    "GRAND INDONESIA - EAST MALL",
  ],
  "Jawa Barat": [
    "BANDUNG ELECTRONIC CENTRE",
    "PT. NIPPON INDOSARI CORPINDO TBK - PLANT CBT",
    "PT. HEXPHARM JAYA ( KALBE GROUP )",
    "PT POS PROPERTI",
    "BALTOS",
    "MALL METROPOLITAN BEKASI - PUBLIC AREA",
    "MALL GALUH MAS - KCP",
    "PLAZA SUMMARECON BEKASI",
    "SENTRAL GROSIR CIKARANG",
    "THAMRIN DISTRIC APARTEMENT",
  ],
  "Jawa Tengah": [
    "CIPUTRA MALL SEMARANG",
    "MALL PARAGON",
    "QUEEN CITY MALL",
    "RS COLUMBIA ASIA - SEMARANG",
    "RSUI HARAPAN ANDA TEGAL - GEDUNG MEDIK",
    "THE PARK MALL SEMARANG",
    "PT MAS SILUETA",
    "WARHOL APARTMENT",
    "MARQUIS DE LAFAYATTE APARTMENT",
    "POLITEKNIK NEGERI SEMARANG (POLINES)",
  ],
  "Jawa Timur": [
    "TUNJUNGAN PLAZA 5 MALL",
    "CIPUTRA WORLD SURABAYA II",
    "RS PETROKIMIA GRESIK",
    "SEKOLAH XIN ZHONG",
    "CIPUTRA WORLD OFFICE",
    "SUNCITY MALL SIDOARJO",
    "BG JUNCTION",
    "PT. SUPA SURYA NIAGA",
    "PASAR ATOM SURABAYA",
    "PAKUWON MALL 1 SURABAYA",
  ],
  Sumatera: [
    "CENTRE POINT MALL",
    "INDOOR DELI PARK MALL (CLEANING)",
    "B &G TOWER",
    "DELI PARK OUTDOOR (CLEANING)",
    "OFFICE TOWER PODOMORO - MEDAN",
    "RSU ROYAL PRIMA",
    "PALEMBANG SQUARE MALL",
    "GRAND JATI JUNCTION",
    "HERMES PLACE POLONIA",
    "BINJAI SUPERMALL",
  ],
  Bali: [
    "LEVEL 21 MALL",
    "DISCOVERY MALL BALI",
    "MALL GALERIA BALI",
    "PT. GARUDA ADHIMATRA INDONESIA",
    "REGENTS PRIMARY SCHOOL",
    "ISTANA KUTA GALERI (IKG)",
    "REGENTS SECONDARY SCHOOL",
    "TRANS STUDIO - THEME PARK BALI",
    "CGV CINEMAS - TRANSMART MATARAM",
    "CAREFAST BALI",
  ],
  RRA: [
    "CAREFAST HO",
    "LABOUR SUPPLY - CAREFAST HEAD OFFICE",
    "PT JASNITA TELEKOMINDO - JAKARTA",
    "MENARA BIDAKARA",
    "ICE BSD",
  ],
}

const _FL = [
  "Agus",
  "Budi",
  "Eko",
  "Firman",
  "Hendra",
  "Irwan",
  "Joko",
  "Lukman",
  "Mulyadi",
  "Purnomo",
  "Rudi",
  "Slamet",
  "Wahyu",
  "Yanto",
  "Deni",
  "Fajar",
  "Gunawan",
  "Hadi",
  "Iwan",
  "Ridwan",
  "Tono",
  "Bambang",
  "Dadang",
  "Hari",
  "Supri",
  "Karno",
  "Yusuf",
  "Maman",
  "Dodi",
  "Reza",
  "Anton",
  "Bagas",
  "Chandra",
  "Dimas",
  "Edwin",
  "Faisal",
  "Gilang",
  "Haris",
  "Ivan",
  "Jefri",
]
const _FP = [
  "Dewi",
  "Fitri",
  "Hani",
  "Indah",
  "Lina",
  "Mira",
  "Nela",
  "Putri",
  "Ratna",
  "Sari",
  "Tini",
  "Yuni",
  "Ayu",
  "Citra",
  "Erna",
  "Laras",
  "Mega",
  "Nova",
  "Rina",
  "Wati",
  "Suci",
  "Dina",
  "Evi",
  "Kartika",
  "Lastri",
  "Nurul",
  "Ami",
  "Sri",
  "Yuli",
  "Ida",
  "Reni",
  "Susi",
  "Tika",
  "Upi",
  "Vera",
  "Winda",
  "Yanti",
  "Zahra",
  "Anita",
  "Bella",
]
const _LN = [
  "Santoso",
  "Wibowo",
  "Pratama",
  "Hidayat",
  "Saputra",
  "Kusuma",
  "Setiawan",
  "Hartono",
  "Gunawan",
  "Prabowo",
  "Wijaya",
  "Permana",
  "Rahayu",
  "Susanti",
  "Mulyono",
  "Handoko",
  "Nugroho",
  "Firmansyah",
  "Sulistyo",
  "Iskandar",
  "Mahmud",
  "Sudirman",
  "Prasetyo",
  "Kurniawan",
  "Rahmawati",
  "Heryanto",
  "Subagyo",
  "Triyono",
  "Cahyono",
  "Winarno",
  "Putra",
  "Sanjaya",
  "Tandjung",
  "Utomo",
  "Wahyudi",
  "Xaverius",
  "Yulianto",
  "Zaini",
]
const _NUC_PFX: Record<string, string> = {
  Jakarta: "JKT",
  "Jawa Barat": "JBR",
  "Jawa Tengah": "JTG",
  "Jawa Timur": "JTM",
  Sumatera: "SUM",
  Bali: "BAL",
  RRA: "RRA",
}

function _pickJab(i: number): Jabatan {
  const w = (i * 37) % 100
  if (w < 58) return "Cleaner"
  if (w < 70) return "CS Senior Cleaner"
  if (w < 82) return "Team Leader"
  if (w < 90) return "SPV"
  if (w < 95) return "Gondola"
  if (w < 98) return "Operator"
  return "Chief SPV"
}
function _pickShift(i: number, cabang?: string): "pagi" | "siang" | "malam" {
  const seed = i * 37 + (cabang ? cabang.length * 11 : 0)
  const w = seed % 100
  if (w < 65) return "pagi"
  if (w < 90) return "siang"
  return "malam"
}
function _pickAbsensi(
  sh: "pagi" | "siang" | "malam",
  i: number,
  cabang?: string,
): "hadir" | "terlambat" | "belum" {
  const boostMap: Record<string, number> = {
    "Jawa Tengah": 5,
    RRA: 4,
    "Jawa Timur": 3,
    Sumatera: 2,
    Bali: 1,
    "Jawa Barat": 0,
    Jakarta: -3,
  }
  const boost = cabang ? (boostMap[cabang] ?? 0) : 0
  const h = (i * 53 + (cabang ? cabang.length * 23 : 0)) % 100
  const hadirThresh = 88 + boost
  const lateThresh = hadirThresh + 7
  if (h < hadirThresh) return "hadir"
  if (h < lateThresh) return "terlambat"
  return "belum"
}

function _genHC(cabang: string, total: number): MPData[] {
  const pfx = _NUC_PFX[cabang] || "REG"
  const projs = _PROJ_HC[cabang] || ["Project A"]
  const result: MPData[] = []
  for (let i = 0; i < total; i++) {
    const isF = (i * 3 + cabang.length) % 5 === 0
    const fn = isF ? _FP[i % _FP.length] : _FL[i % _FL.length]
    const ln = _LN[(i * 7 + cabang.charCodeAt(0)) % _LN.length]
    const jabatan = _pickJab(i)
    const project = projs[i % projs.length]
    const nuc = `${pfx}-${String(i + 1).padStart(4, "0")}`
    const sIdx = i % 1000
    const status: MPStatus =
      sIdx >= 970 ? "resign" : sIdx >= 940 ? "newcomer" : "aktif"
    const shift = _pickShift(i, cabang)
    const absenStatus =
      status === "resign" ? undefined : _pickAbsensi(shift, i, cabang)
    let checkInTime: string | undefined
    if (absenStatus === "hadir") {
      const startH = shift === "pagi" ? 6 : shift === "siang" ? 14 : 22
      const mins = startH * 60 + ((i * 17 + 5) % 28)
      checkInTime = `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`
    } else if (absenStatus === "terlambat") {
      const startH = shift === "pagi" ? 6 : shift === "siang" ? 14 : 22
      const minsLate = ((i * 7 + 3) % 30) + 1
      const mins = startH * 60 + minsLate
      checkInTime = `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`
    }
    // Generate checkout for all completed shifts
    let checkOutTime: string | undefined
    if (checkInTime) {
      const endH = shift === "pagi" ? 14 : shift === "siang" ? 22 : 6
      const coMins = endH * 60 + ((i * 11 + 3) % 18)
      checkOutTime = `${String(Math.floor(coMins / 60)).padStart(2, "0")}:${String(coMins % 60).padStart(2, "0")}`
    }
    const jy = 2020 + (i % 6),
      jm = String((i % 12) + 1).padStart(2, "0"),
      jd = String((i % 28) + 1).padStart(2, "0")
    const joinDate =
      status === "newcomer"
        ? `2026-${String(5 + (i % 4)).padStart(2, "0")}-${String((i % 25) + 1).padStart(2, "0")}`
        : `${jy}-${jm}-${jd}`
    result.push({
      nuc,
      nama: `${fn} ${ln}`,
      jabatan,
      project,
      cabang,
      status,
      joinDate,
      ...(status === "resign"
        ? {
            resignDate: `2026-0${3 + (i % 5)}-${String((i % 20) + 1).padStart(2, "0")}`,
          }
        : {}),
      ...(status !== "resign"
        ? { shift, absenStatus, checkInTime, checkOutTime }
        : {}),
    })
  }
  return result
}

export const CIPUTRA_WORLD_PENGAWAS = [
  {
    nama: "ABDULLAH SYAFI",
    nuc: "1026221",
    roleLabel: "CS-LEADER",
    shiftCode: "HM",
    schedule: "22:00",
    checkInTime: "21:54",
    statusLabel: "On Time",
    isLate: false,
  },
  {
    nama: "BASURI",
    nuc: "1006490",
    roleLabel: "CS-LEADER",
    shiftCode: "MD1",
    schedule: "09:00",
    checkInTime: "08:55",
    statusLabel: "On Time",
    isLate: false,
  },
  {
    nama: "FIRMANSAH",
    nuc: "1015204",
    roleLabel: "CS-LEADER",
    shiftCode: "HP 1",
    schedule: "06:00",
    checkInTime: "06:02",
    statusLabel: "2m Late",
    isLate: true,
  },
  {
    nama: "BUDI HARTANTO",
    nuc: "1006092",
    roleLabel: "CS-LEADER",
    shiftCode: "HS",
    schedule: "14:00",
    checkInTime: "13:52",
    statusLabel: "On Time",
    isLate: false,
  },
  {
    nama: "DEDE RUKMANA",
    nuc: "1001712",
    roleLabel: "CS-LEADER",
    shiftCode: "MD1",
    schedule: "09:00",
    checkInTime: "08:58",
    statusLabel: "On Time",
    isLate: false,
  },
] as const

const _RAW_HC_DATA: MPData[] = [
  ..._genHC("Jakarta", 480),
  ..._genHC("Jawa Barat", 360),
  ..._genHC("Jawa Tengah", 280),
  ..._genHC("Jawa Timur", 310),
  ..._genHC("Sumatera", 200),
  ..._genHC("Bali", 120),
  ..._genHC("RRA", 55),
]

let _cwLeaderIdx = 0
const _CW_LEADER_ORDER = [
  CIPUTRA_WORLD_PENGAWAS[2], // FIRMANSAH (1015204 - HP 1)
  CIPUTRA_WORLD_PENGAWAS[1], // BASURI (1006490 - MD1)
  CIPUTRA_WORLD_PENGAWAS[4], // DEDE RUKMANA (1001712 - MD1)
  CIPUTRA_WORLD_PENGAWAS[3], // BUDI HARTANTO (1006092 - HS)
  CIPUTRA_WORLD_PENGAWAS[0], // ABDULLAH SYAFI (1026221 - HM)
]

export const HC_DATA: MPData[] = _RAW_HC_DATA.map((m) => {
  if (
    m.project === "CIPUTRA WORLD JAKARTA ESTATE" &&
    m.jabatan === "Team Leader" &&
    _cwLeaderIdx < _CW_LEADER_ORDER.length
  ) {
    const p = _CW_LEADER_ORDER[_cwLeaderIdx++]
    return {
      ...m,
      nama: p.nama,
      nuc: p.nuc,
    }
  }
  return m
})

export function calcTelatMenit(
  checkInTime: string,
  shift: "pagi" | "siang" | "malam",
): number {
  const [h, m] = checkInTime.split(":").map(Number)
  const startH = shift === "pagi" ? 6 : shift === "siang" ? 14 : 22
  return (h - startH) * 60 + m
}

// ── ABSENSI NASIONAL ──────────────────────────────────────────────────────────
export const SHIFT_LABELS: Record<string, string> = {
  pagi: "Morning",
  siang: "Afternoon",
  malam: "Night",
}
export const SHIFT_COLORS: Record<string, string> = {
  pagi: ORANGE,
  siang: BLUE,
  malam: PURPLE,
}
export const SHIFT_ICONS_TXT: Record<string, string> = {
  pagi: "☀️",
  siang: "🌤",
  malam: "🌙",
}

export function getAbsensiNasional() {
  const aktif = HC_DATA.filter((m) => m.status !== "resign")
  const byShift = (sh: "pagi" | "siang" | "malam") =>
    aktif.filter((m) => m.shift === sh)
  return (["pagi", "siang", "malam"] as const).map((sh) => {
    const list = byShift(sh)
    const hadir = list.filter((m) => m.absenStatus === "hadir").length
    const terlambat = list.filter((m) => m.absenStatus === "terlambat").length
    const belum = list.filter((m) => m.absenStatus === "belum").length
    return {
      sh,
      total: list.length,
      hadir,
      terlambat,
      belum,
      sudah: hadir + terlambat,
    }
  })
}

export const ABSENSI_NASIONAL = getAbsensiNasional()

export function gen1YearStats(nuc: string) {
  const n = parseInt(nuc.replace(/\D+/g, "")) || 1
  return {
    tepat: 150 + ((n * 7) % 51),
    telat: 5 + ((n * 13) % 21),
    izin: 1 + ((n * 3) % 10),
  }
}

// ── HK HELPERS ────────────────────────────────────────────────────────────────
const HK_MP_NAMES = [
  "Ahmad Fauzi",
  "Siti Rahayu",
  "Budi Santoso",
  "Dewi Permata",
  "Rudi Hartono",
  "Rina Wulandari",
  "Agus Prasetyo",
  "Lina Marlina",
  "Hendra Kurnia",
  "Yuni Astuti",
  "Bambang Sutrisno",
  "Nadia Putri",
  "Eko Saputra",
  "Sri Mulyani",
  "Wahyu Hidayat",
  "Fitri Handayani",
  "Dian Pratama",
  "Rizki Ramadhan",
  "Citra Dewi",
  "Fajar Nugroho",
  "Teguh Prasetyo",
  "Anita Sari",
  "Irwan Setiawan",
  "Yulia Rahayu",
  "Doni Wibowo",
  "Sari Dewi",
  "Hadi Susanto",
  "Ratna Wijaya",
  "Joko Santoso",
  "Lestari Ambar",
]
const HK_JABATANS = [
  "Cleaner",
  "Cleaner",
  "Cleaner",
  "Cleaner",
  "CS Sr Cleaner",
  "CS Sr Cleaner",
  "Team Leader",
  "SPV",
]

export function genProyekHK(p: ProyekItem): HKEntry[] {
  const seed =
    (p.kode.charCodeAt(2) ?? 5) * 17 + (p.kode.charCodeAt(4) ?? 3) * 11
  const numRelivers = Math.max(1, Math.round(p.manpower * 0.2))
  const numLembur = Math.max(1, Math.round(p.manpower * 0.1))
  return Array.from({ length: p.manpower }, (_, i) => {
    const isReliver = i < numRelivers
    const isLemburGanti = !isReliver && i >= p.manpower - numLembur
    const hkType: HKEntry["hkType"] = isReliver
      ? "reliver"
      : isLemburGanti
        ? "lembur_ganti"
        : "reguler"
    const nucNum = String(((seed * 3 + i * 37) % 9000) + 1000)
    const nuc = isReliver ? `R${nucNum}` : `CF${nucNum}`
    return {
      name: HK_MP_NAMES[(seed + i * 7) % HK_MP_NAMES.length],
      jabatan: HK_JABATANS[(seed + i * 3) % HK_JABATANS.length],
      hk: isLemburGanti
        ? 2 + ((seed + i * 5) % 4)
        : 15 + ((seed + i * 11) % 11),
      nuc,
      hkType,
    }
  })
}

export function totalHK(p: ProyekItem): number {
  return genProyekHK(p).reduce((s, e) => s + e.hk, 0)
}

// ── PROYEK LIST ───────────────────────────────────────────────────────────────
export const PROYEK_LIST: ProyekItem[] = [
  {
    id: "p1",
    nama: "Ciputra World Jakarta Estate",
    kode: "01060101",
    cabang: "Jakarta",
    sp3: 4,
    manpower: 120,
    masaAktif: "2026-06-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p2",
    nama: "Ciputra World Jakarta Facade",
    kode: "01060102",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 28,
    masaAktif: "2026-06-30",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p3",
    nama: "Piazza Grande - Summarecon",
    kode: "01060201",
    cabang: "Jawa Barat",
    sp3: 3,
    manpower: 78,
    masaAktif: "2027-06-30",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p4",
    nama: "Metland Cileungsi",
    kode: "01070101",
    cabang: "Jawa Barat",
    sp3: 1,
    manpower: 12,
    masaAktif: "2026-07-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p5",
    nama: "Ciputra Mall Semarang",
    kode: "01080501",
    cabang: "Jawa Tengah",
    sp3: 2,
    manpower: 45,
    masaAktif: "2026-04-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p6",
    nama: "Ciputra World 2 Jakarta - Office",
    kode: "01080603",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 40,
    masaAktif: "2026-04-30",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p7",
    nama: "Apartment Ciputra International",
    kode: "01080905",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 19,
    masaAktif: "2026-08-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p8",
    nama: "Office Boy Ciputra Internasional",
    kode: "01080908",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-10-31",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p9",
    nama: "Ciputra World Surabaya II",
    kode: "01081002",
    cabang: "Jawa Timur",
    sp3: 3,
    manpower: 63,
    masaAktif: "2027-03-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p10",
    nama: "Ciputra World Surabaya II (Pest Control)",
    kode: "01081003",
    cabang: "Jawa Timur",
    sp3: 1,
    manpower: 7,
    masaAktif: "2027-03-31",
    propertyType: "OTHER",
  },
  {
    id: "p11",
    nama: "Menteng Regency",
    kode: "01090101",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 5,
    masaAktif: "2026-05-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p12",
    nama: "Harco Pasar Baru",
    kode: "01090203",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 14,
    masaAktif: "2026-05-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p13",
    nama: "Sequis Center",
    kode: "01090602",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 20,
    masaAktif: "2026-04-30",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p14",
    nama: "Sequis Tower",
    kode: "01090604",
    cabang: "Jakarta",
    sp3: 3,
    manpower: 85,
    masaAktif: "2026-12-31",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p15",
    nama: "PT. Vale Eksplorasi Indonesia",
    kode: "01090605",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 4,
    masaAktif: "2026-07-31",
    propertyType: "INDUSTRY / MANUFACTURING",
  },
  {
    id: "p16",
    nama: "GP Plaza (Cleaning)",
    kode: "01100201",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 15,
    masaAktif: "2027-07-31",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p17",
    nama: "PT. Govindo",
    kode: "01110101",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-08-31",
    propertyType: "INDUSTRY / MANUFACTURING",
  },
  {
    id: "p18",
    nama: "Big Mall Samarinda",
    kode: "01110201",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 48,
    masaAktif: "2026-09-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p19",
    nama: "Galery Jogjakarta",
    kode: "011140101",
    cabang: "Jawa Tengah",
    sp3: 2,
    manpower: 19,
    masaAktif: "2026-04-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p20",
    nama: "Hermes Place Polonia",
    kode: "011170101",
    cabang: "Sumatera",
    sp3: 1,
    manpower: 4,
    masaAktif: "2026-05-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p21",
    nama: "Tunjungan Plaza 5 Mall",
    kode: "011220101",
    cabang: "Jawa Timur",
    sp3: 2,
    manpower: 36,
    masaAktif: "2026-06-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p22",
    nama: "The Pinnacle Apartment",
    kode: "011280102",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 12,
    masaAktif: "2027-10-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p23",
    nama: "Warhol Apartment",
    kode: "011280201",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 12,
    masaAktif: "2027-10-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p24",
    nama: "Marquis De Lafayatte Apartment",
    kode: "011280301",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 12,
    masaAktif: "2027-10-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p25",
    nama: "Central City Semarang",
    kode: "011280401",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 12,
    masaAktif: "2027-10-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p26",
    nama: "Mall Paragon",
    kode: "011280501",
    cabang: "Jawa Tengah",
    sp3: 3,
    manpower: 53,
    masaAktif: "2027-10-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p27",
    nama: "Cibinong City Mall",
    kode: "011400101",
    cabang: "Jakarta",
    sp3: 4,
    manpower: 95,
    masaAktif: "2026-11-30",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p28",
    nama: "Komplek Duta Merlin",
    kode: "011140501",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 6,
    masaAktif: "2026-04-30",
    propertyType: "OTHER",
  },
  {
    id: "p29",
    nama: "Darmawangsa Square",
    kode: "011140601",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 32,
    masaAktif: "2026-07-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p30",
    nama: "The Mansion Kemayoran (Jasmine)",
    kode: "011141203",
    cabang: "Jakarta",
    sp3: 3,
    manpower: 56,
    masaAktif: "2026-07-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p31",
    nama: "Golf Residence Kemayoran",
    kode: "011141301",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 7,
    masaAktif: "2026-02-28",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p32",
    nama: "Green Sedayu Apartment",
    kode: "011141602",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 7,
    masaAktif: "2026-03-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p33",
    nama: "Apartement PIK Tokyo Riverside",
    kode: "011142301",
    cabang: "Jakarta",
    sp3: 5,
    manpower: 109,
    masaAktif: "2027-11-30",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p34",
    nama: "The Papilion Kemang",
    kode: "011470101",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 14,
    masaAktif: "2026-01-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p35",
    nama: "Trans Bali (Transmart Store)",
    kode: "011150401",
    cabang: "Bali",
    sp3: 1,
    manpower: 2,
    masaAktif: "2026-02-28",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p36",
    nama: "PLN - PLTP Lahendong I & II",
    kode: "011510120",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-03-31",
    propertyType: "BUMN / GOVERNMENT",
  },
  {
    id: "p37",
    nama: "PLN - PLTP Lahendong III & IV",
    kode: "011510121",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-03-31",
    propertyType: "BUMN / GOVERNMENT",
  },
  {
    id: "p38",
    nama: "Mall Galuh Mas - KCP",
    kode: "011540101",
    cabang: "Jawa Barat",
    sp3: 4,
    manpower: 117,
    masaAktif: "2027-01-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p39",
    nama: "Marketing Gallery Galuh Citarum",
    kode: "011540201",
    cabang: "Jawa Barat",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-03-31",
    propertyType: "OTHER",
  },
  {
    id: "p40",
    nama: "Bank Bumi Arta",
    kode: "011550102",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 8,
    masaAktif: "2026-10-31",
    propertyType: "BANK / FINANCIAL SECTOR",
  },
  {
    id: "p41",
    nama: "Batavia Rent Office",
    kode: "011650102",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 2,
    masaAktif: "2026-07-31",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p42",
    nama: "Fordfoundation",
    kode: "011670101",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 1,
    masaAktif: "2026-04-30",
    propertyType: "OTHER",
  },
  {
    id: "p43",
    nama: "PT. Hexpharm Jaya (Kalbe Group)",
    kode: "011730101",
    cabang: "Jawa Barat",
    sp3: 2,
    manpower: 35,
    masaAktif: "2026-07-31",
    propertyType: "INDUSTRY / MANUFACTURING",
  },
  {
    id: "p44",
    nama: "Sekolah Dian Harapan",
    kode: "011800101",
    cabang: "Sumatera",
    sp3: 1,
    manpower: 3,
    masaAktif: "2026-07-31",
    propertyType: "UNIVERSITY / SCHOOL",
  },
  {
    id: "p45",
    nama: "Jagat Building",
    kode: "011990101",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 10,
    masaAktif: "2026-09-30",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p46",
    nama: "Apartment Regatta - Phase 2",
    kode: "011990201",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 17,
    masaAktif: "2027-01-31",
    propertyType: "HOTEL, APARTMENT & RESIDENCE",
  },
  {
    id: "p47",
    nama: "Depok Pesona Square",
    kode: "011990301",
    cabang: "Jakarta",
    sp3: 2,
    manpower: 44,
    masaAktif: "2026-12-31",
    propertyType: "MALL / SHOPPING CENTER",
  },
  {
    id: "p48",
    nama: "PT. Prym Intimates Indonesia",
    kode: "012020101",
    cabang: "Jawa Tengah",
    sp3: 1,
    manpower: 9,
    masaAktif: "2026-11-30",
    propertyType: "INDUSTRY / MANUFACTURING",
  },
  {
    id: "p49",
    nama: "The Kensington Office Tower",
    kode: "012070201",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 12,
    masaAktif: "2027-02-28",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
  {
    id: "p50",
    nama: "The Mahtala (Deltomed Office)",
    kode: "012230102",
    cabang: "Jakarta",
    sp3: 1,
    manpower: 6,
    masaAktif: "2026-07-31",
    propertyType: "OFFICE / HIGH RISE BUILDING",
  },
]

export const CABANG_COLORS: Record<string, string> = {
  Jakarta: ORANGE,
  "Jawa Barat": BLUE,
  "Jawa Tengah": PURPLE,
  "Jawa Timur": TEAL,
  Sumatera: "#F59E0B",
  Bali: GREEN,
}

export function hariLagi(iso: string) {
  const diff = Math.ceil(
    (new Date(iso).getTime() - new Date("2026-07-20").getTime()) / 86400000,
  )
  return diff
}

// ── REACT MICRO-COMPONENTS ────────────────────────────────────────────────────

export function DonutChart({
  data,
}: {
  data: { label: string; val: number; color: string }[]
}) {
  const total = data.reduce((s, d) => s + d.val, 0)
  if (!total) return null
  const r = 34,
    cx = 44,
    cy = 44,
    stroke = 10
  const circ = 2 * Math.PI * r
  let offset = 0
  const slices = data.map((d) => {
    const pct = d.val / total
    const dash = pct * circ
    const gap = circ - dash
    const slice = { ...d, dash, gap, offset }
    offset += dash
    return slice
  })
  return (
    <svg width={88} height={88} viewBox="0 0 88 88">
      {slices.map((s, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={s.color}
          strokeWidth={stroke}
          strokeDasharray={`${s.dash} ${s.gap}`}
          strokeDashoffset={-s.offset + circ / 4}
          strokeLinecap="butt"
        />
      ))}
    </svg>
  )
}

export function MPAvatar({
  jabatan,
  nuc,
  size = 44,
}: {
  jabatan: Jabatan
  nuc?: string
  size?: number
}) {
  const cfg = JAB_CFG[jabatan]
  const [imgErr, setImgErr] = useState(false)
  const photo = nuc ? photoFromNuc(nuc) : null
  const showPhoto = photo && !imgErr
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: cfg.bg,
        overflow: "hidden",
        flexShrink: 0,
        boxShadow: `0 2px 8px ${cfg.bg}40`,
        position: "relative",
      }}
    >
      {showPhoto && (
        <img
          src={photo}
          alt=""
          onError={() => setImgErr(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
          }}
        />
      )}
      {!showPhoto && (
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
              fontSize: size > 40 ? 12 : 9,
              fontFamily: "monospace",
              letterSpacing: "-0.5px",
            }}
          >
            {cfg.short}
          </span>
        </div>
      )}
    </div>
  )
}

export function JabTag({ jabatan }: { jabatan: Jabatan }) {
  const cfg = JAB_CFG[jabatan]
  return (
    <span
      style={{
        background: cfg.bg,
        color: "white",
        fontWeight: 900,
        fontSize: 8,
        padding: "1px 5px",
        borderRadius: 20,
        letterSpacing: "0.03em",
        flexShrink: 0,
      }}
    >
      {cfg.short}
    </span>
  )
}

export function MPDetailCard({
  m,
  onBack,
  T,
  card,
}: {
  m: MPData
  onBack: () => void
  T: AppTheme
  card: object
}) {
  const cfg = JAB_CFG[m.jabatan]
  const isResign = m.status === "resign"
  const isNewcomer = m.status === "newcomer"
  const statusColor = isResign ? RED : isNewcomer ? GREEN : ORANGE
  const nucNum = parseInt(m.nuc.replace(/\D+/g, "")) || 1
  const nikKtp = `${3200 + ((nucNum * 7) % 2800)}${String(100000000 + ((nucNum * 13) % 899999999)).slice(0, 8)}`
  const email = `${m.nama.split(" ")[0].toLowerCase()}.${m.nuc.toLowerCase().replace("-", "")}@carefast.co.id`
  const phone = `+628${String(100000000 + ((nucNum * 17) % 899999999))}`
  const photoKtpUrl = PHOTO_POOL[(nucNum * 3 + 2) % PHOTO_POOL.length]
  const photoKkUrl = PHOTO_POOL[(nucNum * 5 + 1) % PHOTO_POOL.length]
  const stats1yr = gen1YearStats(m.nuc)
  return (
    <div
      style={{
        background: (T as AppTheme).bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="flex-shrink-0"
        style={{ background: (T as AppTheme).card }}
      >
        <BatikBand height={12} opacity={0.8} />
        <div className="px-5 pt-3 pb-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: (T as AppTheme).inputBg }}
          >
            <ChevronLeftRoundedIcon
              sx={{ fontSize: 22, color: (T as AppTheme).textSub }}
            />
          </button>
          <div className="flex-1">
            <p
              style={{
                color: (T as AppTheme).text,
                fontWeight: 900,
                fontSize: 16,
                fontFamily: FPOP,
              }}
            >
              {m.nama}
            </p>
            <p style={{ color: (T as AppTheme).textFaint, fontSize: 10 }}>
              {m.nuc} · {m.cabang}
            </p>
          </div>
          <div
            className="px-2.5 py-1 rounded-full"
            style={{ background: `${statusColor}18` }}
          >
            <span style={{ color: statusColor, fontWeight: 800, fontSize: 10 }}>
              {isResign ? "Resign" : isNewcomer ? "NewComer" : "Aktif"}
            </span>
          </div>
        </div>
      </div>
      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        <div
          className="rounded-2xl p-4 flex items-center gap-4 mb-4"
          style={{ background: `${cfg.bg}15`, border: `1px solid ${cfg.bg}28` }}
        >
          <MPAvatar jabatan={m.jabatan} nuc={m.nuc} size={64} />
          <div className="flex-1 min-w-0">
            <p
              style={{
                color: (T as AppTheme).text,
                fontWeight: 900,
                fontSize: 16,
                fontFamily: FPOP,
              }}
            >
              {m.nama}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <JabTag jabatan={m.jabatan} />
              <p style={{ color: cfg.bg, fontWeight: 700, fontSize: 12 }}>
                {m.jabatan}
              </p>
            </div>
            <p
              style={{
                color: (T as AppTheme).textFaint,
                fontSize: 11,
                marginTop: 3,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {m.project}
            </p>
          </div>
        </div>
        <div
          className="rounded-2xl overflow-hidden mb-4"
          style={card as React.CSSProperties}
        >
          {([
            { icon: "🪪", label: "NUC", val: m.nuc, action: null },
            { icon: "🆔", label: "NIK KTP", val: nikKtp, action: null },
            { icon: "📧", label: "Email", val: email, action: null },
            {
              icon: "📱",
              label: "WhatsApp",
              val: phone,
              action: `https://wa.me/${phone.replace("+", "")}`,
            },
            { icon: "📍", label: "Cabang", val: m.cabang, action: null },
            { icon: "🏢", label: "Project", val: m.project, action: null },
            { icon: "💼", label: "Jabatan", val: m.jabatan, action: null },
            {
              icon: "📅",
              label: "Tanggal Gabung",
              val: m.joinDate.split("-").reverse().join("/"),
              action: null,
            },
            ...(isResign
              ? [
                  {
                    icon: "🚪",
                    label: "Tanggal Resign",
                    val: m.resignDate!.split("-").reverse().join("/"),
                    action: null,
                  },
                ]
              : []),
          ] as {
            icon: string
            label: string
            val: string
            action: string | null
          }[]).map((r, i, arr) => (
            <div
              key={r.label}
              className={`flex items-center gap-3 px-4 py-3 ${
                i < arr.length - 1 ? "border-b" : ""
              }`}
              style={{ borderColor: (T as AppTheme).divider }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: (T as AppTheme).inputBg }}
              >
                <span style={{ fontSize: 15 }}>{r.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p
                  style={{
                    color: (T as AppTheme).textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  {r.label.toUpperCase()}
                </p>
                <p
                  style={{
                    color: (T as AppTheme).text,
                    fontWeight: 800,
                    fontSize: 12,
                    fontFamily: FPOP,
                    marginTop: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.val}
                </p>
              </div>
              {r.action && (
                <a
                  href={r.action}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-xl flex items-center gap-1 flex-shrink-0"
                  style={{ background: GREEN, textDecoration: "none" }}
                >
                  <SendRoundedIcon sx={{ fontSize: 12, color: "white" }} />
                  <span
                    style={{ color: "white", fontWeight: 800, fontSize: 10 }}
                  >
                    WA
                  </span>
                </a>
              )}
            </div>
          ))}
        </div>
        <p
          style={{
            color: (T as AppTheme).textFaint,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          DOKUMEN IDENTITAS
        </p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: "ID Card Photo", url: photoKtpUrl, icon: "🪪" },
            { label: "Foto KK", url: photoKkUrl, icon: "🏠" },
          ].map((doc) => (
            <div
              key={doc.label}
              className="rounded-xl overflow-hidden"
              style={card as React.CSSProperties}
            >
              <div className="h-24 bg-gray-200 overflow-hidden">
                <img
                  src={doc.url}
                  alt={doc.label}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                  }}
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = "none"
                  }}
                />
              </div>
              <div className="px-3 py-2 flex items-center gap-1.5">
                <span style={{ fontSize: 12 }}>{doc.icon}</span>
                <p
                  style={{
                    color: (T as AppTheme).text,
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                >
                  {doc.label}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p
          style={{
            color: (T as AppTheme).textFaint,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          STATISTIK 1 TAHUN
        </p>
        <div
          className="rounded-2xl p-4 mb-4"
          style={card as React.CSSProperties}
        >
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "On Time", val: stats1yr.tepat, color: GREEN },
              { label: "Late", val: stats1yr.telat, color: ORANGE },
              { label: "Leave", val: stats1yr.izin, color: BLUE },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-2.5 text-center"
                style={{ background: (T as AppTheme).inputBg }}
              >
                <p
                  style={{
                    color: s.color,
                    fontWeight: 900,
                    fontSize: 18,
                    fontFamily: FPOP,
                    lineHeight: 1,
                  }}
                >
                  {s.val}
                </p>
                <p
                  style={{
                    color: (T as AppTheme).textFaint,
                    fontSize: 8,
                    marginTop: 3,
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <div
            className="flex rounded-full overflow-hidden mb-1"
            style={{ height: 8 }}
          >
            <div style={{ flex: stats1yr.tepat, background: GREEN }} />
            <div style={{ flex: stats1yr.telat, background: ORANGE }} />
            <div style={{ flex: stats1yr.izin, background: BLUE }} />
          </div>
          <p style={{ color: (T as AppTheme).textFaint, fontSize: 9 }}>
            Total {stats1yr.tepat + stats1yr.telat + stats1yr.izin} hari kerja
            tercatat
          </p>
        </div>
        <div
          className="rounded-xl p-3.5 flex items-center gap-3"
          style={{
            background: `${statusColor}10`,
            border: `1px solid ${statusColor}25`,
          }}
        >
          {isResign && (
            <PersonOffRoundedIcon sx={{ fontSize: 22, color: statusColor }} />
          )}
          {isNewcomer && (
            <PersonAddRoundedIcon sx={{ fontSize: 22, color: statusColor }} />
          )}
          {!isResign && !isNewcomer && (
            <PeopleAltRoundedIcon sx={{ fontSize: 22, color: statusColor }} />
          )}
          <div>
            <p
              style={{
                color: statusColor,
                fontWeight: 900,
                fontSize: 13,
                fontFamily: FPOP,
              }}
            >
              {isResign
                ? "Tidak Aktif — Resign"
                : isNewcomer
                  ? "NewComer — Baru Bergabung"
                  : "Manpower Aktif"}
            </p>
            <p
              style={{
                color: (T as AppTheme).textFaint,
                fontSize: 10,
                marginTop: 1,
              }}
            >
              {isResign
                ? `Resign per ${m.resignDate!.split("-").reverse().join("/")}`
                : isNewcomer
                  ? `Bergabung ${m.joinDate.split("-").reverse().join("/")}`
                  : `Aktif sejak ${m.joinDate.split("-").reverse().join("/")}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
