import { useState, useMemo } from "react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from "recharts"
import { ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP } from "./theme"
import { BatikBand } from "./shared"
import { photoFromName } from "./appData"
import { CABANG_COLOR } from "./MgmtScreen"
import ChevronLeftRoundedIcon from "@/icons/ChevronLeftRounded"
import ChevronRightRoundedIcon from "@/icons/ChevronRightRounded"
import ExpandMoreRoundedIcon from "@/icons/ExpandMoreRounded"
import CalendarMonthRoundedIcon from "@/icons/CalendarMonthRounded"
import TodayRoundedIcon from "@/icons/TodayRounded"
import WarningRoundedIcon from "@/icons/WarningRounded"
import EmojiEventsRoundedIcon from "@/icons/EmojiEventsRounded"
import GroupsRoundedIcon from "@/icons/GroupsRounded"
import LocationCityRoundedIcon from "@/icons/LocationCityRounded"
import BarChartRoundedIcon from "@/icons/BarChartRounded"
import DonutLargeRoundedIcon from "@/icons/DonutLargeRounded"
import SearchRoundedIcon from "@/icons/SearchRounded"
import CloseRoundedIcon from "@/icons/CloseRounded"
import WhatsAppIcon from "@/icons/WhatsApp"
import TrendingDownRoundedIcon from "@/icons/TrendingDownRounded"
import WorkRoundedIcon from "@/icons/WorkRounded"
import SwapVertRoundedIcon from "@/icons/SwapVertRounded"

// ── Types ─────────────────────────────────────────────────────────────────────
export type BodDateMode = "today" | "month" | "single" | "range"

export interface BodPicSeed {
  nuc: string
  name: string
  role: "GM" | "OM" | "FM"
  supervisorName: string
  supervisorNuc: string
  cabang: string
  projectCount: number
  activeMp: number
  baseRate: number // baseline attendance reliability (0.64 - 0.98)
  sampleProjects: { name: string; mp: number; code?: string }[]
}

export interface BodPicReport extends BodPicSeed {
  present: number
  late: number
  absent: number
  scheduledShifts: number
  attendancePct: number
  latePct: number
  absentPct: number
  deltaVsPrev: number
  worstProject: string
}

export interface BodBranchReport {
  cabang: string
  color: string
  rankWorst: number // 1 = worst
  totalProjects: number
  totalMp: number
  present: number
  late: number
  absent: number
  scheduledShifts: number
  attendancePct: number
  absentPct: number
  pics: BodPicReport[] // sorted worst-first
  worstPic: BodPicReport
  bestPic: BodPicReport
}

export interface BodProjectReport {
  id: string
  code?: string
  name: string
  cabang: string
  activeMp: number
  present: number
  late: number
  absent: number
  scheduledShifts: number
  attendancePct: number
  absentPct: number
  primaryManager: BodPicReport
  managers: BodPicReport[]
}

