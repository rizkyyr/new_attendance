# Application SVG Icons Catalog

Folder ini berisi seluruh icon yang digunakan di dalam aplikasi Attendance Management ini dalam format `.svg` murni (standalone SVG files).

- **Total Icon:** 121 file `.svg`
- **Tipe Format:** Standalone SVG murni (`<svg xmlns="..." viewBox="0 0 24 24">`)
- **Bukan Link / CDN:** Semua file tersimpan lokal secara utuh di dalam project ini.

---

## Cara Menggunakan atau Mengubah Icon

1. **Mengubah / Menimpa Icon**:
   - Buka file `.svg` terkait di dalam folder `icons/` (atau `src/icons/svg/`).
   - Edit elemen `<path>` atau koordinat SVG menggunakan teks editor atau aplikasi grafis (Figma, Adobe Illustrator, Inkscape).
   - Simpan file, perubahan akan langsung tersedia untuk digunakan.

2. **Penggunaan di Kode React**:
   - Setiap icon utama memiliki wrapper komponen React lokal di `src/icons/` (misalnya `@/icons/LocationCityRounded`).
   - Dapat diimpor langsung tanpa dependensi `@mui/icons-material`:
     ```tsx
     import LocationCityRoundedIcon from "@/icons/LocationCityRounded"
     ```

3. **Penggunaan Langsung sebagai File SVG**:
   - Dapat disematkan via tag `<img>` atau CSS background:
     ```html
     <img src="/icons/LocationCityRounded.svg" width="24" height="24" alt="Building" />
     ```

---

## Daftar Lengkap File Icon (.svg)

