# Mobile Attendance & Operations Management App (UI/UX Design Prototype)

Desain aplikasi mobile (*interactive UI/UX prototype*) untuk sistem **Absensi & Manajemen Operasional Proyek** berbasis **React + TypeScript + Vite + Tailwind CSS**. Aplikasi ini dirancang untuk memantau kehadiran *manpower*, kunjungan manajemen lapangan (*RKB / Visit Board*), evaluasi performa regional, pelaporan temuan & kebersihan (*CFtalk / CTalk*), pengajuan & persetujuan (*Approval*), hingga pemantauan fasilitas secara *real-time* dalam tampilan antarmuka mobile (Light & Dark Mode).

---

## ✨ Fitur Utama Aplikasi

### 1. Absensi & Jadwal Kerja (*Attendance & Shift Management*)
* **Check-In / Check-Out Berbasis GPS & Kamera (`CheckInPage` / `AttendanceScreen`)**: Pencatatan absensi masuk dan pulang lengkap dengan peta lokasi (*geofencing*), jam real-time, serta pembagian 3 shift (*Morning Shift*, *Afternoon Shift*, *Night Shift*).
* **Riwayat & Kalender Kehadiran (`MyAttendanceScreen`, `AbsensiHistoriScreen`, `KalenderScreen`)**: Rekapitulasi kehadiran pribadi harian, bulanan, hingga tahunan beserta kalender absensi interaktif.
* **Drill-Down Absensi Nasional & Cabang (`AbsensiDrillScreen`)**: Monitoring persentase kehadiran per cabang dan per proyek secara nasional.

### 2. Management Insight, BOD Report & Visit Reporting (`ManagementInsightScreen`, `BodBranchAttendanceScreen`)
* **BOD Branch & PIC Attendance Report (`BodBranchAttendanceScreen`)**: Laporan eksekutif 1 halaman khusus Client & BOD dengan urutan ranking **Terburuk di Atas ➔ Terbaik di Bawah**, filter tanggal interaktif (**Today**, **This Month**, **1 Date**, dan **Date Range / Start–End Date**), kartu spotlight **Worst Branch #1**, **Worst PIC Manager #1**, & **Lowest Project #1**, daftar **Lowest Attendance Projects** dan halaman **All Project Reporting** yang menampilkan **nama Manager di bawah setiap nama project**, serta halaman khusus **All PIC Manager Reporting (`Worst → Best`)** saat menekan `Show All` pada *National PIC Manager Ranking*, lengkap dengan diagram **National Attendance Donut** & **Recharts Branch Comparison Bar Chart**, daftar **PIC Manager di dalam setiap cabang**, foto profil, NUC, Supervisor/Atasan, tren kehadiran 7 hari, detail site/proyek, serta tombol follow-up WhatsApp.
* **Visit RKB Summary (*Planning vs Realization*)**: Pemantauan target kunjungan harian dan bulanan (*Routine*, *Meeting*, *Inspection/Sidak*) dengan indikator progres real-time.
* **On-Site Manager Attendance Detail**: Daftar manager yang sudah *Checked In* dan *Not Checked In* lengkap dengan **lokasi absen terakhir** (*Last Recorded Attendance*), **jam check-in/check-out**, serta tombol pengingat langsung via WhatsApp.
* **Project Visit Board & Diskusi Internal**: Direktori proyek per cabang/zona, laporan aktivitas kunjungan manajemen beserta foto dokumentasi, dan kolom diskusi/balasan bergaya grup chat internal.
* **Regional & Project Attendance Ranking**: Evaluasi performa absensi berjenjang (**Manpower ➔ Project ➔ Regional**) untuk melihat cabang terbaik dan terburuk, lengkap dengan rincian *Present*, *Late*, dan *Absent* per proyek serta nama *Operation Manager (OM)*.
* **Periodic RKB Branch Analysis (`BranchRKBPeriodicScreen`)**: Ringkasan eksekutif kepemilikan dan realisasi RKB periodik per cabang.
* **People Ranking & Tenure**: Peringkat kedisiplinan absensi (*Best Attendance* & *Needs Attention*) dan masa kerja (*Join Tenure*) seluruh manpower.

### 3. Manajemen Jadwal & SDM (`MgmtScreen`, `PeoplePulseScreen`, `ProjectListScreen`)
* **People Pulse / Human Capital (`PeoplePulseScreen`)**: Direktori lengkap data *manpower*, struktur organisasi proyek, status kehadiran, dan profil detail karyawan (`MPDetail`).
* **Management Schedule (`MgmtScreen`)**: Jadwal kunjungan tim manajemen (*GM*, *OM*, *FM*) ke masing-masing proyek.
* **Daftar Proyek & Work Scope (`ProjectListScreen`, `WorkScopeScreens`)**: Daftar proyek aktif per cabang beserta cakupan pekerjaan (*Work Scope*) dan pengawas lapangan.