// ── Dummy Dataset from Rekap Kunjungan Operation (01–15 Dec 2026) ─────────────
export const BOD_PIC_SEEDS: BodPicSeed[] = [
  // JAKARTA
  {
    nuc: "CF0146",
    name: "ANGRI SASETIO",
    role: "GM",
    supervisorName: "BAGUS ARIADI",
    supervisorNuc: "CF0742",
    cabang: "JAKARTA",
    projectCount: 95,
    activeMp: 4266,
    baseRate: 0.938,
    sampleProjects: [
      { code: "01070112", name: "APARTEMENT U RESIDENCE 1", mp: 26 },
      { code: "01080101", name: "CIPUTRA WORLD JAKARTA ESTATE", mp: 55 },
      { code: "01080905", name: "APARTMENT CIPUTRA INTERNATIONAL", mp: 19 },
    ],
  },
  {
    nuc: "CF0772",
    name: "SUPRAYITNO",
    role: "GM",
    supervisorName: "BAGUS ARIADI",
    supervisorNuc: "CF0742",
    cabang: "JAKARTA",
    projectCount: 18,
    activeMp: 495,
    baseRate: 0.945,
    sampleProjects: [
      { code: "01142301", name: "APARTEMENT PIK TOKYO RIVERSIDE", mp: 109 },
      { code: "01390301", name: "MILLENNIUM CENTENNIAL CENTER", mp: 99 },
      { code: "01583101", name: "SAVYAVASA LUXURY APARTMENT", mp: 63 },
      { code: "01140601", name: "DARMAWANGSA SQUARE", mp: 32 },
    ],
  },
  {
    nuc: "CF0224",
    name: "YONGKI WIDYARI",
    role: "GM",
    supervisorName: "BAGUS ARIADI",
    supervisorNuc: "CF0742",
    cabang: "JAKARTA",
    projectCount: 14,
    activeMp: 470,
    baseRate: 0.935,
    sampleProjects: [
      { code: "01080101", name: "CIPUTRA WORLD JAKARTA ESTATE", mp: 55 },
      { code: "01080603", name: "CIPUTRA WORLD 2 JAKARTA - OFFICE", mp: 39 },
      { code: "01080910", name: "CIPUTRA INTL TOKOPEDIA TOWER", mp: 37 },
    ],
  },
  {
    nuc: "CF0472",
    name: "BAMBANG BASUKI RAHMAT",
    role: "GM",
    supervisorName: "BAGUS ARIADI",
    supervisorNuc: "CF0742",
    cabang: "JAKARTA",
    projectCount: 9,
    activeMp: 108,
    baseRate: 0.915,
    sampleProjects: [
      { code: "01070114", name: "APARTMENT U RESIDENCE 1 (PEST)", mp: 18 },
      { code: "01070116", name: "APARTEMENT U RESIDENCE 3&5", mp: 22 },
    ],
  },
  {
    nuc: "CF0783",
    name: "HENDI SAPUTRA",
    role: "OM",
    supervisorName: "JACKSON NAPITUPULU",
    supervisorNuc: "CF0779",
    cabang: "JAKARTA",
    projectCount: 8,
    activeMp: 265,
    baseRate: 0.91,
    sampleProjects: [
      { code: "01090607", name: "SEQUIS TOWER", mp: 85 },
      { code: "01610202", name: "LIVING WORLD KOTA WISATA", mp: 83 },
      { code: "01610201", name: "PACIFIC CENTURY PLACE", mp: 82 },
    ],
  },
  {
    nuc: "CF0757",
    name: "A MASDAR IRAWAN",
    role: "OM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAKARTA",
    projectCount: 7,
    activeMp: 313,
    baseRate: 0.928,
    sampleProjects: [
      { name: "PT TELKOM LANDMARK TOWER", mp: 185 },
      { name: "CIBINONG CITY MALL", mp: 95 },
      { name: "URBAN FOREST CIPETE", mp: 33 },
    ],
  },
  {
    nuc: "CF0630",
    name: "HERI EKA PUTRA",
    role: "OM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAKARTA",
    projectCount: 9,
    activeMp: 306,
    baseRate: 0.885,
    sampleProjects: [
      { name: "APARTMENT TAMAN RASUNA", mp: 99 },
      { code: "01390301", name: "MILLENNIUM CENTENNIAL CENTER", mp: 99 },
      { name: "GAMA TOWER", mp: 76 },
    ],
  },
  {
    nuc: "CF0683",
    name: "SUMARTONO",
    role: "OM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAKARTA",
    projectCount: 8,
    activeMp: 184,
    baseRate: 0.938,
    sampleProjects: [
      { name: "JAKARTA PREMIUM OUTLETS", mp: 59 },
      { name: "GANDARIA HEIGHTS APARTMENT", mp: 53 },
      { code: "THE BREEZE BSD CITY", mp: 46 },
    ],
  },
  {
    nuc: "CF0695",
    name: "ALPIAN",
    role: "FM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAKARTA",
    projectCount: 6,
    activeMp: 185,
    baseRate: 0.872,
    sampleProjects: [
      { code: "01142301", name: "APARTEMENT PIK TOKYO RIVERSIDE", mp: 109 },
      { code: "01142701", name: "GOLD COAST OFFICE", mp: 52 },
    ],
  },
  {
    nuc: "CF0709",
    name: "PUSPITABUNGA HATIHARAHAP",
    role: "FM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAKARTA",
    projectCount: 6,
    activeMp: 142,
    baseRate: 0.952,
    sampleProjects: [
      { code: "01583101", name: "SAVYAVASA LUXURY APARTMENT", mp: 63 },
      { name: "FIFTY SEVEN PROMENADE APARTMENT", mp: 34 },
    ],
  },
  {
    nuc: "CF0274",
    name: "MUHAMMAD AMIR YAHYA",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 7,
    activeMp: 307,
    baseRate: 0.941,
    sampleProjects: [
      { name: "MENARA BNI", mp: 161 },
      { name: "SENAYAN CITY MALL (INDOOR)", mp: 107 },
      { code: "01080603", name: "CIPUTRA WORLD 2 JAKARTA", mp: 39 },
    ],
  },
  {
    nuc: "CF0710",
    name: "ADE ROHADI",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 8,
    activeMp: 165,
    baseRate: 0.842,
    sampleProjects: [
      { name: "MAL ATRIUM SENEN", mp: 62 },
      { name: "THE MANSION KEMAYORAN", mp: 56 },
      { name: "PLAZA OLEOS", mp: 47 },
    ],
  },
  {
    nuc: "CF0618",
    name: "ARIFIN HIDAYAT",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 8,
    activeMp: 336,
    baseRate: 0.932,
    sampleProjects: [
      { name: "CENTRAL PARK MALL", mp: 229 },
      { name: "GEDUNG SARINAH THAMRIN", mp: 67 },
      { name: "UNIVERSITAS TARUMANAGARA", mp: 40 },
    ],
  },
  {
    nuc: "CF0785",
    name: "KASIH DAME TONGGO MARIHOT",
    role: "FM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 7,
    activeMp: 134,
    baseRate: 0.896,
    sampleProjects: [
      { name: "PURI MANSION APARTMENT", mp: 51 },
      { name: "PERMATA BERLIAN RESIDENCE", mp: 44 },
      { code: "01080910", name: "CIPUTRA INTL TOKOPEDIA TOWER", mp: 37 },
    ],
  },
  {
    nuc: "CF0749",
    name: "NUGROHO BAYUMURTI",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 7,
    activeMp: 201,
    baseRate: 0.919,
    sampleProjects: [
      { name: "KUNINGAN CITY MALL", mp: 70 },
      { name: "PUSAT GROSIR CILILITAN", mp: 69 },
      { name: "THE EAST TOWER", mp: 62 },
    ],
  },
  {
    nuc: "CF0423",
    name: "SUHERMAN",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAKARTA",
    projectCount: 9,
    activeMp: 459,
    baseRate: 0.948,
    sampleProjects: [
      { name: "GRAND INDONESIA - WEST MALL", mp: 211 },
      { name: "GRAND INDONESIA - EAST MALL", mp: 175 },
      { name: "THE CITY CENTER MENARA BATAVIA", mp: 73 },
    ],
  },
  {
    nuc: "CF0729",
    name: "SUYATNO",
    role: "FM",
    supervisorName: "ARIFIN HIDAYAT",
    supervisorNuc: "CF0618",
    cabang: "JAKARTA",
    projectCount: 8,
    activeMp: 240,
    baseRate: 0.831,
    sampleProjects: [
      { name: "CENTRAL PARK MALL", mp: 112 },
      { name: "GAMA TOWER", mp: 76 },
      { name: "TENANT AREA TELKOM LANDMARK", mp: 52 },
    ],
  },
  {
    nuc: "CF0769",
    name: "ZAINAL FIKRI",
    role: "FM",
    supervisorName: "BAMBANG BASUKI RAHMAT",
    supervisorNuc: "CF0472",
    cabang: "JAKARTA",
    projectCount: 6,
    activeMp: 64,
    baseRate: 0.785,
    sampleProjects: [
      { name: "MENARA SENTRAYA", mp: 45 },
      { name: "GP PLAZA", mp: 15 },
    ],
  },

  // JAWA BARAT
  {
    nuc: "CF0756",
    name: "RISMAN EFENDY",
    role: "OM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAWA BARAT",
    projectCount: 7,
    activeMp: 221,
    baseRate: 0.902,
    sampleProjects: [
      { name: "BANDUNG ELECTRONIC CENTRE", mp: 97 },
      { name: "PT INDOPOLY SWAKARSA CUT SHEET", mp: 77 },
      { name: "MALL GALUH MAS - KCP", mp: 47 },
    ],
  },
  {
    nuc: "CF0614",
    name: "MUHAMMAD KHAERUDIN",
    role: "OM",
    supervisorName: "SUPRAYITNO",
    supervisorNuc: "CF0772",
    cabang: "JAWA BARAT",
    projectCount: 6,
    activeMp: 127,
    baseRate: 0.876,
    sampleProjects: [
      { name: "GRAND METROPOLITAN BEKASI", mp: 53 },
      { name: "MALL METROPOLITAN BEKASI", mp: 48 },
      { name: "PAKUWON RESIDENCE BEKASI", mp: 26 },
    ],
  },
  {
    nuc: "CF0539",
    name: "SARIPUDIN",
    role: "FM",
    supervisorName: "RISMAN EFENDY",
    supervisorNuc: "CF0756",
    cabang: "JAWA BARAT",
    projectCount: 6,
    activeMp: 171,
    baseRate: 0.848,
    sampleProjects: [
      { name: "PT CENTRAL PROTEINA PRIMA", mp: 98 },
      { name: "RS ANNISA CIKARANG", mp: 40 },
      { name: "SENTRAL GROSIR CIKARANG", mp: 33 },
    ],
  },
  {
    nuc: "CF0354",
    name: "NURHASAN",
    role: "FM",
    supervisorName: "RISMAN EFENDY",
    supervisorNuc: "CF0756",
    cabang: "JAWA BARAT",
    projectCount: 5,
    activeMp: 177,
    baseRate: 0.914,
    sampleProjects: [
      { name: "PT INDOPOLY SWAKARSA CUT SHEET", mp: 77 },
      { name: "PT NIPPON INDOSARI PLANT CBT", mp: 60 },
      { name: "RS ANNISA CIKARANG", mp: 40 },
    ],
  },
  {
    nuc: "CF0099",
    name: "ADE ANA",
    role: "FM",
    supervisorName: "RISMAN EFENDY",
    supervisorNuc: "CF0756",
    cabang: "JAWA BARAT",
    projectCount: 7,
    activeMp: 132,
    baseRate: 0.862,
    sampleProjects: [
      { name: "PT NIPPON INDOSARI CORPINDO CKU", mp: 54 },
      { name: "D BOTANICA BANDUNG", mp: 31 },
      { name: "BALTOS BANDUNG", mp: 28 },
    ],
  },
  {
    nuc: "CF0108",
    name: "DENI PERMANA",
    role: "FM",
    supervisorName: "RISMAN EFENDY",
    supervisorNuc: "CF0756",
    cabang: "JAWA BARAT",
    projectCount: 5,
    activeMp: 55,
    baseRate: 0.778,
    sampleProjects: [
      { name: "PT POS PROPERTI BANDUNG", mp: 25 },
      { name: "BANDARA KERTAJATI - MAJALENGKA", mp: 16 },
      { name: "TENTH AVENUE", mp: 14 },
    ],
  },
  {
    nuc: "CF0396",
    name: "SUMARNA",
    role: "FM",
    supervisorName: "RISMAN EFENDY",
    supervisorNuc: "CF0756",
    cabang: "JAWA BARAT",
    projectCount: 4,
    activeMp: 105,
    baseRate: 0.892,
    sampleProjects: [
      { name: "BANDUNG ELECTRONIC CENTRE", mp: 97 },
      { name: "CV. IBCC BANDUNG", mp: 8 },
    ],
  },

  // JAWA TENGAH
  {
    nuc: "CF0165",
    name: "AGUNG ERNAWANTO",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAWA TENGAH",
    projectCount: 8,
    activeMp: 299,
    baseRate: 0.868,
    sampleProjects: [
      { name: "PT SANTOS JAYA ABADI SEMARANG", mp: 89 },
      { name: "QUEEN CITY MALL SEMARANG", mp: 85 },
      { name: "UDINUS SEMARANG", mp: 71 },
    ],
  },
  {
    nuc: "CF0455",
    name: "ANDI PRAMBUDI",
    role: "OM",
    supervisorName: "AGUNG ERNAWANTO",
    supervisorNuc: "CF0165",
    cabang: "JAWA TENGAH",
    projectCount: 6,
    activeMp: 220,
    baseRate: 0.841,
    sampleProjects: [
      { name: "PT SANTOS JAYA ABADI SEMARANG", mp: 89 },
      { name: "QUEEN CITY MALL SEMARANG", mp: 85 },
      { name: "RS COLUMBIA ASIA SEMARANG", mp: 46 },
    ],
  },
  {
    nuc: "CF0657",
    name: "AGUNG WARSITO",
    role: "FM",
    supervisorName: "AGUNG ERNAWANTO",
    supervisorNuc: "CF0165",
    cabang: "JAWA TENGAH",
    projectCount: 6,
    activeMp: 256,
    baseRate: 0.819,
    sampleProjects: [
      { name: "SAMATOR JAWA TENGAH", mp: 100 },
      { name: "QUEEN CITY MALL SEMARANG", mp: 85 },
      { name: "UDINUS SEMARANG", mp: 71 },
    ],
  },
  {
    nuc: "CF0531",
    name: "IFAN SUHENDRA",
    role: "FM",
    supervisorName: "AGUNG ERNAWANTO",
    supervisorNuc: "CF0165",
    cabang: "JAWA TENGAH",
    projectCount: 5,
    activeMp: 79,
    baseRate: 0.794,
    sampleProjects: [
      { name: "RITA MALL PURWOKERTO", mp: 33 },
      { name: "PAKUWON MALL SOLO BARU", mp: 27 },
      { name: "SHOPEE J-WALK YOGYAKARTA", mp: 19 },
    ],
  },
  {
    nuc: "CF0748",
    name: "DANANG NUR SYAHIRAN",
    role: "FM",
    supervisorName: "AGUNG ERNAWANTO",
    supervisorNuc: "CF0165",
    cabang: "JAWA TENGAH",
    projectCount: 4,
    activeMp: 50,
    baseRate: 0.722,
    sampleProjects: [
      { name: "RITA MALL PURWOKERTO", mp: 33 },
      { name: "APARTMENT UTTARA THE ICON", mp: 17 },
    ],
  },

  // JAWA TIMUR
  {
    nuc: "CF0520",
    name: "DOEDIK",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "JAWA TIMUR",
    projectCount: 9,
    activeMp: 391,
    baseRate: 0.934,
    sampleProjects: [
      { name: "PAKUWON MALL 2 SURABAYA", mp: 113 },
      { name: "SAMATOR JAWA TIMUR", mp: 113 },
      { name: "PASAR ATOM SURABAYA", mp: 99 },
    ],
  },
  {
    nuc: "CF0637",
    name: "SUPRAPTO ADI",
    role: "OM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 6,
    activeMp: 456,
    baseRate: 0.922,
    sampleProjects: [
      { name: "PT IMPLORA NEW SITE", mp: 165 },
      { name: "PT ARTA MEDIA TAMA", mp: 148 },
      { name: "PT SAMATOR INDONESIA TIMUR", mp: 143 },
    ],
  },
  {
    nuc: "CF0541",
    name: "MUHAMMAD ARIZAL BUSJRO",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 6,
    activeMp: 276,
    baseRate: 0.908,
    sampleProjects: [
      { name: "PAKUWON MALL 2 SURABAYA", mp: 113 },
      { name: "PT SANTOS JAYA ABADI SJA-1", mp: 90 },
      { name: "PT NIPPON SARIROTI PASURUAN", mp: 73 },
    ],
  },
  {
    nuc: "CF0345",
    name: "SLAMET ARIANTO",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 6,
    activeMp: 228,
    baseRate: 0.891,
    sampleProjects: [
      { name: "PASAR ATOM SURABAYA", mp: 99 },
      { name: "BG JUNCTION SURABAYA", mp: 84 },
      { name: "STUDIO FOODCOURT ROYAL PLAZA", mp: 45 },
    ],
  },
  {
    nuc: "CF0739",
    name: "ACHMAT YUSIANTO",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 5,
    activeMp: 115,
    baseRate: 0.879,
    sampleProjects: [
      { name: "RS PETROKIMIA GRESIK", mp: 44 },
      { name: "TELKOM LANDMARK MANYAR", mp: 43 },
      { name: "PAKUWON CITY MALL 1", mp: 28 },
    ],
  },
  {
    nuc: "CF0728",
    name: "HAIRUL QUMAR",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 6,
    activeMp: 119,
    baseRate: 0.846,
    sampleProjects: [
      { code: "01081002", name: "CIPUTRA WORLD SURABAYA II", mp: 66 },
      { name: "CIPUTRA WORLD OFFICE", mp: 25 },
      { name: "SPAZIO BUILDING", mp: 24 },
    ],
  },
  {
    nuc: "CF0775",
    name: "MUDRAWAN ARIS",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 5,
    activeMp: 190,
    baseRate: 0.916,
    sampleProjects: [
      { name: "PAKUWON MALL 2 SURABAYA", mp: 113 },
      { name: "PAKUWON MALL 1 SURABAYA", mp: 42 },
      { name: "TUNJUNGAN PLAZA 5 MALL", mp: 35 },
    ],
  },
  {
    nuc: "CF0725",
    name: "DEWI ROHMATUN NABILA",
    role: "FM",
    supervisorName: "DOEDIK",
    supervisorNuc: "CF0520",
    cabang: "JAWA TIMUR",
    projectCount: 5,
    activeMp: 200,
    baseRate: 0.958,
    sampleProjects: [
      { name: "PAKUWON MALL 2 SURABAYA", mp: 113 },
      { name: "STUDIO FOODCOURT ROYAL PLAZA", mp: 45 },
      { name: "PAKUWON MALL 1 SURABAYA", mp: 42 },
    ],
  },

  // SUMATERA
  {
    nuc: "CF0751",
    name: "SALMAN PARIS NASUTION",
    role: "OM",
    supervisorName: "JACKSON NAPITUPULU",
    supervisorNuc: "CF0779",
    cabang: "SUMATERA",
    projectCount: 6,
    activeMp: 201,
    baseRate: 0.896,
    sampleProjects: [
      { name: "INDOOR DELI PARK MALL MEDAN", mp: 95 },
      { name: "DELI PARK OUTDOOR", mp: 61 },
      { name: "PT NIPPON INDOSARI MEDAN", mp: 45 },
    ],
  },
  {
    nuc: "CF0502",
    name: "LISBETH HUTAURUK",
    role: "FM",
    supervisorName: "SALMAN PARIS NASUTION",
    supervisorNuc: "CF0751",
    cabang: "SUMATERA",
    projectCount: 5,
    activeMp: 228,
    baseRate: 0.874,
    sampleProjects: [
      { name: "CENTRE POINT MALL MEDAN", mp: 95 },
      { name: "INDOOR DELI PARK MALL MEDAN", mp: 95 },
      { name: "PALEMBANG ICON MALL", mp: 38 },
    ],
  },
  {
    nuc: "CF0773",
    name: "EDY SAPUTRA",
    role: "FM",
    supervisorName: "SALMAN PARIS NASUTION",
    supervisorNuc: "CF0751",
    cabang: "SUMATERA",
    projectCount: 4,
    activeMp: 93,
    baseRate: 0.798,
    sampleProjects: [
      { name: "RSU ROYAL PRIMA MEDAN", mp: 41 },
      { name: "RSU SYLVANI BINJAI", mp: 28 },
      { name: "POLLUX MALL MEISTERSTADT BATAM", mp: 24 },
    ],
  },

  // BALI
  {
    nuc: "CF0743",
    name: "BODI KENCANA",
    role: "OM",
    supervisorName: "YONGKI WIDYARI",
    supervisorNuc: "CF0224",
    cabang: "BALI",
    projectCount: 6,
    activeMp: 246,
    baseRate: 0.968,
    sampleProjects: [
      { name: "MALL GALERIA BALI", mp: 87 },
      { name: "PT BALI TURTLE ISLAND DEV", mp: 87 },
      { name: "ICON MALL BALI", mp: 72 },
    ],
  },
  {
    nuc: "CF0599",
    name: "I MADE GUNAWAN ADI SAPUTRA",
    role: "FM",
    supervisorName: "BODI KENCANA",
    supervisorNuc: "CF0743",
    cabang: "BALI",
    projectCount: 5,
    activeMp: 212,
    baseRate: 0.955,
    sampleProjects: [
      { name: "MALL GALERIA BALI", mp: 87 },
      { name: "PEPITO SUPERMARKET BALI", mp: 72 },
      { name: "LEVEL 21 MALL DENPASAR", mp: 53 },
    ],
  },
  {
    nuc: "CF0587",
    name: "IKADEK FRADITA ADRIANA",
    role: "FM",
    supervisorName: "BODI KENCANA",
    supervisorNuc: "CF0743",
    cabang: "BALI",
    projectCount: 5,
    activeMp: 217,
    baseRate: 0.942,
    sampleProjects: [
      { name: "MALL GALERIA BALI", mp: 87 },
      { name: "PT BALI TURTLE ISLAND DEV", mp: 87 },
      { name: "DISCOVERY MALL BALI", mp: 43 },
    ],
  },

  // KALIMANTAN
  {
    nuc: "CF0778",
    name: "JAMALUDDIN",
    role: "OM",
    supervisorName: "JACKSON NAPITUPULU",
    supervisorNuc: "CF0779",
    cabang: "KALIMANTAN",
    projectCount: 6,
    activeMp: 219,
    baseRate: 0.818,
    sampleProjects: [
      { name: "CENTRAL PARK BORNEO BAY", mp: 104 },
      { name: "GAIA BUMI RAYA CITY MALL", mp: 66 },
      { name: "BIG MALL SAMARINDA", mp: 49 },
    ],
  },
  {
    nuc: "CF0255",
    name: "HUSNI MUBARAK",
    role: "FM",
    supervisorName: "JAMALUDDIN",
    supervisorNuc: "CF0778",
    cabang: "KALIMANTAN",
    projectCount: 5,
    activeMp: 62,
    baseRate: 0.704,
    sampleProjects: [
      { name: "DUTA MALL PALANGKARAYA", mp: 33 },
      { name: "BORNEO CITY MALL SAMPIT", mp: 17 },
      { name: "BORNEO CITIMALL KETAPANG", mp: 12 },
    ],
  },

  // SULAWESI
  {
    nuc: "CF0267",
    name: "MAX TANGKUDUNG",
    role: "FM",
    supervisorName: "JACKSON NAPITUPULU",
    supervisorNuc: "CF0779",
    cabang: "SULAWESI",
    projectCount: 20,
    activeMp: 36,
    baseRate: 0.795,
    sampleProjects: [
      { name: "PLN - PLTP LAHENDONG I & II", mp: 18 },
      { name: "PLN - PLTP LAHENDONG III & IV", mp: 18 },
    ],
  },
  {
    nuc: "FM001-SLW",
    name: "MANAGER VACANT (SULAWESI)",
    role: "FM",
    supervisorName: "JACKSON NAPITUPULU",
    supervisorNuc: "CF0779",
    cabang: "SULAWESI",
    projectCount: 11,
    activeMp: 78,
    baseRate: 0.678,
    sampleProjects: [
      { name: "THE PARK KENDARI", mp: 38 },
      { name: "CITIMALL GORONTALO", mp: 25 },
      { name: "MENADO TOWN SQUARE", mp: 15 },
    ],
  },

  // MALUKU
  {
    nuc: "FM001-MLK",
    name: "MANAGER VACANT (MALUKU)",
    role: "FM",
    supervisorName: "JAMALUDDIN",
    supervisorNuc: "CF0778",
    cabang: "MALUKU",
    projectCount: 3,
    activeMp: 26,
    baseRate: 0.728,
    sampleProjects: [
      { name: "AMBON CITY CENTER", mp: 13 },
      { name: "TERMINAL PELABUHAN TERNATE", mp: 13 },
    ],
  },
]