| No | Nama File | Tipe / Kategori |
|---|---|---|
| 1 | `AccessTimeRounded.svg` | Waktu & Jadwal |
| 2 | `AccountBalanceRounded.svg` | Pengguna & Manpower |
| 3 | `AccountBalanceWalletRounded.svg` | Pengguna & Manpower |
| 4 | `AccountCircleRounded.svg` | Pengguna & Manpower |
| 5 | `AddCircleOutlineRounded.svg` | Fitur & Umum |
| 6 | `AddCircleRounded.svg` | Fitur & Umum |
| 7 | `AddPhotoAlternateRounded.svg` | Fitur & Umum |
| 8 | `AddRounded.svg` | Fitur & Umum |
| 9 | `AddTaskRounded.svg` | Fitur & Umum |
| 10 | `AppsRounded.svg` | Fitur & Umum |
| 11 | `ArrowBackRounded.svg` | Navigasi & Panah |
| 12 | `ArrowForwardRounded.svg` | Navigasi & Panah |
| 13 | `ArrowLeft.svg` | Navigasi & Panah |
| 14 | `ArrowRight.svg` | Navigasi & Panah |
| 15 | `ArticleRounded.svg` | Fitur & Umum |
| 16 | `AssessmentRounded.svg` | Statistik & Grafik |
| 17 | `AssignmentRounded.svg` | Fitur & Umum |
| 18 | `AssignmentTurnedInRounded.svg` | Fitur & Umum |
| 19 | `BadgeRounded.svg` | Fitur & Umum |
| 20 | `BarChartRounded.svg` | Statistik & Grafik |
| 21 | `BeachAccessRounded.svg` | Fitur & Umum |
| 22 | `CalendarMonthRounded.svg` | Waktu & Jadwal |
| 23 | `CalendarTodayRounded.svg` | Waktu & Jadwal |
| 24 | `CameraAltRounded.svg` | Fitur & Umum |
| 25 | `CampaignRounded.svg` | Fitur & Umum |
| 26 | `CancelRounded.svg` | Status & Aksi |
| 27 | `CelebrationRounded.svg` | Fitur & Umum |
| 28 | `ChatBubbleOutlineRounded.svg` | Komunikasi & Kontak |
| 29 | `Check.svg` | Status & Aksi |
| 30 | `CheckCircleRounded.svg` | Status & Aksi |
| 31 | `CheckRounded.svg` | Status & Aksi |
| 32 | `ChevronDown.svg` | Navigasi & Panah |
| 33 | `ChevronLeft.svg` | Navigasi & Panah |
| 34 | `ChevronLeftRounded.svg` | Navigasi & Panah |
| 35 | `ChevronRight.svg` | Navigasi & Panah |
| 36 | `ChevronRightRounded.svg` | Navigasi & Panah |
| 37 | `ChevronUp.svg` | Navigasi & Panah |
| 38 | `Circle.svg` | Fitur & Umum |
| 39 | `CloseRounded.svg` | Status & Aksi |
| 40 | `ContactPhoneRounded.svg` | Komunikasi & Kontak |
| 41 | `DarkModeRounded.svg` | Fitur & Umum |
| 42 | `DoneAllRounded.svg` | Fitur & Umum |
| 43 | `DonutLargeRounded.svg` | Fitur & Umum |
| 44 | `DownloadRounded.svg` | Fitur & Umum |
| 45 | `DrawRounded.svg` | Fitur & Umum |
| 46 | `EditCalendarRounded.svg` | Waktu & Jadwal |
| 47 | `EditRounded.svg` | Fitur & Umum |
| 48 | `ElectricBoltRounded.svg` | Fitur & Umum |
| 49 | `EmailRounded.svg` | Komunikasi & Kontak |
| 50 | `EmojiEventsRounded.svg` | Fitur & Umum |
| 51 | `EngineeringRounded.svg` | Fitur & Umum |
| 52 | `EventAvailableRounded.svg` | Fitur & Umum |
| 53 | `EventNoteRounded.svg` | Fitur & Umum |
| 54 | `ExpandMoreRounded.svg` | Fitur & Umum |
| 55 | `FactCheckRounded.svg` | Status & Aksi |
| 56 | `FamilyRestroomRounded.svg` | Fitur & Umum |
| 57 | `FilterListRounded.svg` | Fitur & Umum |
| 58 | `FingerprintRounded.svg` | Fitur & Umum |
| 59 | `FlightRounded.svg` | Fitur & Umum |
| 60 | `FolderRounded.svg` | Fitur & Umum |
| 61 | `ForumRounded.svg` | Fitur & Umum |
| 62 | `GavelRounded.svg` | Fitur & Umum |
| 63 | `GpsFixedRounded.svg` | Fitur & Umum |
| 64 | `GripVertical.svg` | Fitur & Umum |
| 65 | `GroupAddRounded.svg` | Pengguna & Manpower |
| 66 | `Groups2Rounded.svg` | Pengguna & Manpower |
| 67 | `GroupsRounded.svg` | Pengguna & Manpower |
| 68 | `HistoryRounded.svg` | Fitur & Umum |
| 69 | `HomeRounded.svg` | Fitur & Umum |
| 70 | `HourglassEmptyRounded.svg` | Fitur & Umum |
| 71 | `InfoRounded.svg` | Fitur & Umum |
| 72 | `Inventory2Rounded.svg` | Fitur & Umum |
| 73 | `LightModeRounded.svg` | Fitur & Umum |
| 74 | `LocalFireDepartmentRounded.svg` | Fitur & Umum |
| 75 | `LocalHospitalRounded.svg` | Fitur & Umum |
| 76 | `LocationCityRounded.svg` | Lokasi & Tempat |
| 77 | `LocationOnRounded.svg` | Lokasi & Tempat |
| 78 | `LoginRounded.svg` | Fitur & Umum |
| 79 | `LogoutRounded.svg` | Fitur & Umum |
| 80 | `ManageAccountsRounded.svg` | Pengguna & Manpower |
| 81 | `Minus.svg` | Fitur & Umum |
| 82 | `MonitorHeartRounded.svg` | Fitur & Umum |
| 83 | `MoreHorizRounded.svg` | Fitur & Umum |
| 84 | `MoreHorizontal.svg` | Fitur & Umum |
| 85 | `NavigationRounded.svg` | Fitur & Umum |
| 86 | `NightlightRounded.svg` | Fitur & Umum |
| 87 | `NotificationsRounded.svg` | Fitur & Umum |
| 88 | `OpenInNewRounded.svg` | Fitur & Umum |
| 89 | `PanelLeft.svg` | Fitur & Umum |
| 90 | `PeopleAltRounded.svg` | Pengguna & Manpower |
| 91 | `PersonAddRounded.svg` | Pengguna & Manpower |
| 92 | `PersonOffRounded.svg` | Pengguna & Manpower |
| 93 | `PersonRounded.svg` | Pengguna & Manpower |
| 94 | `PhoneRounded.svg` | Komunikasi & Kontak |
| 95 | `PlaceRounded.svg` | Lokasi & Tempat |
| 96 | `QrCode2Rounded.svg` | Fitur & Umum |
| 97 | `QrCodeScannerRounded.svg` | Fitur & Umum |
| 98 | `RefreshRounded.svg` | Fitur & Umum |
| 99 | `ReplyRounded.svg` | Fitur & Umum |
| 100 | `ReportProblemRounded.svg` | Fitur & Umum |
| 101 | `ScheduleRounded.svg` | Waktu & Jadwal |
| 102 | `SchoolRounded.svg` | Fitur & Umum |
| 103 | `Search.svg` | Fitur & Umum |
| 104 | `SearchRounded.svg` | Fitur & Umum |
| 105 | `SendRounded.svg` | Fitur & Umum |
| 106 | `StarRounded.svg` | Fitur & Umum |
| 107 | `SwapHorizRounded.svg` | Fitur & Umum |
| 108 | `TodayRounded.svg` | Waktu & Jadwal |
| 109 | `TrendingDownRounded.svg` | Statistik & Grafik |
| 110 | `TrendingUpRounded.svg` | Statistik & Grafik |
| 111 | `UploadFileRounded.svg` | Fitur & Umum |
| 112 | `VisibilityRounded.svg` | Fitur & Umum |
| 113 | `WarningAmberRounded.svg` | Fitur & Umum |
| 114 | `WarningRounded.svg` | Fitur & Umum |
| 115 | `WbCloudyRounded.svg` | Fitur & Umum |
| 116 | `WbSunnyRounded.svg` | Fitur & Umum |
| 117 | `WcRounded.svg` | Fitur & Umum |
| 118 | `WhatsApp.svg` | Komunikasi & Kontak |
| 119 | `WorkHistoryRounded.svg` | Fitur & Umum |
| 120 | `WorkRounded.svg` | Fitur & Umum |
| 121 | `X.svg` | Fitur & Umum |