### 4. Pelaporan Operasional & CFtalk (`LaporanScreen`)
* **CFtalk & CTalk**: Pelaporan temuan lapangan, kondisi kebersihan/fasilitas, dan komplain yang terintegrasi dengan grafik tren serta *drill-down* per cabang dan proyek.
* **Lost & Found**: Pelacakan barang temuan/hilang beserta dokumentasi foto dan linimasa laporan.
* **Pengajuan Cuti & Rekap Periodik (`PeriodicScreens`)**: Form pengajuan cuti/izin serta rekap pekerjaan periodik (bulanan & mingguan) di tingkat nasional, cabang, dan proyek.

### 5. Persetujuan, Notifikasi & Komunikasi (`ApprovalScreen`, `NotificationScreen`, `AnnouncementsScreen`)
* **Approval Center (`ApprovalScreen`)**: Persetujuan pengajuan cuti, izin, lembur (*overtime*), dan dokumen operasional lainnya dengan fitur pencarian dan status (*Approve* / *Reject*).
* **Pusat Notifikasi (`NotificationScreen`)**: Notifikasi interaktif yang terhubung langsung ke halaman persetujuan (*Leave/Approval*) maupun laporan *CTalk/CFtalk*.
* **Pengumuman Perusahaan (`AnnouncementsScreen`)**: Papan informasi internal mencakup kebijakan kerja, operasional proyek, pengumuman penghargaan, dan peringatan keselamatan/operasional.

### 6. Fitur Pendukung & Pemantauan Tambahan
* **Carefast Stars (`CarefastStarsScreen`)**: Program apresiasi & peringkat performa tingkat nasional, cabang, dan manajemen lengkap dengan integrasi kode QR.
* **Monitoring Ketersediaan Toilet (`ToiletScreen`)**: Pemantauan status ketersediaan dan waktu penggunaan terakhir unit toilet (Male/Female/Umum) per lantai.
* **Profil & Tema (`ProfilScreen`, `theme.ts`)**: Informasi akun pengguna beserta dukungan tampilan **Light Mode** dan **Dark Mode**.

---

## 🛠️ Teknologi yang Digunakan

* **Framework**: React 18 + TypeScript
* **Build Tool**: Vite (`vite.figma.config.ts` / `vite.config.ts`)
* **Styling**: Tailwind CSS v4 + CSS Theme Tokens (`src/app/theme.ts`)
* **UI Components & Icons**: Material UI Icons (`@mui/icons-material`), Lucide React, Radix UI
* **Charts & Animation**: Recharts, Motion (`motion/react`), Canvas Confetti

---

## 📁 Struktur Direktori Utama

```text
src/
├── main.tsx                        # Entry point aplikasi
└── app/
    ├── App.tsx                     # Root aplikasi, navigasi utama, dashboard & quick menu
    ├── ManagementInsightScreen.tsx   # Visit RKB Summary, Regional Ranking & Management Insight
    ├── BodBranchAttendanceScreen.tsx # 1-Page BOD Executive Report: Worst-to-Best Branch & PIC Attendance
    ├── PeoplePulseScreen.tsx       # Human Capital & detail manpower
    ├── LaporanScreen.tsx           # Laporan operasional, CFtalk/CTalk, Lost & Found, Cuti
    ├── AttendanceScreen.tsx        # Manajemen shift & absensi tim
    ├── MyAttendanceScreen.tsx      # Statistik kehadiran pribadi
    ├── AbsensiHistoriScreen.tsx    # Riwayat absensi harian
    ├── KalenderScreen.tsx          # Kalender absensi interaktif
    ├── ApprovalScreen.tsx          # Halaman persetujuan (cuti/lembur/dll)
    ├── PeriodicScreens.tsx         # Rekap laporan periodik proyek
    ├── BranchRKBPeriodicScreen.tsx # Analisa RKB periodik per cabang
    ├── MgmtScreen.tsx              # Data tim manajemen & jadwal kunjungan
    ├── ProjectListScreen.tsx       # Daftar proyek aktif
    ├── WorkScopeScreens.tsx        # Detail cakupan kerja proyek
    ├── CarefastStarsScreen.tsx     # Peringkat penghargaan Carefast Stars
    ├── AnnouncementsScreen.tsx     # Pengumuman internal
    ├── NotificationScreen.tsx      # Pusat notifikasi
    ├── ToiletScreen.tsx            # Monitoring status ketersediaan toilet
    ├── ProfilScreen.tsx            # Halaman profil pengguna
    ├── appData.tsx                 # Dataset dummy/mock untuk prototype
    ├── data/rkb_full_data.json     # Data RKB per cabang & proyek
    ├── shared.tsx                  # Komponen UI bersama (BatikBand, ArcGauge, dll)
    └── theme.ts                    # Konfigurasi tema Light/Dark & palet warna
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Jalankan development server**
   ```bash
   npm run dev
   ```

3. **Build untuk production**
   ```bash
   npm run build
   ```

4. **Preview hasil build**
   ```bash
   npm run preview
   ```