// ── Date Helpers ──────────────────────────────────────────────────────────────
export const BOD_TODAY_ISO = "2026-12-15"
export const BOD_MONTH_START_ISO = "2026-12-01"

function parseIsoDay(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(y || 2026, (m || 12) - 1, d || 15)
}

function formatShortDate(iso: string): string {
  const dt = parseIsoDay(iso)
  return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

function formatRangeLabel(startIso: string, endIso: string): string {
  if (startIso === endIso) return formatShortDate(startIso) + ", " + startIso.slice(0, 4)
  return `${formatShortDate(startIso)} – ${formatShortDate(endIso)}, ${endIso.slice(0, 4)}`
}

function enumerateDays(startIso: string, endIso: string): string[] {
  const a = parseIsoDay(startIso)
  const b = parseIsoDay(endIso)
  const start = a <= b ? a : b
  const end = a <= b ? b : a
  const out: string[] = []
  const cur = new Date(start)
  // Cap at 60 simulated days for snappy UI responsiveness on large custom ranges
  let guard = 0
  while (cur <= end && guard < 60) {
    const y = cur.getFullYear()
    const m = String(cur.getMonth() + 1).padStart(2, "0")
    const d = String(cur.getDate()).padStart(2, "0")
    out.push(`${y}-${m}-${d}`)
    cur.setDate(cur.getDate() + 1)
    guard++
  }
  return out.length ? out : [BOD_TODAY_ISO]
}

function seededUnit(key: string): number {
  let h = 2166136261
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10000) / 10000
}

function statusColor(pct: number): string {
  if (pct < 85) return RED
  if (pct < 92) return ORANGE
  return GREEN
}

function statusLabel(pct: number): string {
  if (pct < 80) return "Critical"
  if (pct < 85) return "Poor"
  if (pct < 92) return "Watch"
  return "Healthy"
}

const ROLE_COLOR: Record<BodPicSeed["role"], string> = {
  GM: PURPLE,
  OM: BLUE,
  FM: TEAL,
}

// ── Deterministic Date-Aware Report Computation ───────────────────────────────
export function computeBodAttendanceReport(startIso: string, endIso: string) {
  const days = enumerateDays(startIso, endIso)
  const dayCount = days.length

  const picReports: BodPicReport[] = BOD_PIC_SEEDS.map((seed) => {
    let totalPresent = 0
    let totalLate = 0
    let totalAbsent = 0

    for (const day of days) {
      const dayOfWeek = parseIsoDay(day).getDay()
      const weekendDip = dayOfWeek === 0 || dayOfWeek === 6 ? -0.025 : 0
      const jitter = (seededUnit(`${seed.nuc}|${day}`) - 0.5) * 0.085
      const dayAttRate = Math.max(
        0.58,
        Math.min(0.99, seed.baseRate + weekendDip + jitter),
      )
      const presentShare = Math.max(0.75, Math.min(0.94, dayAttRate - 0.045))
      const present = Math.round(seed.activeMp * presentShare)
      const attendTotal = Math.round(seed.activeMp * dayAttRate)
      const late = Math.max(0, attendTotal - present)
      const absent = Math.max(0, seed.activeMp - present - late)

      totalPresent += present
      totalLate += late
      totalAbsent += absent
    }

    const scheduledShifts = totalPresent + totalLate + totalAbsent
    const attendancePct = scheduledShifts
      ? Number((((totalPresent + totalLate) / scheduledShifts) * 100).toFixed(1))
      : 0
    const latePct = scheduledShifts
      ? Number(((totalLate / scheduledShifts) * 100).toFixed(1))
      : 0
    const absentPct = scheduledShifts
      ? Number(((totalAbsent / scheduledShifts) * 100).toFixed(1))
      : 0
    const deltaJitter = Number(
      ((seededUnit(`delta|${seed.nuc}|${startIso}|${endIso}`) - 0.52) * 5.4).toFixed(1),
    )

    return {
      ...seed,
      present: totalPresent,
      late: totalLate,
      absent: totalAbsent,
      scheduledShifts,
      attendancePct,
      latePct,
      absentPct,
      deltaVsPrev: deltaJitter,
      worstProject: seed.sampleProjects[0]?.name || "-",
    }
  })

  // Group into branches and sort WORST -> BEST
  const branchMap = new Map<string, BodPicReport[]>()
  for (const p of picReports) {
    const arr = branchMap.get(p.cabang) ?? []
    arr.push(p)
    branchMap.set(p.cabang, arr)
  }

  const branchesUnsorted: Omit<BodBranchReport, "rankWorst">[] = Array.from(
    branchMap.entries(),
  ).map(([cabang, picsRaw]) => {
    const pics = [...picsRaw].sort((a, b) => a.attendancePct - b.attendancePct)
    const present = pics.reduce((s, p) => s + p.present, 0)
    const late = pics.reduce((s, p) => s + p.late, 0)
    const absent = pics.reduce((s, p) => s + p.absent, 0)
    const scheduledShifts = present + late + absent
    const totalMp = pics.reduce((s, p) => s + p.activeMp, 0)
    const totalProjects = pics.reduce((s, p) => s + p.projectCount, 0)
    const attendancePct = scheduledShifts
      ? Number((((present + late) / scheduledShifts) * 100).toFixed(1))
      : 0
    const absentPct = scheduledShifts
      ? Number(((absent / scheduledShifts) * 100).toFixed(1))
      : 0

    return {
      cabang,
      color: CABANG_COLOR[cabang] ?? ORANGE,
      totalProjects,
      totalMp,
      present,
      late,
      absent,
      scheduledShifts,
      attendancePct,
      absentPct,
      pics,
      worstPic: pics[0],
      bestPic: pics[pics.length - 1],
    }
  })

  // Sort ascending: lowest attendance % FIRST at top, best at bottom
  const branches: BodBranchReport[] = branchesUnsorted
    .sort((a, b) => a.attendancePct - b.attendancePct)
    .map((b, idx) => ({ ...b, rankWorst: idx + 1 }))

  const allPicsWorstFirst = [...picReports].sort(
    (a, b) => a.attendancePct - b.attendancePct,
  )

  // Compute per-project attendance linked to PIC Managers (worst first)
  const projGroupMap = new Map<
    string,
    {
      id: string
      code?: string
      name: string
      cabang: string
      activeMp: number
      managers: BodPicReport[]
    }
  >()

  for (const pic of picReports) {
    for (const sp of pic.sampleProjects) {
      const key = `${pic.cabang}::${sp.name}`
      const existing = projGroupMap.get(key)
      if (existing) {
        if (!existing.code && sp.code) existing.code = sp.code
        existing.activeMp = Math.max(existing.activeMp, sp.mp)
        if (!existing.managers.some((m) => m.nuc === pic.nuc)) {
          existing.managers.push(pic)
        }
      } else {
        projGroupMap.set(key, {
          id: key,
          code: sp.code,
          name: sp.name,
          cabang: pic.cabang,
          activeMp: sp.mp,
          managers: [pic],
        })
      }
    }
  }

  const allProjectsWorstFirst: BodProjectReport[] = Array.from(
    projGroupMap.values(),
  )
    .map((proj) => {
      const sortedMgrs = [...proj.managers].sort(
        (a, b) => a.attendancePct - b.attendancePct,
      )
      const primaryManager = sortedMgrs[0]
      const avgBaseRate =
        sortedMgrs.reduce((s, m) => s + m.baseRate, 0) / sortedMgrs.length

      let pPresent = 0
      let pLate = 0
      let pAbsent = 0
      for (const day of days) {
        const dow = parseIsoDay(day).getDay()
        const weekendDip = dow === 0 || dow === 6 ? -0.028 : 0
        const projBias = (seededUnit(`projbias|${proj.id}`) - 0.5) * 0.11
        const dayJitter = (seededUnit(`proj|${proj.id}|${day}`) - 0.5) * 0.08
        const attRate = Math.max(
          0.52,
          Math.min(0.99, avgBaseRate + projBias + weekendDip + dayJitter),
        )
        const presShare = Math.max(0.68, Math.min(0.94, attRate - 0.045))
        const pres = Math.round(proj.activeMp * presShare)
        const attTot = Math.round(proj.activeMp * attRate)
        const late = Math.max(0, attTot - pres)
        const abs = Math.max(0, proj.activeMp - pres - late)
        pPresent += pres
        pLate += late
        pAbsent += abs
      }

      const scheduledShifts = pPresent + pLate + pAbsent
      const attendancePct = scheduledShifts
        ? Number((((pPresent + pLate) / scheduledShifts) * 100).toFixed(1))
        : 0
      const absentPct = scheduledShifts
        ? Number(((pAbsent / scheduledShifts) * 100).toFixed(1))
        : 0

      return {
        id: proj.id,
        code: proj.code,
        name: proj.name,
        cabang: proj.cabang,
        activeMp: proj.activeMp,
        present: pPresent,
        late: pLate,
        absent: pAbsent,
        scheduledShifts,
        attendancePct,
        absentPct,
        primaryManager,
        managers: sortedMgrs,
      }
    })
    .sort((a, b) => a.attendancePct - b.attendancePct)

  const nationalPresent = branches.reduce((s, b) => s + b.present, 0)
  const nationalLate = branches.reduce((s, b) => s + b.late, 0)
  const nationalAbsent = branches.reduce((s, b) => s + b.absent, 0)
  const nationalTotalShifts = nationalPresent + nationalLate + nationalAbsent
  const nationalMp = branches.reduce((s, b) => s + b.totalMp, 0)
  const nationalPct = nationalTotalShifts
    ? Number((((nationalPresent + nationalLate) / nationalTotalShifts) * 100).toFixed(1))
    : 0

  return {
    dayCount,
    branches,
    allPicsWorstFirst,
    allProjectsWorstFirst,
    worstBranch: branches[0],
    bestBranch: branches[branches.length - 1],
    worstPic: allPicsWorstFirst[0],
    bestPic: allPicsWorstFirst[allPicsWorstFirst.length - 1],
    worstProject: allProjectsWorstFirst[0],
    bestProject: allProjectsWorstFirst[allProjectsWorstFirst.length - 1],
    nationalPresent,
    nationalLate,
    nationalAbsent,
    nationalTotalShifts,
    nationalMp,
    nationalPct,
  }
}

// ── Donut SVG Micro-Component ─────────────────────────────────────────────────
function AttendanceDonut({
  pct,
  present,
  late,
  absent,
  totalShifts,
  T,
}: {
  pct: number
  present: number
  late: number
  absent: number
  totalShifts: number
  T: any
}) {
  const size = 94
  const stroke = 10
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const presentLen = totalShifts ? (present / totalShifts) * c : 0
  const lateLen = totalShifts ? (late / totalShifts) * c : 0
  const absentLen = Math.max(0, c - presentLen - lateLen)
  const tone = statusColor(pct)

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={T.inputBg}
          strokeWidth={stroke}
        />
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          {presentLen > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={GREEN}
              strokeWidth={stroke}
              strokeDasharray={`${presentLen} ${c}`}
              strokeDashoffset={0}
              strokeLinecap="butt"
            />
          )}
          {lateLen > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={ORANGE}
              strokeWidth={stroke}
              strokeDasharray={`${lateLen} ${c}`}
              strokeDashoffset={-presentLen}
              strokeLinecap="butt"
            />
          )}
          {absentLen > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={RED}
              strokeWidth={stroke}
              strokeDasharray={`${absentLen} ${c}`}
              strokeDashoffset={-(presentLen + lateLen)}
              strokeLinecap="butt"
            />
          )}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          style={{
            color: tone,
            fontSize: 17,
            fontWeight: 900,
            fontFamily: FPOP,
            lineHeight: 1,
          }}
        >
          {pct}%
        </span>
        <span
          style={{
            color: T.textFaint,
            fontSize: 8,
            fontWeight: 800,
            marginTop: 2,
          }}
        >
          NATIONAL
        </span>
      </div>
    </div>
  )
}

// ── PIC Quick Detail Modal ────────────────────────────────────────────────────
function BodPicDetailModal({
  pic,
  rankWorst,
  totalPics,
  dateLabel,
  onClose,
  T,
}: {
  pic: BodPicReport
  rankWorst: number
  totalPics: number
  dateLabel: string
  onClose: () => void
  T: any
}) {
  const tone = statusColor(pic.attendancePct)
  const roleColor = ROLE_COLOR[pic.role]
  const waMsg = encodeURIComponent(
    `[BOD Attendance Follow-up]\nPIC: ${pic.name} (${pic.nuc})\nBranch: ${pic.cabang}\nPeriod: ${dateLabel}\nAttendance: ${pic.attendancePct}% (${pic.absent.toLocaleString()} Absent shifts)\nMohon segera koordinasi dengan Atasan (${pic.supervisorName}) terkait proyek prioritas: ${pic.worstProject}.`,
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: "rgba(0,0,0,0.58)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] rounded-t-3xl p-4 pb-6 max-h-[85vh] overflow-y-auto"
        style={{ background: T.card, borderTop: `1px solid ${T.cardBorder}` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span
            className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase"
            style={{ background: `${tone}18`, color: tone }}
          >
            PIC Rank #{rankWorst} of {totalPics} · Worst-First
          </span>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 16, color: T.textSub }} />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={photoFromName(pic.name)}
            alt={pic.name}
            className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
            style={{ border: `2px solid ${tone}` }}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <p
                style={{
                  color: T.text,
                  fontSize: 14,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                {pic.name}
              </p>
              <span
                className="px-1.5 py-0.5 rounded text-[8px] font-black"
                style={{ background: `${roleColor}18`, color: roleColor }}
              >
                {pic.role}
              </span>
            </div>
            <p style={{ color: T.textSub, fontSize: 10.5, fontWeight: 700 }}>
              NUC: {pic.nuc} · Branch: {pic.cabang}
            </p>
            <p style={{ color: T.textFaint, fontSize: 9.5 }}>
              Supervisor (Atasan): {pic.supervisorName} ({pic.supervisorNuc})
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p
              style={{
                color: tone,
                fontSize: 22,
                fontWeight: 900,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {pic.attendancePct}%
            </p>
            <p style={{ color: T.textFaint, fontSize: 8.5, marginTop: 2 }}>
              {statusLabel(pic.attendancePct)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Present", val: pic.present.toLocaleString(), col: GREEN },
            { label: "Late", val: pic.late.toLocaleString(), col: ORANGE },
            { label: "Absent", val: pic.absent.toLocaleString(), col: RED },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-2.5 rounded-xl text-center"
              style={{ background: `${stat.col}12`, border: `1px solid ${stat.col}28` }}
            >
              <p style={{ color: stat.col, fontSize: 15, fontWeight: 900, fontFamily: FPOP }}>
                {stat.val}
              </p>
              <p style={{ color: T.textSub, fontSize: 9, fontWeight: 700 }}>
                {stat.label} Shifts
              </p>
            </div>
          ))}
        </div>

        {/* Daily Attendance Mini-Trend Strip */}
        <div
          className="p-2.5 rounded-xl mb-3"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          <p style={{ color: T.textFaint, fontSize: 8.5, fontWeight: 800, marginBottom: 6 }}>
            7-DAY ATTENDANCE TREND · {pic.attendancePct}% AVG
          </p>
          <div className="grid grid-cols-7 gap-1.5 items-end" style={{ height: 42 }}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayLbl, i) => {
              const barPct = Math.round(
                Math.max(
                  58,
                  Math.min(
                    99,
                    pic.attendancePct + (seededUnit(`${pic.nuc}|trend|${i}`) - 0.5) * 9,
                  ),
                ),
              )
              const bCol = statusColor(barPct)
              return (
                <div key={dayLbl} className="flex flex-col items-center gap-0.5">
                  <div
                    className="w-full rounded-t"
                    style={{
                      height: Math.max(10, Math.round((barPct / 100) * 28)),
                      background: bCol,
                    }}
                  />
                  <span style={{ color: T.textFaint, fontSize: 7.5, fontWeight: 700 }}>
                    {dayLbl}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <p
          style={{
            color: T.text,
            fontSize: 11,
            fontWeight: 800,
            fontFamily: FPOP,
            marginBottom: 6,
          }}
        >
          Assigned Sites ({pic.projectCount} Projects · {pic.activeMp.toLocaleString()} Active MP)
        </p>
        <div
          className="rounded-xl overflow-hidden mb-4"
          style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
        >
          {pic.sampleProjects.map((proj, idx) => (
            <div
              key={proj.name}
              className="flex items-center justify-between px-3 py-2"
              style={{
                borderBottom:
                  idx < pic.sampleProjects.length - 1
                    ? `1px solid ${T.divider}`
                    : "none",
              }}
            >
              <div className="min-w-0 pr-2">
                <p
                  className="truncate"
                  style={{ color: T.text, fontSize: 10.5, fontWeight: 800 }}
                >
                  {proj.name}
                </p>
                {proj.code && (
                  <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                    Code: {proj.code}
                  </p>
                )}
              </div>
              <span
                className="px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  background: `${BLUE}15`,
                  color: BLUE,
                  fontSize: 9,
                  fontWeight: 800,
                }}
              >
                {proj.mp} MP
              </span>
            </div>
          ))}
        </div>

        <a
          href={`https://wa.me/?text=${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 font-black text-xs active:opacity-80"
          style={{ background: "#25D366", color: "white", textDecoration: "none" }}
        >
          <WhatsAppIcon sx={{ fontSize: 16 }} />
          Follow Up PIC via WhatsApp
        </a>
      </div>
    </div>
  )
}

// ── Main 1-Page BOD Executive Report Screen ───────────────────────────────────
export default function BodBranchAttendanceScreen({
  onBack,
  T,
}: {
  onBack: () => void
  T: any
}) {
  const [dateMode, setDateMode] = useState<BodDateMode>("month")
  const [singleDate, setSingleDate] = useState<string>(BOD_TODAY_ISO)
  const [rangeStart, setRangeStart] = useState<string>(BOD_MONTH_START_ISO)
  const [rangeEnd, setRangeEnd] = useState<string>(BOD_TODAY_ISO)
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>({})
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPic, setSelectedPic] = useState<BodPicReport | null>(null)
  const [showAllProjectReporting, setShowAllProjectReporting] = useState(false)
  const [projBranchFilter, setProjBranchFilter] = useState<string>("ALL")
  const [projSearch, setProjSearch] = useState("")
  const [projSortOrder, setProjSortOrder] = useState<"WORST" | "BEST">("WORST")
  const [showAllPicsReporting, setShowAllPicsReporting] = useState(false)
  const [picBranchFilter, setPicBranchFilter] = useState<string>("ALL")
  const [picSearch, setPicSearch] = useState("")
  const [picSortOrder, setPicSortOrder] = useState<"WORST" | "BEST">("WORST")

  const { effectiveStart, effectiveEnd } = useMemo(() => {
    if (dateMode === "today") {
      return { effectiveStart: BOD_TODAY_ISO, effectiveEnd: BOD_TODAY_ISO }
    }
    if (dateMode === "month") {
      return { effectiveStart: BOD_MONTH_START_ISO, effectiveEnd: BOD_TODAY_ISO }
    }
    if (dateMode === "single") {
      const d = singleDate || BOD_TODAY_ISO
      return { effectiveStart: d, effectiveEnd: d }
    }
    const s = rangeStart || BOD_MONTH_START_ISO
    const e = rangeEnd || BOD_TODAY_ISO
    return s <= e
      ? { effectiveStart: s, effectiveEnd: e }
      : { effectiveStart: e, effectiveEnd: s }
  }, [dateMode, singleDate, rangeStart, rangeEnd])

  const report = useMemo(
    () => computeBodAttendanceReport(effectiveStart, effectiveEnd),
    [effectiveStart, effectiveEnd],
  )

  const dateLabel = useMemo(
    () => formatRangeLabel(effectiveStart, effectiveEnd),
    [effectiveStart, effectiveEnd],
  )

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredBranches = useMemo(() => {
    if (!normalizedQuery) return report.branches
    return report.branches
      .map((br) => {
        const branchMatches = br.cabang.toLowerCase().includes(normalizedQuery)
        const matchingPics = branchMatches
          ? br.pics
          : br.pics.filter(
              (p) =>
                p.name.toLowerCase().includes(normalizedQuery) ||
                p.nuc.toLowerCase().includes(normalizedQuery) ||
                p.supervisorName.toLowerCase().includes(normalizedQuery),
            )
        if (!branchMatches && matchingPics.length === 0) return null
        return { ...br, pics: matchingPics }
      })
      .filter((x): x is BodBranchReport => x !== null)
  }, [report.branches, normalizedQuery])

  const chartData = useMemo(
    () =>
      report.branches.map((b) => ({
        cabang: b.cabang.replace("JAWA ", "J. "),
        fullCabang: b.cabang,
        pct: b.attendancePct,
        pctLabel: `${b.attendancePct}%`,
        absent: b.absent,
        mp: b.totalMp,
        worstPic: b.worstPic.name,
        fill: statusColor(b.attendancePct),
      })),
    [report.branches],
  )

  const isBranchExpanded = (cabang: string, rankWorst: number) => {
    if (normalizedQuery) return true
    if (expandedBranches[cabang] !== undefined) return expandedBranches[cabang]
    return rankWorst <= 2 // Top 2 worst branches expanded by default for immediate 1-page visibility
  }

  const toggleBranch = (cabang: string, rankWorst: number) => {
    const currentlyOpen = isBranchExpanded(cabang, rankWorst)
    setExpandedBranches((prev) => ({ ...prev, [cabang]: !currentlyOpen }))
  }

  const jumpToBranch = (cabang: string) => {
    setExpandedBranches((prev) => ({ ...prev, [cabang]: true }))
    const el = document.getElementById(`bod-branch-${cabang}`)
    el?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  const picRankSlice = report.allPicsWorstFirst.slice(0, 5)

  const filteredAllPics = useMemo(() => {
    const q = picSearch.trim().toLowerCase()
    const base = report.allPicsWorstFirst.filter((p) => {
      if (picBranchFilter !== "ALL" && p.cabang !== picBranchFilter) {
        return false
      }
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.nuc.toLowerCase().includes(q) ||
        p.cabang.toLowerCase().includes(q) ||
        p.supervisorName.toLowerCase().includes(q) ||
        p.worstProject.toLowerCase().includes(q)
      )
    })
    return picSortOrder === "WORST" ? base : [...base].reverse()
  }, [report.allPicsWorstFirst, picBranchFilter, picSearch, picSortOrder])

  const filteredAllProjects = useMemo(() => {
    const q = projSearch.trim().toLowerCase()
    const base = report.allProjectsWorstFirst.filter((p) => {
      if (projBranchFilter !== "ALL" && p.cabang !== projBranchFilter) {
        return false
      }
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.cabang.toLowerCase().includes(q) ||
        (p.code ?? "").toLowerCase().includes(q) ||
        p.managers.some(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.nuc.toLowerCase().includes(q),
        )
      )
    })
    return projSortOrder === "WORST" ? base : [...base].reverse()
  }, [report.allProjectsWorstFirst, projBranchFilter, projSearch, projSortOrder])

  if (showAllPicsReporting) {
    const worstInPicFilter =
      filteredAllPics.length > 0
        ? [...filteredAllPics].sort(
            (a, b) => a.attendancePct - b.attendancePct,
          )[0]
        : null

    return (
      <div
        style={{
          background: T.bg,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header - Same theme as All Project Reporting (WORST -> BEST) */}
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.cardBorder}` }}
        >
          <BatikBand height={10} opacity={0.85} />
          <div className="px-4 pt-2.5 pb-2.5 flex items-center gap-2.5">
            <button
              onClick={() => setShowAllPicsReporting(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 15,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  All PIC Manager Reporting
                </p>
                <span
                  className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase flex-shrink-0"
                  style={{
                    background: picSortOrder === "WORST" ? `${RED}18` : `${GREEN}18`,
                    color: picSortOrder === "WORST" ? RED : GREEN,
                  }}
                >
                  {picSortOrder === "WORST" ? "Worst → Best" : "Best → Worst"}
                </span>
              </div>
              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                {dateLabel} · {filteredAllPics.length} PICs · Direct BOD comparison
              </p>
            </div>
            <button
              onClick={() =>
                setPicSortOrder((o) => (o === "WORST" ? "BEST" : "WORST"))
              }
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[8.5px] font-black flex-shrink-0"
              style={{ background: `${ORANGE}15`, color: ORANGE }}
            >
              <SwapVertRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
              {picSortOrder === "WORST" ? "Worst ↑" : "Best ↓"}
            </button>
          </div>

          {/* Search & Branch Filter Pills */}
          <div className="px-4 pb-2.5 space-y-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
            >
              <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
              <input
                type="text"
                value={picSearch}
                onChange={(e) => setPicSearch(e.target.value)}
                placeholder="Search PIC manager, NUC, Atasan, or branch..."
                className="flex-1 bg-transparent outline-none"
                style={{ color: T.text, fontSize: 11 }}
              />
              {picSearch && (
                <button onClick={() => setPicSearch("")}>
                  <CloseRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                </button>
              )}
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              style={{ scrollbarWidth: "none" }}
            >
              {["ALL", ...report.branches.map((b) => b.cabang)].map((br) => {
                const active = picBranchFilter === br
                return (
                  <button
                    key={br}
                    onClick={() => setPicBranchFilter(br)}
                    className="px-2.5 py-1 rounded-full text-[9px] font-extrabold whitespace-nowrap flex-shrink-0 transition-all"
                    style={{
                      background: active ? ORANGE : T.inputBg,
                      color: active ? "white" : T.textSub,
                    }}
                  >
                    {br === "ALL" ? "All Branches" : br}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Scrollable All PIC List */}
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8 space-y-2.5"
          style={{ scrollbarWidth: "none" }}
        >
          {worstInPicFilter && (
            <button
              onClick={() => setSelectedPic(worstInPicFilter)}
              className="w-full text-left p-3 rounded-2xl active:scale-[0.99] transition-all"
              style={{
                background: `linear-gradient(135deg, ${RED}15 0%, ${ORANGE}08 100%)`,
                border: `1.5px solid ${RED}40`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase"
                  style={{ background: RED, color: "white" }}
                >
                  #1 Worst PIC in Filter
                </span>
                <span
                  style={{
                    color: RED,
                    fontSize: 16,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {worstInPicFilter.attendancePct}%
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <img
                  src={photoFromName(worstInPicFilter.name)}
                  alt={worstInPicFilter.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  style={{ border: `1.5px solid ${RED}` }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p
                      className="truncate"
                      style={{
                        color: T.text,
                        fontSize: 12,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {worstInPicFilter.name}
                    </p>
                    <span
                      className="px-1 rounded text-[7px] font-black flex-shrink-0"
                      style={{
                        background: `${ROLE_COLOR[worstInPicFilter.role]}18`,
                        color: ROLE_COLOR[worstInPicFilter.role],
                      }}
                    >
                      {worstInPicFilter.role}
                    </span>
                  </div>
                  <p className="truncate" style={{ color: T.textSub, fontSize: 9, fontWeight: 700 }}>
                    {worstInPicFilter.nuc} · {worstInPicFilter.cabang} · Sup: {worstInPicFilter.supervisorName}
                  </p>
                </div>
              </div>
            </button>
          )}

          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {filteredAllPics.length === 0 ? (
              <div className="py-10 text-center">
                <p style={{ color: T.textFaint, fontSize: 11 }}>
                  No PIC managers match your filter.
                </p>
              </div>
            ) : (
              filteredAllPics.map((pic, idx) => {
                const c = statusColor(pic.attendancePct)
                const rCol = ROLE_COLOR[pic.role]
                const pPct = pic.scheduledShifts
                  ? (pic.present / pic.scheduledShifts) * 100
                  : 0
                const lPct = pic.scheduledShifts
                  ? (pic.late / pic.scheduledShifts) * 100
                  : 0
                const aPct = pic.scheduledShifts
                  ? (pic.absent / pic.scheduledShifts) * 100
                  : 0

                return (
                  <button
                    key={pic.nuc}
                    onClick={() => setSelectedPic(pic)}
                    className="w-full text-left px-3 py-2.5 active:opacity-75 transition-all"
                    style={{
                      borderBottom:
                        idx < filteredAllPics.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                      background:
                        picSortOrder === "WORST" && idx === 0
                          ? `${RED}08`
                          : "transparent",
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[9px] font-black mt-1"
                        style={{
                          background: `${c}18`,
                          color: c,
                          fontFamily: FPOP,
                        }}
                      >
                        #{idx + 1}
                      </span>

                      <img
                        src={photoFromName(pic.name)}
                        alt={pic.name}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0 mt-0.5"
                        style={{ border: `1.5px solid ${c}` }}
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {pic.name}
                          </p>
                          <span
                            className="px-1 rounded text-[7px] font-black flex-shrink-0"
                            style={{ background: `${rCol}18`, color: rCol }}
                          >
                            {pic.role}
                          </span>
                        </div>
                        <p className="truncate" style={{ color: T.textSub, fontSize: 8.5, fontWeight: 700 }}>
                          {pic.nuc} · Sup: {pic.supervisorName}
                        </p>
                        <p className="truncate mt-0.5" style={{ color: T.textFaint, fontSize: 8 }}>
                          {pic.cabang} · {pic.projectCount} Projects · {pic.activeMp.toLocaleString()} MP ·{" "}
                          <span style={{ color: RED, fontWeight: 700 }}>
                            {pic.absent.toLocaleString()} abs
                          </span>
                        </p>
                        <div
                          className="h-1 rounded-full overflow-hidden flex mt-1.5"
                          style={{ background: T.inputBg }}
                        >
                          <div style={{ width: `${pPct}%`, background: GREEN }} />
                          <div style={{ width: `${lPct}%`, background: ORANGE }} />
                          <div style={{ width: `${aPct}%`, background: RED }} />
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0 flex items-center gap-1">
                        <div>
                          <p
                            style={{
                              color: c,
                              fontSize: 13.5,
                              fontWeight: 900,
                              fontFamily: FPOP,
                              lineHeight: 1.05,
                            }}
                          >
                            {pic.attendancePct}%
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                            {statusLabel(pic.attendancePct)}
                          </p>
                        </div>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 14, color: T.textFaint }}
                        />
                      </div>
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {selectedPic && (
          <BodPicDetailModal
            pic={selectedPic}
            rankWorst={
              report.allPicsWorstFirst.findIndex((p) => p.nuc === selectedPic.nuc) + 1
            }
            totalPics={report.allPicsWorstFirst.length}
            dateLabel={dateLabel}
            onClose={() => setSelectedPic(null)}
            T={T}
          />
        )}
      </div>
    )
  }

  if (showAllProjectReporting) {
    const worstInFiltered =
      filteredAllProjects.length > 0
        ? [...filteredAllProjects].sort(
            (a, b) => a.attendancePct - b.attendancePct,
          )[0]
        : null

    return (
      <div
        style={{
          background: T.bg,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          className="flex-shrink-0"
          style={{ background: T.card, borderBottom: `1px solid ${T.cardBorder}` }}
        >
          <BatikBand height={10} opacity={0.85} />
          <div className="px-4 pt-2.5 pb-2.5 flex items-center gap-2.5">
            <button
              onClick={() => setShowAllProjectReporting(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: T.inputBg }}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 15,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  All Project Reporting
                </p>
                <span
                  className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase"
                  style={{
                    background: projSortOrder === "WORST" ? `${RED}18` : `${GREEN}18`,
                    color: projSortOrder === "WORST" ? RED : GREEN,
                  }}
                >
                  {projSortOrder === "WORST" ? "Worst → Best" : "Best → Worst"}
                </span>
              </div>
              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                {dateLabel} · {filteredAllProjects.length} Projects · Manager shown per site
              </p>
            </div>
            <button
              onClick={() =>
                setProjSortOrder((o) => (o === "WORST" ? "BEST" : "WORST"))
              }
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[8.5px] font-black flex-shrink-0"
              style={{ background: `${ORANGE}15`, color: ORANGE }}
            >
              <SwapVertRoundedIcon sx={{ fontSize: 12, color: ORANGE }} />
              {projSortOrder === "WORST" ? "Worst ↑" : "Best ↓"}
            </button>
          </div>

          {/* Search & Branch Filter Pills */}
          <div className="px-4 pb-2.5 space-y-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
            >
              <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
              <input
                type="text"
                value={projSearch}
                onChange={(e) => setProjSearch(e.target.value)}
                placeholder="Search project, code, or manager name..."
                className="flex-1 bg-transparent outline-none"
                style={{ color: T.text, fontSize: 11 }}
              />
              {projSearch && (
                <button onClick={() => setProjSearch("")}>
                  <CloseRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
                </button>
              )}
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              style={{ scrollbarWidth: "none" }}
            >
              {["ALL", ...report.branches.map((b) => b.cabang)].map((br) => {
                const active = projBranchFilter === br
                return (
                  <button
                    key={br}
                    onClick={() => setProjBranchFilter(br)}
                    className="px-2.5 py-1 rounded-full text-[9px] font-extrabold whitespace-nowrap flex-shrink-0 transition-all"
                    style={{
                      background: active ? ORANGE : T.inputBg,
                      color: active ? "white" : T.textSub,
                    }}
                  >
                    {br === "ALL" ? "All Branches" : br}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Scrollable Project List */}
        <div
          className="flex-1 overflow-y-auto px-4 pt-3 pb-8 space-y-2.5"
          style={{ scrollbarWidth: "none" }}
        >
          {worstInFiltered && (
            <button
              onClick={() => setSelectedPic(worstInFiltered.primaryManager)}
              className="w-full text-left p-3 rounded-2xl active:scale-[0.99] transition-all"
              style={{
                background: `linear-gradient(135deg, ${RED}15 0%, ${ORANGE}08 100%)`,
                border: `1.5px solid ${RED}40`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase"
                  style={{ background: RED, color: "white" }}
                >
                  #1 Lowest Project in Filter
                </span>
                <span
                  style={{
                    color: RED,
                    fontSize: 16,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {worstInFiltered.attendancePct}%
                </span>
              </div>
              <p
                className="truncate"
                style={{
                  color: T.text,
                  fontSize: 12.5,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                {worstInFiltered.name}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <img
                  src={photoFromName(worstInFiltered.primaryManager.name)}
                  alt={worstInFiltered.primaryManager.name}
                  className="w-4 h-4 rounded-full object-cover flex-shrink-0"
                />
                <p className="truncate" style={{ color: T.textSub, fontSize: 9.5, fontWeight: 800 }}>
                  Manager: {worstInFiltered.primaryManager.name} ({worstInFiltered.primaryManager.role}) ·{" "}
                  {worstInFiltered.cabang}
                </p>
              </div>
            </button>
          )}

          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            {filteredAllProjects.length === 0 ? (
              <div className="py-10 text-center">
                <p style={{ color: T.textFaint, fontSize: 11 }}>
                  No projects match your filter.
                </p>
              </div>
            ) : (
              filteredAllProjects.map((proj, idx) => {
                const pColor = statusColor(proj.attendancePct)
                const mgr = proj.primaryManager
                const extraMgrs = proj.managers.length - 1
                const pPct = proj.scheduledShifts
                  ? (proj.present / proj.scheduledShifts) * 100
                  : 0
                const lPct = proj.scheduledShifts
                  ? (proj.late / proj.scheduledShifts) * 100
                  : 0
                const aPct = proj.scheduledShifts
                  ? (proj.absent / proj.scheduledShifts) * 100
                  : 0

                return (
                  <button
                    key={proj.id}
                    onClick={() => setSelectedPic(mgr)}
                    className="w-full text-left px-3 py-2.5 active:opacity-75 transition-all"
                    style={{
                      borderBottom:
                        idx < filteredAllProjects.length - 1
                          ? `1px solid ${T.divider}`
                          : "none",
                      background:
                        projSortOrder === "WORST" && idx === 0
                          ? `${RED}08`
                          : "transparent",
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[9px] font-black mt-0.5"
                        style={{
                          background: `${pColor}18`,
                          color: pColor,
                          fontFamily: FPOP,
                        }}
                      >
                        #{idx + 1}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 11,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {proj.name}
                          </p>
                        </div>

                        {/* Manager name right underneath project name */}
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <img
                            src={photoFromName(mgr.name)}
                            alt={mgr.name}
                            className="w-4 h-4 rounded-full object-cover flex-shrink-0"
                            style={{ border: `1px solid ${pColor}` }}
                          />
                          <p
                            className="truncate"
                            style={{
                              color: T.textSub,
                              fontSize: 9.5,
                              fontWeight: 800,
                            }}
                          >
                            Manager: {mgr.name}
                            {extraMgrs > 0 ? ` (+${extraMgrs} PIC)` : ""}
                          </p>
                          <span
                            className="px-1 rounded text-[7px] font-black flex-shrink-0"
                            style={{
                              background: `${ROLE_COLOR[mgr.role]}18`,
                              color: ROLE_COLOR[mgr.role],
                            }}
                          >
                            {mgr.role}
                          </span>
                        </div>

                        <p
                          className="truncate mt-0.5"
                          style={{ color: T.textFaint, fontSize: 8 }}
                        >
                          {proj.cabang}
                          {proj.code ? ` · ${proj.code}` : ""} · {proj.activeMp} MP ·{" "}
                          <span style={{ color: RED, fontWeight: 700 }}>
                            {proj.absent.toLocaleString()} abs
                          </span>
                        </p>

                        <div
                          className="h-1 rounded-full overflow-hidden flex mt-1.5"
                          style={{ background: T.inputBg }}
                        >
                          <div style={{ width: `${pPct}%`, background: GREEN }} />
                          <div style={{ width: `${lPct}%`, background: ORANGE }} />
                          <div style={{ width: `${aPct}%`, background: RED }} />
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0 flex items-center gap-1">
                        <div>
                          <p
                            style={{
                              color: pColor,
                              fontSize: 13.5,
                              fontWeight: 900,
                              fontFamily: FPOP,
                              lineHeight: 1.05,
                            }}
                          >
                            {proj.attendancePct}%
                          </p>
                          <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                            {statusLabel(proj.attendancePct)}
                          </p>
                        </div>
                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 14, color: T.textFaint }}
                        />
                      </div>
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {selectedPic && (
          <BodPicDetailModal
            pic={selectedPic}
            rankWorst={
              report.allPicsWorstFirst.findIndex((p) => p.nuc === selectedPic.nuc) + 1
            }
            totalPics={report.allPicsWorstFirst.length}
            dateLabel={dateLabel}
            onClose={() => setSelectedPic(null)}
            T={T}
          />
        )}
      </div>
    )
  }

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Fixed Header ── */}
      <div
        className="flex-shrink-0"
        style={{ background: T.card, borderBottom: `1px solid ${T.cardBorder}` }}
      >
        <BatikBand height={10} opacity={0.85} />
        <div className="px-4 pt-2.5 pb-2.5 flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: T.inputBg }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p
                className="truncate"
                style={{
                  color: T.text,
                  fontSize: 15,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                BOD Branch & PIC Report
              </p>
              <span
                className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase"
                style={{ background: `${RED}18`, color: RED }}
              >
                Worst → Best
              </span>
            </div>
            <p style={{ color: T.textFaint, fontSize: 9.5 }}>
              {dateLabel} · {report.dayCount} day{report.dayCount > 1 ? "s" : ""} ·{" "}
              {report.branches.length} Branches · {report.allPicsWorstFirst.length} PICs
            </p>
          </div>
          <AssessmentBadge color={ORANGE} />
        </div>

        {/* ── Interactive Date Mode Switcher ── */}
        <div className="px-4 pb-2.5">
          <div
            className="grid grid-cols-4 gap-1 p-1 rounded-xl"
            style={{ background: T.inputBg }}
          >
            {(
              [
                { id: "today", label: "Today" },
                { id: "month", label: "This Month" },
                { id: "single", label: "1 Date" },
                { id: "range", label: "Date Range" },
              ] as { id: BodDateMode; label: string }[]
            ).map((opt) => {
              const active = dateMode === opt.id
              return (
                <button
                  key={opt.id}
                  onClick={() => setDateMode(opt.id)}
                  className="py-1.5 rounded-lg text-[9.5px] font-extrabold transition-all"
                  style={{
                    background: active ? ORANGE : "transparent",
                    color: active ? "white" : T.textSub,
                  }}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>

          {dateMode === "single" && (
            <div
              className="mt-2 flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
            >
              <TodayRoundedIcon sx={{ fontSize: 15, color: ORANGE }} />
              <span style={{ color: T.textSub, fontSize: 10, fontWeight: 800 }}>
                Select Date:
              </span>
              <input
                type="date"
                value={singleDate}
                max="2026-12-31"
                min="2026-01-01"
                onChange={(e) => setSingleDate(e.target.value)}
                className="flex-1 bg-transparent text-right outline-none"
                style={{
                  color: T.text,
                  fontSize: 11,
                  fontWeight: 800,
                  fontFamily: FPOP,
                }}
              />
            </div>
          )}

          {dateMode === "range" && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div
                className="px-2.5 py-1.5 rounded-xl"
                style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
              >
                <p style={{ color: T.textFaint, fontSize: 8, fontWeight: 800 }}>
                  START DATE
                </p>
                <input
                  type="date"
                  value={rangeStart}
                  max="2026-12-31"
                  min="2026-01-01"
                  onChange={(e) => setRangeStart(e.target.value)}
                  className="w-full bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 10.5, fontWeight: 800 }}
                />
              </div>
              <div
                className="px-2.5 py-1.5 rounded-xl"
                style={{ background: T.inputBg, border: `1px solid ${T.cardBorder}` }}
              >
                <p style={{ color: T.textFaint, fontSize: 8, fontWeight: 800 }}>
                  END DATE
                </p>
                <input
                  type="date"
                  value={rangeEnd}
                  max="2026-12-31"
                  min="2026-01-01"
                  onChange={(e) => setRangeEnd(e.target.value)}
                  className="w-full bg-transparent outline-none"
                  style={{ color: T.text, fontSize: 10.5, fontWeight: 800 }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Scrollable 1-Page Executive Content ── */}
      <div
        className="flex-1 overflow-y-auto px-4 pt-3 pb-8 space-y-3"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── 1. BOD Spotlight: Worst Branch & Worst PIC Manager ── */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Worst Branch Card */}
          <button
            onClick={() => jumpToBranch(report.worstBranch.cabang)}
            className="text-left p-3 rounded-2xl relative overflow-hidden active:scale-[0.98] transition-all"
            style={{
              background: `linear-gradient(145deg, ${RED}16 0%, ${RED}05 100%)`,
              border: `1.5px solid ${RED}40`,
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase flex items-center gap-0.5"
                style={{ background: RED, color: "white" }}
              >
                <WarningRoundedIcon sx={{ fontSize: 10 }} />
                Worst Branch
              </span>
              <span style={{ color: RED, fontSize: 8.5, fontWeight: 900 }}>#1</span>
            </div>
            <p
              className="truncate"
              style={{
                color: T.text,
                fontSize: 12.5,
                fontWeight: 900,
                fontFamily: FPOP,
              }}
            >
              {report.worstBranch.cabang}
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span
                style={{
                  color: RED,
                  fontSize: 22,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1.05,
                }}
              >
                {report.worstBranch.attendancePct}%
              </span>
              <span style={{ color: T.textFaint, fontSize: 8.5, fontWeight: 700 }}>
                ({report.worstBranch.absent.toLocaleString()} abs)
              </span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden mt-2 mb-1.5"
              style={{ background: `${RED}22` }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${report.worstBranch.attendancePct}%`,
                  background: RED,
                }}
              />
            </div>
            <p className="truncate" style={{ color: T.textSub, fontSize: 8.5, fontWeight: 700 }}>
              Lowest PIC: {report.worstBranch.worstPic.name}
            </p>
          </button>

          {/* Worst PIC Manager Card (with Photo) */}
          <button
            onClick={() => setSelectedPic(report.worstPic)}
            className="text-left p-3 rounded-2xl relative overflow-hidden active:scale-[0.98] transition-all"
            style={{
              background: `linear-gradient(145deg, ${ORANGE}16 0%, ${RED}07 100%)`,
              border: `1.5px solid ${ORANGE}45`,
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase flex items-center gap-0.5"
                style={{ background: ORANGE, color: "white" }}
              >
                <TrendingDownRoundedIcon sx={{ fontSize: 10 }} />
                Worst PIC
              </span>
              <span
                className="px-1.5 py-0.5 rounded text-[7.5px] font-black"
                style={{
                  background: `${ROLE_COLOR[report.worstPic.role]}18`,
                  color: ROLE_COLOR[report.worstPic.role],
                }}
              >
                {report.worstPic.role}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src={photoFromName(report.worstPic.name)}
                alt={report.worstPic.name}
                className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
                style={{ border: `1.5px solid ${RED}` }}
              />
              <div className="min-w-0 flex-1">
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 10.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {report.worstPic.name}
                </p>
                <p className="truncate" style={{ color: T.textFaint, fontSize: 8 }}>
                  {report.worstPic.nuc} · {report.worstPic.cabang}
                </p>
              </div>
            </div>

            <div className="flex items-baseline justify-between mt-1.5">
              <span
                style={{
                  color: RED,
                  fontSize: 20,
                  fontWeight: 900,
                  fontFamily: FPOP,
                  lineHeight: 1.05,
                }}
              >
                {report.worstPic.attendancePct}%
              </span>
              <span style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
                {report.worstPic.absent.toLocaleString()} Absent · Tap
              </span>
            </div>
            <p className="truncate mt-0.5" style={{ color: T.textSub, fontSize: 8 }}>
              Sup: {report.worstPic.supervisorName}
            </p>
          </button>
        </div>

        {/* Contrast Benchmark Banner: Best Branch & Best PIC */}
        <div
          className="px-3 py-2 rounded-xl flex items-center justify-between gap-2"
          style={{
            background: `${GREEN}10`,
            border: `1px solid ${GREEN}28`,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <EmojiEventsRoundedIcon sx={{ fontSize: 15, color: GREEN }} />
            <div className="min-w-0">
              <p className="truncate" style={{ color: T.text, fontSize: 9.5, fontWeight: 800 }}>
                Best Branch:{" "}
                <span style={{ color: GREEN, fontWeight: 900 }}>
                  {report.bestBranch.cabang} ({report.bestBranch.attendancePct}%)
                </span>
              </p>
              <p className="truncate" style={{ color: T.textFaint, fontSize: 8.5 }}>
                Best PIC: {report.bestPic.name} ({report.bestPic.attendancePct}%)
              </p>
            </div>
          </div>
          <span
            className="px-2 py-0.5 rounded-full flex-shrink-0 text-[8px] font-black"
            style={{ background: `${GREEN}20`, color: GREEN }}
          >
            #{report.branches.length} BEST
          </span>
        </div>

        {/* Quick Lowest Project Alert Strip */}
        {report.worstProject && (
          <button
            onClick={() => setShowAllProjectReporting(true)}
            className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 active:opacity-80 transition-all"
            style={{
              background: `${RED}10`,
              border: `1px solid ${RED}30`,
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <WorkRoundedIcon sx={{ fontSize: 15, color: RED }} />
              <div className="min-w-0">
                <p className="truncate" style={{ color: T.text, fontSize: 9.5, fontWeight: 900 }}>
                  Lowest Project:{" "}
                  <span style={{ color: RED }}>{report.worstProject.name}</span>
                </p>
                <p className="truncate" style={{ color: T.textSub, fontSize: 8.5, fontWeight: 700 }}>
                  Manager: {report.worstProject.primaryManager.name} · {report.worstProject.cabang}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span
                style={{
                  color: RED,
                  fontSize: 12.5,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                {report.worstProject.attendancePct}%
              </span>
              <ChevronRightRoundedIcon sx={{ fontSize: 14, color: RED }} />
            </div>
          </button>
        )}

        {/* ── 2. National Executive Summary Donut ── */}
        <div
          className="p-3 rounded-2xl flex items-center gap-3"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <AttendanceDonut
            pct={report.nationalPct}
            present={report.nationalPresent}
            late={report.nationalLate}
            absent={report.nationalAbsent}
            totalShifts={report.nationalTotalShifts}
            T={T}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5">
              <DonutLargeRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
              <p
                style={{
                  color: T.text,
                  fontSize: 11.5,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                Workforce Attendance Summary
              </p>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                {
                  label: "Present",
                  val: report.nationalPresent,
                  col: GREEN,
                },
                {
                  label: "Late",
                  val: report.nationalLate,
                  col: ORANGE,
                },
                {
                  label: "Absent",
                  val: report.nationalAbsent,
                  col: RED,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="px-2 py-1.5 rounded-xl"
                  style={{ background: `${item.col}10` }}
                >
                  <p style={{ color: item.col, fontSize: 11.5, fontWeight: 900, fontFamily: FPOP }}>
                    {item.val.toLocaleString()}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 8, fontWeight: 700 }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <p style={{ color: T.textFaint, fontSize: 8.5, marginTop: 6 }}>
              Active MP: <strong>{report.nationalMp.toLocaleString()}</strong> · Scheduled Shifts:{" "}
              <strong>{report.nationalTotalShifts.toLocaleString()}</strong>
            </p>
          </div>
        </div>

        {/* ── 3. Visual Bar Diagram (Worst at Top → Best at Bottom) ── */}
        <div
          className="p-3 rounded-2xl"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <BarChartRoundedIcon sx={{ fontSize: 15, color: RED }} />
              <p
                style={{
                  color: T.text,
                  fontSize: 12,
                  fontWeight: 900,
                  fontFamily: FPOP,
                }}
              >
                Branch Ranking Chart (Worst → Best)
              </p>
            </div>
            <div className="flex items-center gap-2 text-[8px] font-bold">
              <span style={{ color: RED }}>● &lt;85%</span>
              <span style={{ color: ORANGE }}>● &lt;92%</span>
              <span style={{ color: GREEN }}>● ≥92%</span>
            </div>
          </div>

          <div style={{ width: "100%", height: Math.max(210, chartData.length * 26) }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 4, right: 40, left: 2, bottom: 0 }}
              >
                <XAxis
                  type="number"
                  domain={[55, 100]}
                  tick={{ fontSize: 9, fill: T.textFaint }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <YAxis
                  type="category"
                  dataKey="cabang"
                  width={82}
                  tick={{ fontSize: 9.5, fill: T.text, fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: `${ORANGE}10` }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const d = payload[0].payload
                    return (
                      <div
                        className="px-2.5 py-2 rounded-xl shadow-lg"
                        style={{
                          background: T.card,
                          border: `1px solid ${T.cardBorder}`,
                          fontSize: 10,
                        }}
                      >
                        <p style={{ color: T.text, fontWeight: 900, fontFamily: FPOP }}>
                          {d.fullCabang}: {d.pct}%
                        </p>
                        <p style={{ color: RED, fontWeight: 700 }}>
                          Absent: {d.absent.toLocaleString()} shifts ({d.mp.toLocaleString()} MP)
                        </p>
                        <p style={{ color: T.textFaint, fontSize: 9 }}>
                          Worst PIC: {d.worstPic}
                        </p>
                      </div>
                    )
                  }}
                />
                <Bar
                  dataKey="pct"
                  radius={[0, 6, 6, 0]}
                  barSize={15}
                  onClick={(entry) => {
                    if (entry?.fullCabang) jumpToBranch(entry.fullCabang)
                  }}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.fullCabang}
                      fill={entry.fill}
                      style={{ cursor: "pointer" }}
                    />
                  ))}
                  <LabelList
                    dataKey="pctLabel"
                    position="right"
                    style={{
                      fill: T.text,
                      fontSize: 9,
                      fontWeight: 900,
                      fontFamily: FPOP,
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── 3B. Lowest Projects Spotlight + All Project Reporting CTA ── */}
        <div
          className="p-3 rounded-2xl"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <WorkRoundedIcon sx={{ fontSize: 15, color: RED }} />
              <div className="min-w-0">
                <p
                  className="truncate"
                  style={{
                    color: T.text,
                    fontSize: 12,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Lowest Attendance Projects
                </p>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                  Worst projects & assigned Manager below each site
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAllProjectReporting(true)}
              className="flex items-center gap-0.5 px-2.5 py-1 rounded-full flex-shrink-0 active:opacity-75"
              style={{
                background: `${ORANGE}18`,
                border: `1px solid ${ORANGE}35`,
                color: ORANGE,
                fontSize: 8.5,
                fontWeight: 900,
              }}
            >
              All Project Reporting
              <ChevronRightRoundedIcon sx={{ fontSize: 12 }} />
            </button>
          </div>

          <div
            className="rounded-xl overflow-hidden"
            style={{ border: `1px solid ${T.cardBorder}` }}
          >
            {report.allProjectsWorstFirst.slice(0, 4).map((proj, idx) => {
              const pColor = statusColor(proj.attendancePct)
              const mgr = proj.primaryManager
              const extraMgrs = proj.managers.length - 1
              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedPic(mgr)}
                  className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 active:opacity-75 transition-all"
                  style={{
                    borderBottom:
                      idx < 3 ? `1px solid ${T.divider}` : "none",
                    background: idx === 0 ? `${RED}08` : "transparent",
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 text-[8.5px] font-black"
                    style={{
                      background: `${pColor}18`,
                      color: pColor,
                      fontFamily: FPOP,
                    }}
                  >
                    #{idx + 1}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p
                        className="truncate"
                        style={{
                          color: T.text,
                          fontSize: 10.5,
                          fontWeight: 900,
                          fontFamily: FPOP,
                        }}
                      >
                        {proj.name}
                      </p>
                      {idx === 0 && (
                        <span
                          className="px-1 rounded text-[6.5px] font-black flex-shrink-0 uppercase"
                          style={{ background: RED, color: "white" }}
                        >
                          LOWEST
                        </span>
                      )}
                    </div>

                    {/* Manager Name right below Project Name */}
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <img
                        src={photoFromName(mgr.name)}
                        alt={mgr.name}
                        className="w-4 h-4 rounded-full object-cover flex-shrink-0"
                        style={{ border: `1px solid ${pColor}` }}
                      />
                      <p
                        className="truncate"
                        style={{
                          color: T.textSub,
                          fontSize: 8.5,
                          fontWeight: 800,
                        }}
                      >
                        Manager: {mgr.name}
                        {extraMgrs > 0 ? ` (+${extraMgrs} PIC)` : ""}
                      </p>
                    </div>

                    <p style={{ color: T.textFaint, fontSize: 7.5, marginTop: 1 }}>
                      {proj.cabang} · {proj.activeMp} MP ·{" "}
                      <span style={{ color: RED, fontWeight: 700 }}>
                        {proj.absent.toLocaleString()} absent
                      </span>
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0 flex items-center gap-0.5">
                    <span
                      style={{
                        color: pColor,
                        fontSize: 13,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {proj.attendancePct}%
                    </span>
                    <ChevronRightRoundedIcon
                      sx={{ fontSize: 13, color: T.textFaint }}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── 4. Branch-by-Branch & Embedded PIC Managers (Worst First) ── */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <LocationCityRoundedIcon sx={{ fontSize: 15, color: ORANGE }} />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 12.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  Branches & Inside PIC Managers
                </p>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                  Sorted lowest attendance first · Tap branch to expand PICs
                </p>
              </div>
            </div>
          </div>

          {/* Search box */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-2.5"
            style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
          >
            <SearchRoundedIcon sx={{ fontSize: 15, color: T.textFaint }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search branch, PIC manager, NUC, or Atasan..."
              className="flex-1 bg-transparent outline-none"
              style={{ color: T.text, fontSize: 11 }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")}>
                <CloseRoundedIcon sx={{ fontSize: 14, color: T.textFaint }} />
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {filteredBranches.map((br) => {
              const open = isBranchExpanded(br.cabang, br.rankWorst)
              const brColor = statusColor(br.attendancePct)
              const pPct = br.scheduledShifts ? (br.present / br.scheduledShifts) * 100 : 0
              const lPct = br.scheduledShifts ? (br.late / br.scheduledShifts) * 100 : 0
              const aPct = br.scheduledShifts ? (br.absent / br.scheduledShifts) * 100 : 0

              return (
                <div
                  id={`bod-branch-${br.cabang}`}
                  key={br.cabang}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: T.card,
                    border: `1.5px solid ${
                      br.rankWorst === 1 ? `${RED}55` : T.cardBorder
                    }`,
                  }}
                >
                  {/* Branch Row Header */}
                  <button
                    onClick={() => toggleBranch(br.cabang, br.rankWorst)}
                    className="w-full text-left px-3 py-2.5 active:opacity-80 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-[10px] font-black"
                        style={{
                          background: `${brColor}18`,
                          color: brColor,
                          fontFamily: FPOP,
                        }}
                      >
                        #{br.rankWorst}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p
                            className="truncate"
                            style={{
                              color: T.text,
                              fontSize: 12.5,
                              fontWeight: 900,
                              fontFamily: FPOP,
                            }}
                          >
                            {br.cabang}
                          </p>
                          {br.rankWorst === 1 && (
                            <span
                              className="px-1.5 py-0.5 rounded text-[7px] font-black uppercase"
                              style={{ background: RED, color: "white" }}
                            >
                              WORST
                            </span>
                          )}
                          {br.rankWorst === report.branches.length && (
                            <span
                              className="px-1.5 py-0.5 rounded text-[7px] font-black uppercase"
                              style={{ background: GREEN, color: "white" }}
                            >
                              BEST
                            </span>
                          )}
                        </div>
                        <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                          {br.pics.length} PICs · {br.totalProjects} Projects ·{" "}
                          {br.totalMp.toLocaleString()} MP
                        </p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <p
                          style={{
                            color: brColor,
                            fontSize: 16,
                            fontWeight: 900,
                            fontFamily: FPOP,
                            lineHeight: 1,
                          }}
                        >
                          {br.attendancePct}%
                        </p>
                        <p style={{ color: RED, fontSize: 8, fontWeight: 800, marginTop: 2 }}>
                          {br.absent.toLocaleString()} absent
                        </p>
                      </div>

                      <ExpandMoreRoundedIcon
                        sx={{
                          fontSize: 18,
                          color: T.textFaint,
                          transform: open ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}
                      />
                    </div>

                    {/* Segmented Bar: Present / Late / Absent */}
                    <div
                      className="h-1.5 rounded-full overflow-hidden flex mt-2"
                      style={{ background: T.inputBg }}
                    >
                      <div style={{ width: `${pPct}%`, background: GREEN }} />
                      <div style={{ width: `${lPct}%`, background: ORANGE }} />
                      <div style={{ width: `${aPct}%`, background: RED }} />
                    </div>
                  </button>

                  {/* Expanded PIC Managers List inside this Branch */}
                  {open && (
                    <div
                      className="px-3 pb-2.5 pt-1"
                      style={{
                        borderTop: `1px solid ${T.divider}`,
                        background: `${T.inputBg}66`,
                      }}
                    >
                      <div className="flex items-center justify-between py-1">
                        <span
                          style={{
                            color: T.textFaint,
                            fontSize: 8,
                            fontWeight: 900,
                            letterSpacing: 0.4,
                          }}
                        >
                          PIC MANAGERS INSIDE {br.cabang} (WORST → BEST)
                        </span>
                        <span style={{ color: T.textFaint, fontSize: 8 }}>
                          Tap row for sites
                        </span>
                      </div>

                      <div
                        className="rounded-xl overflow-hidden"
                        style={{
                          background: T.card,
                          border: `1px solid ${T.cardBorder}`,
                        }}
                      >
                        {br.pics.map((pic, pIdx) => {
                          const picColor = statusColor(pic.attendancePct)
                          const rCol = ROLE_COLOR[pic.role]
                          const isGlobalWorst = pic.nuc === report.worstPic.nuc
                          return (
                            <button
                              key={pic.nuc}
                              onClick={() => setSelectedPic(pic)}
                              className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 active:opacity-75 transition-all"
                              style={{
                                borderBottom:
                                  pIdx < br.pics.length - 1
                                    ? `1px solid ${T.divider}`
                                    : "none",
                                background: isGlobalWorst ? `${RED}08` : "transparent",
                              }}
                            >
                              <div className="relative flex-shrink-0">
                                <img
                                  src={photoFromName(pic.name)}
                                  alt={pic.name}
                                  className="w-9 h-9 rounded-full object-cover"
                                  style={{ border: `1.5px solid ${picColor}` }}
                                />
                                <span
                                  className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-black"
                                  style={{ background: picColor, color: "white" }}
                                >
                                  {pIdx + 1}
                                </span>
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1">
                                  <p
                                    className="truncate"
                                    style={{
                                      color: T.text,
                                      fontSize: 10.5,
                                      fontWeight: 900,
                                      fontFamily: FPOP,
                                    }}
                                  >
                                    {pic.name}
                                  </p>
                                  <span
                                    className="px-1 py-0.2 rounded text-[7px] font-black flex-shrink-0"
                                    style={{
                                      background: `${rCol}18`,
                                      color: rCol,
                                    }}
                                  >
                                    {pic.role}
                                  </span>
                                  {isGlobalWorst && (
                                    <span
                                      className="px-1 rounded text-[6.5px] font-black flex-shrink-0"
                                      style={{ background: RED, color: "white" }}
                                    >
                                      #1 WORST PIC
                                    </span>
                                  )}
                                </div>
                                <p
                                  className="truncate"
                                  style={{ color: T.textFaint, fontSize: 8.5 }}
                                >
                                  {pic.nuc} · Sup: {pic.supervisorName}
                                </p>
                                <p
                                  className="truncate"
                                  style={{ color: T.textSub, fontSize: 8 }}
                                >
                                  {pic.projectCount} Projects · {pic.activeMp} MP ·{" "}
                                  <span style={{ color: RED, fontWeight: 700 }}>
                                    {pic.absent.toLocaleString()} abs
                                  </span>
                                </p>
                              </div>

                              <div className="text-right flex-shrink-0 flex items-center gap-1">
                                <div>
                                  <p
                                    style={{
                                      color: picColor,
                                      fontSize: 12.5,
                                      fontWeight: 900,
                                      fontFamily: FPOP,
                                    }}
                                  >
                                    {pic.attendancePct}%
                                  </p>
                                  <p style={{ color: T.textFaint, fontSize: 7.5 }}>
                                    {statusLabel(pic.attendancePct)}
                                  </p>
                                </div>
                                <ChevronRightRoundedIcon
                                  sx={{ fontSize: 14, color: T.textFaint }}
                                />
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* ── 5. Cross-Branch Bottom PIC Manager Watchlist ── */}
        <div
          className="p-3 rounded-2xl"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <GroupsRoundedIcon sx={{ fontSize: 15, color: RED }} />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontSize: 11.5,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  National PIC Manager Ranking (Worst → Best)
                </p>
                <p style={{ color: T.textFaint, fontSize: 8.5 }}>
                  Direct BOD comparison across all {report.allPicsWorstFirst.length} PICs
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAllPicsReporting(true)}
              className="flex items-center gap-0.5 px-2.5 py-1 rounded-full text-[8.5px] font-black flex-shrink-0 active:opacity-75"
              style={{
                background: `${ORANGE}18`,
                border: `1px solid ${ORANGE}35`,
                color: ORANGE,
              }}
            >
              Show All ({report.allPicsWorstFirst.length})
              <ChevronRightRoundedIcon sx={{ fontSize: 12 }} />
            </button>
          </div>

          <div
            className="rounded-xl overflow-hidden"
            style={{ border: `1px solid ${T.cardBorder}` }}
          >
            {picRankSlice.map((pic, idx) => {
              const c = statusColor(pic.attendancePct)
              return (
                <button
                  key={pic.nuc}
                  onClick={() => setSelectedPic(pic)}
                  className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 active:opacity-75"
                  style={{
                    borderBottom:
                      idx < picRankSlice.length - 1
                        ? `1px solid ${T.divider}`
                        : "none",
                  }}
                >
                  <span
                    className="w-5 text-center flex-shrink-0 font-black"
                    style={{
                      color: idx < 3 ? RED : T.textFaint,
                      fontSize: 10,
                      fontFamily: FPOP,
                    }}
                  >
                    #{idx + 1}
                  </span>
                  <img
                    src={photoFromName(pic.name)}
                    alt={pic.name}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    style={{ border: `1.5px solid ${c}` }}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="truncate"
                      style={{
                        color: T.text,
                        fontSize: 10.5,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {pic.name}
                    </p>
                    <p className="truncate" style={{ color: T.textFaint, fontSize: 8 }}>
                      {pic.cabang} · {pic.nuc} · {pic.activeMp} MP
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      style={{
                        color: c,
                        fontSize: 12.5,
                        fontWeight: 900,
                        fontFamily: FPOP,
                      }}
                    >
                      {pic.attendancePct}%
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {selectedPic && (
        <BodPicDetailModal
          pic={selectedPic}
          rankWorst={
            report.allPicsWorstFirst.findIndex((p) => p.nuc === selectedPic.nuc) + 1
          }
          totalPics={report.allPicsWorstFirst.length}
          dateLabel={dateLabel}
          onClose={() => setSelectedPic(null)}
          T={T}
        />
      )}
    </div>
  )
}

function AssessmentBadge({ color }: { color: string }) {
  return (
    <div
      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: `${color}15` }}
    >
      <CalendarMonthRoundedIcon sx={{ fontSize: 17, color }} />
    </div>
  )
}
