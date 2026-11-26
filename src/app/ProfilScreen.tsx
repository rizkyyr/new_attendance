import { useState } from "react"
import { ORANGE, GREEN, BLUE, RED, PURPLE, TEAL, FPOP, useTheme } from "./theme"
import { BatikBand } from "./shared"
import PersonRoundedIcon from "@mui/icons-material/PersonRounded"
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded"
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded"
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded"
import FolderRoundedIcon from "@mui/icons-material/FolderRounded"
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded"
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded"
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded"
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded"
import DrawRoundedIcon from "@mui/icons-material/DrawRounded"
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded"
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded"
import CameraAltRoundedIcon from "@mui/icons-material/CameraAltRounded"
import InfoRoundedIcon from "@mui/icons-material/InfoRounded"
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded"
import UploadFileRoundedIcon from "@mui/icons-material/UploadFileRounded"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded"
import EditRoundedIcon from "@mui/icons-material/EditRounded"
import WorkHistoryRoundedIcon from "@mui/icons-material/WorkHistoryRounded"
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded"
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded"
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded"
import MyAttendanceScreen from "./MyAttendanceScreen"

type ProfilView = "main" | "edit" | "rekening" | "nomorkk" | "kontrak" | "dokumen" | "signature" | "cv" | "attendance"

function SubHeader({
  title,
  onBack,
  T,
  rightEl,
}: {
  title: string
  onBack: () => void
  T: any
  rightEl?: React.ReactNode
}) {
  return (
    <div
      className="flex items-center justify-between px-4 pt-4 pb-3 flex-shrink-0"
      style={{ background: T.card, borderBottom: `1px solid ${T.divider}` }}
    >
      <button
        onClick={onBack}
        className="w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: T.inputBg }}
      >
        <ChevronLeftRoundedIcon sx={{ fontSize: 20, color: T.textSub }} />
      </button>
      <p
        style={{
          color: T.text,
          fontWeight: 900,
          fontSize: 16,
          fontFamily: FPOP,
        }}
      >
        {title}
      </p>
      <div className="w-8 flex items-center justify-end">{rightEl ?? null}</div>
    </div>
  )
}

function EditProfilScreen({ onBack, T }: { onBack: () => void; T: any }) {
  const [sameAddr, setSameAddr] = useState(true)
  const fields1 = [
    { label: "Email", val: "teuku.riski@carefast.co.id", type: "email" },
    { label: "Phone Number", val: "6281234567890", type: "tel" },
    { label: "NIK", val: "3175031001950001", type: "text" },
  ]
  const selects = [
    { label: "Citizenship", opts: ["WNI", "WNA"] },
    { label: "Gender", opts: ["MALE", "FEMALE"] },
    { label: "Marital Status", opts: ["Single", "Married", "Divorced"] },
    { label: "Number of Children", opts: ["0", "1", "2", "3", "4+"] },
    {
      label: "Religion",
      opts: ["ISLAM", "CHRISTIAN", "CATHOLIC", "HINDU", "BUDDHIST"],
    },
  ]
  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SubHeader
        title="Edit Profile"
        onBack={onBack}
        T={T}
        rightEl={
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: `${GREEN}15` }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 18, color: GREEN }} />
          </button>
        }
      />
      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex justify-center mb-5">
          <div className="relative">
            <img
              src="https://picsum.photos/seed/teuku/80/80"
              alt="TR"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: ORANGE }}
            >
              <CameraAltRoundedIcon sx={{ fontSize: 13, color: "white" }} />
            </div>
          </div>
        </div>
        {fields1.map((f) => (
          <div key={f.label} className="mb-3">
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {f.label}
            </p>
            <input
              type={f.type}
              defaultValue={f.val}
              className="w-full px-3 py-2.5 rounded-xl text-[13px] outline-none"
              style={{
                background: T.inputBg,
                color: T.text,
                border: `1px solid ${T.cardBorder}`,
              }}
            />
          </div>
        ))}
        <button
          className="flex items-center gap-1 mb-4"
          style={{ color: ORANGE, fontSize: 12, fontWeight: 700 }}
        >
          <span style={{ fontSize: 16 }}>+</span> Add 2nd Phone Number
        </button>
        <p
          style={{
            color: ORANGE,
            fontWeight: 900,
            fontSize: 14,
            fontFamily: FPOP,
            marginBottom: 12,
            marginTop: 4,
          }}
        >
          Personal Identity
        </p>
        <div className="mb-3">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            Domicile Address
          </p>
          <textarea
            rows={2}
            defaultValue="Jl. Kembang Lontar Indah No.12, Grogol"
            className="w-full px-3 py-2.5 rounded-xl text-[13px] outline-none resize-none"
            style={{
              background: T.inputBg,
              color: T.text,
              border: `1px solid ${T.cardBorder}`,
            }}
          />
        </div>
        <div className="mb-3">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            ID Card Address
          </p>
          <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 6 }}>
            Is your ID card address the same as the domicile address above?
          </p>
          <div className="flex gap-4">
            {["Yes, same", "No"].map((opt) => (
              <button
                key={opt}
                onClick={() => setSameAddr(opt === "Yes, same")}
                className="flex items-center gap-1.5"
              >
                <div
                  className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor:
                      sameAddr === (opt === "Yes, same") ? ORANGE : T.textFaint,
                  }}
                >
                  {sameAddr === (opt === "Yes, same") && (
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: ORANGE }}
                    />
                  )}
                </div>
                <span style={{ color: T.text, fontSize: 13 }}>{opt}</span>
              </button>
            ))}
          </div>
        </div>
        {[
          { label: "Date of Birth", val: "15-04-1995" },
          { label: "Place of Birth", val: "Jakarta" },
        ].map((f) => (
          <div key={f.label} className="mb-3">
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {f.label}
            </p>
            <input
              type="text"
              defaultValue={f.val}
              className="w-full px-3 py-2.5 rounded-xl text-[13px] outline-none"
              style={{
                background: T.inputBg,
                color: T.text,
                border: `1px solid ${T.cardBorder}`,
              }}
            />
          </div>
        ))}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {[
            { label: "Height", suffix: "cm", val: "170" },
            { label: "Weight", suffix: "kg", val: "65" },
          ].map((f) => (
            <div key={f.label}>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {f.label}
              </p>
              <div
                className="flex items-center rounded-xl overflow-hidden"
                style={{
                  background: T.inputBg,
                  border: `1px solid ${T.cardBorder}`,
                }}
              >
                <input
                  type="text"
                  defaultValue={f.val}
                  className="flex-1 px-3 py-2.5 text-[13px] outline-none bg-transparent"
                  style={{ color: T.text }}
                />
                <span
                  style={{ color: T.textFaint, fontSize: 11, paddingRight: 10 }}
                >
                  {f.suffix}
                </span>
              </div>
            </div>
          ))}
        </div>
        {selects.map((f) => (
          <div key={f.label} className="mb-3">
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {f.label}
            </p>
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                background: T.inputBg,
                border: `1px solid ${T.cardBorder}`,
              }}
            >
              <select
                defaultValue={f.opts[0]}
                className="w-full px-3 py-2.5 text-[13px] outline-none appearance-none bg-transparent"
                style={{ color: T.text }}
              >
                {f.opts.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <ChevronRightRoundedIcon
                sx={{
                  fontSize: 16,
                  color: T.textFaint,
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%) rotate(90deg)",
                }}
              />
            </div>
          </div>
        ))}
        <div className="mb-6">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            Mother's Maiden Name
          </p>
          <input
            type="text"
            defaultValue="Siti Rahayu"
            className="w-full px-3 py-2.5 rounded-xl text-[13px] outline-none"
            style={{
              background: T.inputBg,
              color: T.text,
              border: `1px solid ${T.cardBorder}`,
            }}
          />
        </div>
        <button
          onClick={onBack}
          className="w-full py-3 rounded-xl font-black text-white text-[13px] active:scale-95 transition-all mb-4"
          style={{
            background: `linear-gradient(135deg,${ORANGE},#FBBF24)`,
            fontFamily: FPOP,
          }}
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}

function RekeningBankScreen({ onBack, T }: { onBack: () => void; T: any }) {
  const [selBank, setSelBank] = useState("Mandiri")
  const banks = [
    { id: "Mandiri", code: "MDR", color: "#003087" },
    { id: "UOB", code: "UOB", color: "#003087" },
    { id: "BCA", code: "BCA", color: "#0066AE" },
    { id: "BRI", code: "BRI", color: "#003594" },
  ]
  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SubHeader
        title="Bank Account"
        onBack={onBack}
        T={T}
        rightEl={
          <AccountBalanceRoundedIcon sx={{ fontSize: 20, color: GREEN }} />
        }
      />
      <div
        className="flex-1 overflow-y-auto px-4 py-5"
        style={{ scrollbarWidth: "none" }}
      >
        <p
          style={{
            color: T.textFaint,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: "0.05em",
            marginBottom: 10,
          }}
        >
          SELECT BANK
        </p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {banks.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelBank(b.id)}
              className="rounded-2xl p-3 flex items-center gap-2 active:scale-95 transition-all"
              style={{
                border: `2px solid ${selBank === b.id ? GREEN : T.cardBorder}`,
                background: T.card,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: b.color }}
              >
                <span
                  style={{
                    color: "white",
                    fontSize: 9,
                    fontWeight: 900,
                    fontFamily: FPOP,
                  }}
                >
                  {b.code}
                </span>
              </div>
              <span style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                {b.id}
              </span>
              {selBank === b.id && (
                <CheckCircleRoundedIcon
                  sx={{ fontSize: 18, color: GREEN, marginLeft: "auto" }}
                />
              )}
            </button>
          ))}
        </div>
        {[
          { label: "ACCOUNT NUMBER", val: "1234567890123", type: "text" },
          { label: "ACCOUNT NAME", val: "Teuku Riski Rinaldi", type: "text" },
        ].map((f) => (
          <div key={f.label} className="mb-4">
            <p
              style={{
                color: T.textFaint,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.05em",
                marginBottom: 8,
              }}
            >
              {f.label}
            </p>
            <input
              type={f.type}
              defaultValue={f.val}
              className="w-full px-4 py-3 rounded-xl text-[14px] font-bold outline-none"
              style={{
                background: T.card,
                color: T.text,
                border: `1px solid ${T.cardBorder}`,
              }}
            />
          </div>
        ))}
        <div
          className="rounded-2xl p-3 mb-5 flex items-start gap-2"
          style={{ background: `${BLUE}10`, border: `1px solid ${BLUE}20` }}
        >
          <InfoRoundedIcon
            sx={{ fontSize: 16, color: BLUE, flexShrink: 0, marginTop: 1 }}
          />
          <p style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.5 }}>
            Please ensure account number and name are correct. This account is
            used for salary payment.
          </p>
        </div>
        <button
          onClick={onBack}
          className="w-full py-3.5 rounded-xl font-black text-white text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all"
          style={{
            background: `linear-gradient(135deg,${GREEN},#10B981)`,
            fontFamily: FPOP,
          }}
        >
          <CheckCircleRoundedIcon sx={{ fontSize: 18, color: "white" }} /> Save
          Bank Account
        </button>
      </div>
    </div>
  )
}

function NomorKKScreen({ onBack, T }: { onBack: () => void; T: any }) {
  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SubHeader title="Family Card" onBack={onBack} T={T} />
      <div
        className="flex-1 overflow-y-auto px-4 py-5"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="mb-4">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            FAMILY CARD NUMBER
          </p>
          <input
            type="text"
            placeholder="Enter 16 digit Family Card Number"
            className="w-full px-4 py-3 rounded-xl text-[14px] outline-none"
            style={{
              background: T.card,
              color: T.text,
              border: `1px solid ${T.cardBorder}`,
            }}
          />
        </div>
        <div className="mb-5">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            PHOTO / SCAN
          </p>
          <div
            className="rounded-2xl flex flex-col items-center justify-center py-8 gap-2"
            style={{
              border: `2px dashed ${T.cardBorder}`,
              background: T.inputBg,
            }}
          >
            <UploadFileRoundedIcon sx={{ fontSize: 32, color: T.textFaint }} />
            <p style={{ color: T.textFaint, fontSize: 11 }}>
              Upload Family Card photo (JPG/PNG/PDF)
            </p>
          </div>
        </div>
        <button
          onClick={onBack}
          className="w-full py-3 rounded-xl font-black text-white text-[13px] active:scale-95 transition-all"
          style={{
            background: `linear-gradient(135deg,${ORANGE},#FBBF24)`,
            fontFamily: FPOP,
          }}
        >
          Save
        </button>
      </div>
    </div>
  )
}

// ─── helpers ──────────────────────────────────────────────────────────────────
const BULAN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]
function nowTs() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, "0")
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}, ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} WIB`
}
function SignatureSvg({
  width = 200,
  height = 56,
}: {
  width?: number
  height?: number
}) {
  return (
    <svg width={width} height={height} viewBox="0 0 200 56">
      <path
        d="M8 44 C26 10,46 54,68 30 C90 8,112 54,134 26 C156 4,176 40,194 18"
        stroke="#1E3A5F"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ─── Kontrak Kerja (PKWT) ─────────────────────────────────────────────────────
function KontrakKerjaScreen({ onBack, T }: { onBack: () => void; T: any }) {
  const [step, setStep] = useState<"read" | "confirm" | "done">("read")
  const [agreed, setAgreed] = useState(false)
  const [signedAt, setSignedAt] = useState("")

  const handleSign = () => {
    setSignedAt(nowTs())
    setStep("done")
  }

  // ── done ──
  if (step === "done")
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SubHeader title="Employment Contract" onBack={onBack} T={T} />
        <div className="flex-1 flex flex-col items-center justify-center px-5 gap-4">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{ background: `${GREEN}15` }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 44, color: GREEN }} />
          </div>
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 20,
              fontFamily: FPOP,
              textAlign: "center",
            }}
          >
            Contract Signed
          </p>
          <div
            className="w-full rounded-2xl overflow-hidden"
            style={{ background: T.card, border: `1.5px solid ${GREEN}35` }}
          >
            <div
              className="px-4 py-3 flex items-center gap-2"
              style={{
                background: `${GREEN}10`,
                borderBottom: `1px solid ${T.divider}`,
              }}
            >
              <ArticleRoundedIcon sx={{ fontSize: 16, color: GREEN }} />
              <span style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                PKWT — Teuku Riski Rinaldi
              </span>
            </div>
            <div className="px-4 py-3 flex flex-col gap-2">
              {[
                { k: "Signed On", v: signedAt, bold: true },
                { k: "Valid", v: "01 Sep 2026 – 31 Aug 2027" },
                { k: "Doc. Number", v: "CF/PKWT/2026/08/TRR-001" },
              ].map((r) => (
                <div key={r.k} className="flex items-start gap-2">
                  <span
                    style={{
                      color: T.textFaint,
                      fontSize: 10,
                      width: 96,
                      flexShrink: 0,
                    }}
                  >
                    {r.k}
                  </span>
                  <span
                    style={{
                      color: r.bold ? GREEN : T.text,
                      fontSize: 10,
                      fontWeight: r.bold ? 800 : 600,
                      flex: 1,
                    }}
                  >
                    {r.v}
                  </span>
                </div>
              ))}
              <div
                className="flex items-center gap-2 mt-1 pt-2"
                style={{ borderTop: `1px solid ${T.divider}` }}
              >
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 10,
                    width: 96,
                    flexShrink: 0,
                  }}
                >
                  Signature
                </span>
                <div
                  className="rounded-lg px-2 py-1"
                  style={{
                    background: `${GREEN}10`,
                    border: `1px solid ${GREEN}20`,
                  }}
                >
                  <SignatureSvg width={140} height={40} />
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={onBack}
            className="w-full py-3 rounded-xl font-black text-white text-[13px] active:scale-95 transition-all"
            style={{
              background: `linear-gradient(135deg,${GREEN},#10B981)`,
              fontFamily: FPOP,
            }}
          >
            Done
          </button>
        </div>
      </div>
    )

  // ── confirm: signature already registered — just show preview + apply ──
  if (step === "confirm")
    return (
      <div
        style={{
          background: T.bg,
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SubHeader
          title="Confirm Signature"
          onBack={() => setStep("read")}
          T={T}
        />
        <div
          className="flex-1 overflow-y-auto px-4 py-5"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="flex flex-col items-center gap-2 mb-5">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: `${GREEN}15` }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 32, color: GREEN }} />
            </div>
            <p
              style={{
                color: GREEN,
                fontWeight: 900,
                fontSize: 14,
                fontFamily: FPOP,
              }}
            >
              Signature Registered
            </p>
            <p
              style={{
                color: T.textFaint,
                fontSize: 10.5,
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              Your e-signature is already registered.{"\n"}No need to draw
              again.
            </p>
          </div>

          {/* Signature preview */}
          <div
            className="rounded-2xl flex items-center justify-center mb-4"
            style={{
              height: 96,
              background: "white",
              border: `2px solid ${T.cardBorder}`,
            }}
          >
            <SignatureSvg />
          </div>

          {/* Registered timestamp */}
          <div
            className="rounded-xl px-3 py-2.5 flex items-center gap-2 mb-4"
            style={{ background: `${GREEN}10`, border: `1px solid ${GREEN}25` }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 14, color: GREEN }} />
            <p style={{ color: GREEN, fontSize: 10.5, fontWeight: 700 }}>
              Registered: 05 August 2026, 08:45:33 WIB
            </p>
          </div>

          <div
            className="rounded-xl p-3 mb-5 flex items-start gap-2"
            style={{ background: `${BLUE}10`, border: `1px solid ${BLUE}20` }}
          >
            <InfoRoundedIcon
              sx={{ fontSize: 13, color: BLUE, flexShrink: 0, marginTop: 1 }}
            />
            <p style={{ color: T.textFaint, fontSize: 10, lineHeight: 1.5 }}>
              By applying your signature, you legally agree to all contents of
              this employment contract.
            </p>
          </div>

          <button
            onClick={handleSign}
            className="w-full py-3.5 rounded-xl font-black text-white text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all"
            style={{
              background: `linear-gradient(135deg,${ORANGE},#FBBF24)`,
              fontFamily: FPOP,
            }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 18, color: "white" }} />{" "}
            Apply Signature
          </button>
        </div>
      </div>
    )

  // ── read document ──
  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SubHeader
        title="Employment Contract"
        onBack={onBack}
        T={T}
        rightEl={<ArticleRoundedIcon sx={{ fontSize: 20, color: BLUE }} />}
      />
      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <div
          className="rounded-2xl overflow-hidden mb-4"
          style={{ background: T.card, border: `2px solid ${BLUE}30` }}
        >
          <div
            className="px-4 py-3 flex items-center gap-2"
            style={{
              background: `linear-gradient(135deg,${BLUE}18,${TEAL}12)`,
            }}
          >
            <ArticleRoundedIcon sx={{ fontSize: 20, color: BLUE }} />
            <div>
              <p
                style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: 13,
                  fontFamily: FPOP,
                }}
              >
                PKWT — Fixed-Term Employment Agreement
              </p>
              <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                No. CF/PKWT/2026/08/TRR-001
              </p>
            </div>
          </div>
          <div
            className="px-4 py-4 text-[11px] leading-relaxed"
            style={{
              color: T.text,
              maxHeight: 310,
              overflowY: "auto",
              scrollbarWidth: "none",
            }}
          >
            <p
              style={{
                fontWeight: 900,
                textAlign: "center",
                marginBottom: 8,
                fontSize: 13,
              }}
            >
              FIXED-TERM EMPLOYMENT AGREEMENT
            </p>
            <p
              style={{
                textAlign: "center",
                marginBottom: 12,
                color: T.textFaint,
                fontSize: 10,
              }}
            >
              No. CF/PKWT/2026/08/TRR-001
            </p>
            <p style={{ marginBottom: 8 }}>
              The undersigned parties hereby agree as follows:
            </p>
            <p style={{ marginBottom: 4 }}>
              <strong>First Party:</strong> PT. Carefast Facility Management
              Indonesia, represented by Eko Suprianto, General Manager,
              domiciled in Jakarta.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong>Second Party:</strong> Teuku Riski Rinaldi, NIK
              3175031001950001, residing at Jl. Kembang Lontar Indah No.12,
              Grogol, West Jakarta.
            </p>
            <p style={{ fontWeight: 800, marginBottom: 4 }}>
              Article 1 — Position &amp; Duties
            </p>
            <p style={{ marginBottom: 10 }}>
              The First Party employs the Second Party as a{" "}
              <strong>Cleaner</strong> at the work location of Grogol Permai
              Office, West Jakarta.
            </p>
            <p style={{ fontWeight: 800, marginBottom: 4 }}>
              Article 2 — Contract Period
            </p>
            <p style={{ marginBottom: 10 }}>
              Valid for 12 months, from <strong>1 September 2026</strong> to{" "}
              <strong>31 August 2027</strong>.
            </p>
            <p style={{ fontWeight: 800, marginBottom: 4 }}>
              Article 3 — Working Hours &amp; Shift
            </p>
            <p style={{ marginBottom: 10 }}>
              8 working hours per day, 5 days per week in accordance with the
              assigned shift schedule.
            </p>
            <p style={{ fontWeight: 800, marginBottom: 4 }}>
              Article 4 — Compensation
            </p>
            <p style={{ marginBottom: 10 }}>
              Salary in accordance with the DKI Jakarta minimum wage, paid on
              the 25th of each month to the registered bank account.
            </p>
            <p style={{ fontWeight: 800, marginBottom: 4 }}>
              Article 5 — Other Terms
            </p>
            <p style={{ marginBottom: 10 }}>
              Both parties agree to comply with the Company Regulations of PT.
              Carefast FMI.
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              Jakarta, 05 August 2026
            </p>
          </div>
        </div>
        <button
          onClick={() => setAgreed(!agreed)}
          className="flex items-start gap-2.5 mb-4 text-left active:opacity-70 transition-all"
        >
          <div
            className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{
              background: agreed ? ORANGE : T.inputBg,
              border: `2px solid ${agreed ? ORANGE : T.textFaint}`,
            }}
          >
            {agreed && (
              <CheckCircleRoundedIcon sx={{ fontSize: 14, color: "white" }} />
            )}
          </div>
          <p style={{ color: T.textFaint, fontSize: 11, lineHeight: 1.5 }}>
            I have read and fully understand the contents of this Fixed-Term
            Employment Agreement (PKWT) and agree to all its terms.
          </p>
        </button>
        <button
          onClick={() => agreed && setStep("confirm")}
          className="w-full py-3.5 rounded-xl font-black text-white text-[13px] flex items-center justify-center gap-2 active:scale-95 transition-all"
          style={{
            background: agreed
              ? `linear-gradient(135deg,${ORANGE},#FBBF24)`
              : T.trackColor,
            fontFamily: FPOP,
            opacity: agreed ? 1 : 0.6,
          }}
        >
          <DrawRoundedIcon
            sx={{ fontSize: 18, color: agreed ? "white" : T.textFaint }}
          />{" "}
          Proceed to Sign
        </button>
      </div>
    </div>
  )
}

// ─── Dokumen ──────────────────────────────────────────────────────────────────
type DocEntry = { file: string; ts: string }

function DokumenScreen({ onBack, T }: { onBack: () => void; T: any }) {
  const [docs, setDocs] = useState<Record<string, DocEntry | null>>({
    KTP: { file: "KTP_TeukuRiski.pdf", ts: "03 August 2026, 14:22:07 WIB" },
    Ijazah: null,
    SIO: null,
  })
  const [open, setOpen] = useState<string | null>("KTP")

  const defs = [
    {
      id: "KTP",
      label: "KTP",
      sub: "National ID Card",
      color: ORANGE,
      Icon: BadgeRoundedIcon,
    },
    {
      id: "Ijazah",
      label: "Ijazah",
      sub: "Latest education certificate",
      color: BLUE,
      Icon: ArticleRoundedIcon,
    },
    {
      id: "SIO",
      label: "SIO",
      sub: "Operational Permit Letter",
      color: PURPLE,
      Icon: FolderRoundedIcon,
    },
  ]

  const upload = (id: string) => {
    setDocs((p) => ({
      ...p,
      [id]: { file: `${id}_TeukuRiski.pdf`, ts: nowTs() },
    }))
    setOpen(id)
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
      <SubHeader
        title="Documents"
        onBack={onBack}
        T={T}
        rightEl={<FolderRoundedIcon sx={{ fontSize: 20, color: PURPLE }} />}
      />
      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <p style={{ color: T.textFaint, fontSize: 10, marginBottom: 10 }}>
          Upload required employment documents
        </p>
        <div className="flex flex-col gap-3 mb-4">
          {defs.map((def) => {
            const entry = docs[def.id]
            const isOpen = open === def.id
            return (
              <div
                key={def.id}
                className="rounded-2xl overflow-hidden"
                style={{
                  background: T.card,
                  border: `1.5px solid ${entry ? `${GREEN}40` : T.cardBorder}`,
                }}
              >
                {/* Row header */}
                <div className="flex items-center gap-3 px-4 py-3.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${def.color}15` }}
                  >
                    <def.Icon sx={{ fontSize: 22, color: def.color }} />
                  </div>
                  <div className="flex-1">
                    <p style={{ color: T.text, fontWeight: 800, fontSize: 13 }}>
                      {def.label}
                    </p>
                    <p style={{ color: T.textFaint, fontSize: 10 }}>
                      {def.sub}
                    </p>
                  </div>
                  {entry ? (
                    <button
                      onClick={() => setOpen(isOpen ? null : def.id)}
                      className="flex items-center gap-1"
                    >
                      <CheckCircleRoundedIcon
                        sx={{ fontSize: 20, color: GREEN }}
                      />
                      <ChevronRightRoundedIcon
                        sx={{
                          fontSize: 15,
                          color: T.textFaint,
                          transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}
                      />
                    </button>
                  ) : (
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        border: `2px solid ${T.textFaint}`,
                      }}
                    />
                  )}
                </div>

                {/* Uploaded detail panel */}
                {entry && isOpen && (
                  <div style={{ borderTop: `1px solid ${T.divider}` }}>
                    <div className="px-4 py-3 flex flex-col gap-2.5">
                      {/* Filename row */}
                      <div
                        className="flex items-center gap-2 px-3 py-2 rounded-xl"
                        style={{
                          background: `${def.color}08`,
                          border: `1px solid ${def.color}25`,
                        }}
                      >
                        <ArticleRoundedIcon
                          sx={{ fontSize: 14, color: def.color }}
                        />
                        <span
                          style={{
                            color: def.color,
                            fontSize: 11,
                            fontWeight: 700,
                            flex: 1,
                          }}
                        >
                          {entry.file}
                        </span>
                      </div>
                      {/* Timestamp */}
                      <div
                        className="flex items-start gap-2 px-3 py-2 rounded-xl"
                        style={{
                          background: `${GREEN}09`,
                          border: `1px solid ${GREEN}22`,
                        }}
                      >
                        <CheckCircleRoundedIcon
                          sx={{
                            fontSize: 13,
                            color: GREEN,
                            flexShrink: 0,
                            marginTop: "1px",
                          }}
                        />
                        <div>
                          <p
                            style={{
                              color: GREEN,
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            Document verified
                          </p>
                          <p
                            style={{
                              color: T.textFaint,
                              fontSize: 9.5,
                              marginTop: 2,
                            }}
                          >
                            Uploaded: {entry.ts}
                          </p>
                        </div>
                      </div>
                      {/* Delete */}
                      <button
                        onClick={() => {
                          setDocs((p) => ({ ...p, [def.id]: null }))
                          setOpen(null)
                        }}
                        className="flex items-center gap-1 active:opacity-60"
                        style={{ color: RED, fontSize: 10.5, fontWeight: 700 }}
                      >
                        <CloseRoundedIcon sx={{ fontSize: 13, color: RED }} />{" "}
                        Delete document
                      </button>
                    </div>
                  </div>
                )}

                {/* Upload button if missing */}
                {!entry && (
                  <div className="px-4 pb-4">
                    <button
                      onClick={() => upload(def.id)}
                      className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
                      style={{
                        border: `2px dashed ${def.color}40`,
                        background: `${def.color}08`,
                      }}
                    >
                      <UploadFileRoundedIcon
                        sx={{ fontSize: 16, color: def.color }}
                      />
                      <span
                        style={{
                          color: def.color,
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        Upload {def.label}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div
          className="rounded-xl p-3 flex items-start gap-2"
          style={{ background: `${ORANGE}10`, border: `1px solid ${ORANGE}20` }}
        >
          <InfoRoundedIcon
            sx={{ fontSize: 14, color: ORANGE, flexShrink: 0, marginTop: 1 }}
          />
          <p style={{ color: T.textFaint, fontSize: 10.5, lineHeight: 1.5 }}>
            Accepted formats: JPG, PNG, PDF. Maximum 5MB per file.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Digital Signature (already registered — read-only) ───────────────────────
function DigitalSignatureScreen({ onBack, T }: { onBack: () => void; T: any }) {
  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SubHeader
        title="Digital Signature"
        onBack={onBack}
        T={T}
        rightEl={<DrawRoundedIcon sx={{ fontSize: 20, color: TEAL }} />}
      />
      <div
        className="flex-1 overflow-y-auto px-4 py-6"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Status */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <div
            className="w-16 h-16 rounded-3xl flex items-center justify-center"
            style={{ background: `${GREEN}15` }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 36, color: GREEN }} />
          </div>
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 17,
              fontFamily: FPOP,
            }}
          >
            Signature Registered
          </p>
          <div
            className="px-3 py-1 rounded-full"
            style={{ background: `${GREEN}15`, border: `1px solid ${GREEN}30` }}
          >
            <span style={{ color: GREEN, fontSize: 10, fontWeight: 800 }}>
              ✓ Active & Registered
            </span>
          </div>
        </div>

        {/* Signature preview */}
        <div
          className="rounded-2xl overflow-hidden mb-4"
          style={{ background: T.card, border: `1.5px solid ${GREEN}35` }}
        >
          <div
            className="px-4 py-2 flex items-center gap-1.5"
            style={{
              background: `${GREEN}08`,
              borderBottom: `1px solid ${T.divider}`,
            }}
          >
            <DrawRoundedIcon sx={{ fontSize: 13, color: GREEN }} />
            <span
              style={{
                color: GREEN,
                fontSize: 9.5,
                fontWeight: 800,
                letterSpacing: "0.04em",
              }}
            >
              SIGNATURE PREVIEW
            </span>
          </div>
          <div
            className="flex items-center justify-center py-5"
            style={{ background: "white" }}
          >
            <SignatureSvg width={200} height={56} />
          </div>
        </div>

        {/* Detail rows */}
        <div
          className="rounded-2xl overflow-hidden mb-4"
          style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
        >
          {[
            { label: "Status", val: "Registered & Active", color: GREEN },
            {
              label: "Registered On",
              val: "05 August 2026, 08:45:33 WIB",
              color: T.text,
            },
            {
              label: "Valid Until",
              val: "05 August 2027, 00:00:00 WIB",
              color: T.text,
            },
            {
              label: "Signature ID",
              val: "CF-ESIGN-TRR-20260805",
              color: T.text,
            },
          ].map((row, i, arr) => (
            <div
              key={row.label}
              className="flex items-start gap-3 px-4 py-2.5"
              style={{
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <span
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  width: 90,
                  flexShrink: 0,
                  paddingTop: 1,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  color: row.color,
                  fontSize: 10.5,
                  fontWeight: 700,
                  flex: 1,
                  lineHeight: 1.4,
                }}
              >
                {row.val}
              </span>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl p-3 flex items-start gap-2"
          style={{ background: `${BLUE}10`, border: `1px solid ${BLUE}20` }}
        >
          <InfoRoundedIcon
            sx={{ fontSize: 13, color: BLUE, flexShrink: 0, marginTop: 0.5 }}
          />
          <p style={{ color: T.textFaint, fontSize: 10, lineHeight: 1.5 }}>
            Your e-signature is automatically applied when signing documents. No
            need to draw again.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Professional CV ──────────────────────────────────────────────────────────
function SectionHeader({
  title,
  onEdit,
  T,
}: {
  title: string
  onEdit?: () => void
  T: any
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <p
        style={{
          color: T.text,
          fontWeight: 900,
          fontSize: 14,
          fontFamily: FPOP,
        }}
      >
        {title}
      </p>
      {onEdit && (
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <EditRoundedIcon sx={{ fontSize: 14, color: ORANGE }} />
          <span style={{ color: ORANGE, fontWeight: 800, fontSize: 12 }}>
            Edit
          </span>
        </button>
      )}
    </div>
  )
}

function CVCard({ children, T }: { children: React.ReactNode; T: any }) {
  return (
    <div
      className="rounded-2xl overflow-hidden mb-1"
      style={{ background: T.card, border: `1px solid ${T.cardBorder}` }}
    >
      {children}
    </div>
  )
}

function CVRow({
  label,
  value,
  T,
  last,
}: {
  label: string
  value: string
  T: any
  last?: boolean
}) {
  return (
    <div
      className="px-4 py-3"
      style={{ borderBottom: last ? "none" : `1px solid ${T.divider}` }}
    >
      <p
        style={{
          color: T.textFaint,
          fontSize: 9.5,
          fontWeight: 600,
          marginBottom: 2,
        }}
      >
        {label}
      </p>
      <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>{value}</p>
    </div>
  )
}

function ProfessionalCVScreen({ onBack, T }: { onBack: () => void; T: any }) {
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  return (
    <div
      style={{
        background: T.bg,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        className="flex-shrink-0"
        style={{
          background: `linear-gradient(135deg,${ORANGE} 0%,#FBBF24 100%)`,
        }}
      >
        <BatikBand height={10} opacity={0.5} />
        <div className="px-4 pt-3 pb-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.25)" }}
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 22, color: "white" }} />
          </button>
          <p
            className="flex-1"
            style={{
              color: "white",
              fontWeight: 900,
              fontSize: 17,
              fontFamily: FPOP,
            }}
          >
            Professional CV
          </p>
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all"
            style={{ background: "rgba(255,255,255,0.25)" }}
          >
            <DownloadRoundedIcon sx={{ fontSize: 20, color: "white" }} />
          </button>
        </div>
      </div>

      {/* Employee header card */}
      <div
        className="mx-4 -mt-2 rounded-2xl p-4 flex items-center gap-3 mb-1"
        style={{
          background: T.card,
          border: `1px solid ${T.cardBorder}`,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <img
          src="https://picsum.photos/seed/teuku/80/80"
          alt="TR"
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p
            style={{
              color: T.text,
              fontWeight: 900,
              fontSize: 15,
              fontFamily: FPOP,
            }}
          >
            Teuku Riski Rinaldi
          </p>
          <p style={{ color: T.textFaint, fontSize: 10.5, marginTop: 1 }}>
            Area Manager
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span
              style={{
                background: `${ORANGE}18`,
                color: ORANGE,
                fontSize: 9,
                fontWeight: 800,
                padding: "1px 8px",
                borderRadius: 20,
                border: `1px solid ${ORANGE}30`,
              }}
            >
              CF-AM-0801
            </span>
            <span
              style={{
                background: `${BLUE}15`,
                color: BLUE,
                fontSize: 9,
                fontWeight: 700,
                padding: "1px 8px",
                borderRadius: 20,
              }}
            >
              Carefast HO
            </span>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 flex flex-col gap-4"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Emergency Contact */}
        <div>
          <SectionHeader title="Emergency Contact" onEdit={() => {}} T={T} />
          <CVCard T={T}>
            <CVRow label="Full Name" value="Teuku Abdullah" T={T} />
            <CVRow label="Relationship" value="BROTHER-IN-LAW" T={T} />
            <CVRow label="Phone Number" value="089542134649" T={T} last />
          </CVCard>
        </div>

        {/* Family Data */}
        <div>
          <SectionHeader title="Family Data" onEdit={() => {}} T={T} />
          <CVCard T={T}>
            <CVRow label="Mother's Name" value="Siti Rahayu" T={T} />
            <CVRow label="Father's Name" value="Ghupron" T={T} last />
          </CVCard>
          <div style={{ height: 8 }} />
          <CVCard T={T}>
            <div
              className="px-4 py-3"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9.5,
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                Spouse
              </p>
              <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                Jokowi
              </p>
              <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                Male · Partner
              </p>
            </div>
            <div className="px-4 py-3">
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 9.5,
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                Child
              </p>
              <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                Haji
              </p>
              <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                0 years old · Male
              </p>
            </div>
          </CVCard>
        </div>

        {/* Formal Education */}
        <div>
          <SectionHeader title="Formal Education" onEdit={() => {}} T={T} />
          <CVCard T={T}>
            <div className="px-4 py-3 flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: `${BLUE}15` }}
              >
                <SchoolRoundedIcon sx={{ fontSize: 18, color: BLUE }} />
              </div>
              <div>
                <p style={{ color: T.text, fontWeight: 900, fontSize: 13 }}>
                  SMK A
                </p>
                <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                  Computer & Network Engineering (TKJ)
                </p>
                <p
                  style={{
                    color: ORANGE,
                    fontSize: 10,
                    fontWeight: 700,
                    marginTop: 1,
                  }}
                >
                  2021 – 2026
                </p>
                <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                  Jakarta
                </p>
              </div>
            </div>
          </CVCard>
        </div>

        {/* Training & Courses */}
        <div>
          <SectionHeader title="Training & Courses" T={T} />
          <CVCard T={T}>
            <div className="px-4 py-5 flex flex-col items-center gap-2">
              <button
                className="w-full py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
                style={{
                  background: `${ORANGE}10`,
                  border: `1.5px dashed ${ORANGE}40`,
                }}
              >
                <AddCircleOutlineRoundedIcon
                  sx={{ fontSize: 18, color: ORANGE }}
                />
                <span style={{ color: ORANGE, fontWeight: 800, fontSize: 13 }}>
                  Add Training &amp; Courses
                </span>
              </button>
            </div>
          </CVCard>
        </div>

        {/* Work Experience */}
        <div>
          <SectionHeader title="Work Experience" onEdit={() => {}} T={T} />
          <CVCard T={T}>
            <div className="px-4 py-3 flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: `${PURPLE}15` }}
              >
                <WorkHistoryRoundedIcon sx={{ fontSize: 18, color: PURPLE }} />
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ color: T.text, fontWeight: 900, fontSize: 13 }}>
                  IT Supervisor
                </p>
                <p style={{ color: T.textFaint, fontSize: 10, marginTop: 1 }}>
                  PT. Carefast Facility Management
                </p>
                <p
                  style={{
                    color: ORANGE,
                    fontSize: 10,
                    fontWeight: 700,
                    marginTop: 1,
                  }}
                >
                  2025 – 2026
                </p>
                <div
                  className="mt-3 pt-2.5"
                  style={{ borderTop: `1px solid ${T.divider}` }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <p style={{ color: T.textFaint, fontSize: 9.5 }}>
                      Reference contact:
                    </p>
                    <p
                      style={{ color: T.text, fontSize: 9.5, fontWeight: 700 }}
                    >
                      –
                    </p>
                  </div>
                  <div
                    className="rounded-xl px-3 py-2 mt-1"
                    style={{ background: T.inputBg }}
                  >
                    <p
                      style={{
                        color: T.textFaint,
                        fontSize: 9.5,
                        marginBottom: 2,
                      }}
                    >
                      Reason for leaving:
                    </p>
                    <p style={{ color: T.text, fontSize: 10, fontWeight: 600 }}>
                      –
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CVCard>

          <div style={{ height: 8 }} />

          {/* Add more experience button */}
          <button
            className="w-full py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
            style={{
              background: `${PURPLE}10`,
              border: `1.5px dashed ${PURPLE}40`,
            }}
          >
            <AddCircleOutlineRoundedIcon sx={{ fontSize: 16, color: PURPLE }} />
            <span style={{ color: PURPLE, fontWeight: 800, fontSize: 12 }}>
              Add Work Experience
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Own-profile star data (Teuku Riski Rinaldi) ───────────────────────────────
const MY_RATINGS = [
  {
    stars: 5,
    rater: "Rudi Hartono",
    raterType: "GM",
    date: "Today, 10:15",
    comment:
      "Outstanding leadership. All projects under your supervision exceeded KPI this month.",
  },
  {
    stars: 4,
    rater: "Budi Santoso",
    raterType: "OM",
    date: "Yesterday, 14:30",
    comment:
      "Good coordination with field teams. Response time on issues has improved significantly.",
  },
  {
    stars: 5,
    rater: "Ahmad Fauzi",
    raterType: "FM",
    date: "25 Sep, 09:00",
    comment:
      "Excellent support during the Ciputra audit. Very professional and detail-oriented.",
  },
  {
    stars: 4,
    rater: "Wahyu Pratama",
    raterType: "FM",
    date: "20 Sep, 16:45",
    comment:
      "Reliable and consistent. Would appreciate more frequent site visits to Grogol area.",
  },
  {
    stars: 5,
    rater: "Rina Wati",
    raterType: "SPV",
    date: "15 Sep, 11:20",
    comment:
      "Always available and responsive. Team morale has improved under this management.",
  },
  {
    stars: 4,
    rater: "Hendra Gunawan",
    raterType: "FM",
    date: "10 Sep, 08:30",
    comment:
      "Strong problem-solving skills. Handled the manpower shortage well last week.",
  },
  {
    stars: 3,
    rater: "Dian Permata",
    raterType: "Client",
    date: "05 Sep, 14:00",
    comment:
      "Performance is good but communication about schedule changes needs to be faster.",
  },
  {
    stars: 5,
    rater: "Nur Aini",
    raterType: "OM",
    date: "28 Aug, 10:00",
    comment:
      "Exceeded expectations during the Ramadan peak period. Excellent team management.",
  },
  {
    stars: 4,
    rater: "Agus Salim",
    raterType: "FM",
    date: "20 Aug, 15:30",
    comment:
      "Solid work across all Jakarta projects. Keep up the consistent quality.",
  },
  {
    stars: 5,
    rater: "Siti Rahma",
    raterType: "SPV",
    date: "10 Aug, 09:45",
    comment:
      "Very supportive manager. Always follows up on our reports immediately.",
  },
]
const MY_AVG = +(
  MY_RATINGS.reduce((s, r) => s + r.stars, 0) / MY_RATINGS.length
).toFixed(1)

function ProfilRatingModal({
  onClose,
  T,
}: {
  onClose: () => void
  T: ReturnType<typeof useTheme>["T"]
}) {
  const dist = [5, 4, 3, 2, 1].map((s) => ({
    s,
    count: MY_RATINGS.filter((r) => r.stars === s).length,
  }))
  const maxCount = Math.max(...dist.map((d) => d.count), 1)
  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(3px)" }}
      onClick={onClose}
    >
      <div
        className="rounded-t-3xl overflow-hidden flex flex-col"
        style={{ background: T.card, maxHeight: "82%" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 9999,
              background: T.divider,
            }}
          />
        </div>
        <div
          className="flex items-center justify-between px-5 pt-1 pb-3 flex-shrink-0"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div>
            <p
              style={{
                color: T.text,
                fontWeight: 900,
                fontSize: 15,
                fontFamily: FPOP,
              }}
            >
              Carefast Stars
            </p>
            <p style={{ color: T.textFaint, fontSize: 10 }}>
              Teuku Riski Rinaldi · since Aug 2024
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: T.inputBg }}
          >
            <CloseRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
          </button>
        </div>
        {/* Summary */}
        <div
          className="flex items-center gap-4 px-5 py-4 flex-shrink-0"
          style={{ borderBottom: `1px solid ${T.divider}` }}
        >
          <div className="text-center">
            <p
              style={{
                color: "#EAB308",
                fontWeight: 900,
                fontSize: 40,
                fontFamily: FPOP,
                lineHeight: 1,
              }}
            >
              {MY_AVG.toFixed(1)}
            </p>
            <div className="flex items-center gap-0.5 justify-center mt-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} width={14} height={14} viewBox="0 0 24 24">
                  <path
                    fill={i <= Math.round(MY_AVG) ? "#EAB308" : "#E5E7EB"}
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
              ))}
            </div>
            <p style={{ color: T.textFaint, fontSize: 9, marginTop: 4 }}>
              {MY_RATINGS.length} ratings
            </p>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            {dist.map(({ s, count }) => (
              <div key={s} className="flex items-center gap-2">
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    fontWeight: 700,
                    width: 8,
                  }}
                >
                  {s}
                </span>
                <svg
                  width={9}
                  height={9}
                  viewBox="0 0 24 24"
                  style={{ flexShrink: 0 }}
                >
                  <path
                    fill="#EAB308"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
                <div
                  className="flex-1 rounded-full overflow-hidden"
                  style={{ height: 6, background: T.inputBg }}
                >
                  <div
                    style={{
                      width: `${(count / maxCount) * 100}%`,
                      height: "100%",
                      background: s >= 4 ? "#EAB308" : s === 3 ? ORANGE : RED,
                      borderRadius: 9999,
                    }}
                  />
                </div>
                <span
                  style={{
                    color: T.textFaint,
                    fontSize: 9,
                    width: 14,
                    textAlign: "right",
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="flex-1 overflow-y-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {MY_RATINGS.map((r, i) => (
            <div
              key={i}
              className="px-5 py-3.5"
              style={{
                borderBottom:
                  i < MY_RATINGS.length - 1 ? `1px solid ${T.divider}` : "none",
              }}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${ORANGE}18` }}
                  >
                    <span
                      style={{ fontSize: 9, fontWeight: 900, color: ORANGE }}
                    >
                      {r.rater
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p style={{ color: T.text, fontWeight: 800, fontSize: 12 }}>
                      {r.rater}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span
                        style={{
                          color: T.textFaint,
                          fontSize: 9,
                          background: T.inputBg,
                          borderRadius: 6,
                          padding: "1px 6px",
                        }}
                      >
                        {r.raterType}
                      </span>
                      <span style={{ color: T.textFaint, fontSize: 9 }}>
                        {r.date}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 flex-shrink-0">
                  {[1, 2, 3, 4, 5].map((i2) => (
                    <svg key={i2} width={11} height={11} viewBox="0 0 24 24">
                      <path
                        fill={i2 <= r.stars ? "#EAB308" : "#E5E7EB"}
                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      />
                    </svg>
                  ))}
                </div>
              </div>
              <p
                style={{
                  color: T.textFaint,
                  fontSize: 10,
                  lineHeight: 1.5,
                  paddingLeft: 36,
                }}
              >
                {r.comment}
              </p>
            </div>
          ))}
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  )
}

export default function ProfilScreen() {
  const { T, isDark, toggle } = useTheme()
  const [view, setView] = useState<ProfilView>("main")
  const [ratingOpen, setRatingOpen] = useState(false)
  const card = { background: T.card, border: `1px solid ${T.cardBorder}` }

  if (view === "edit")
    return <EditProfilScreen onBack={() => setView("main")} T={T} />
  if (view === "rekening")
    return <RekeningBankScreen onBack={() => setView("main")} T={T} />
  if (view === "nomorkk")
    return <NomorKKScreen onBack={() => setView("main")} T={T} />
  if (view === "kontrak")
    return <KontrakKerjaScreen onBack={() => setView("main")} T={T} />
  if (view === "dokumen")
    return <DokumenScreen onBack={() => setView("main")} T={T} />
  if (view === "signature")
    return <DigitalSignatureScreen onBack={() => setView("main")} T={T} />
  if (view === "cv")
    return <ProfessionalCVScreen onBack={() => setView("main")} T={T} />
  if (view === "attendance")
    return <MyAttendanceScreen onClose={() => setView("main")} />

  const dataPersonal: Array<{
    icon: any
    label: string
    sub: string
    color: string
    done: boolean
    key: ProfilView
  }> = [
    {
      icon: PersonRoundedIcon,
      label: "Profile",
      sub: "Complete personal data",
      color: ORANGE,
      done: true,
      key: "edit",
    },
    {
      icon: AccountBalanceRoundedIcon,
      label: "Bank Account",
      sub: "Mandiri · 1234567890123",
      color: GREEN,
      done: true,
      key: "rekening",
    },
    {
      icon: FingerprintRoundedIcon,
      label: "Family Card",
      sub: "Not yet completed",
      color: RED,
      done: false,
      key: "nomorkk",
    },
    {
      icon: ArticleRoundedIcon,
      label: "Contract",
      sub: "PKWT · needs to be signed",
      color: BLUE,
      done: true,
      key: "kontrak",
    },
    {
      icon: FolderRoundedIcon,
      label: "Documents",
      sub: "1 of 3 documents uploaded",
      color: PURPLE,
      done: false,
      key: "dokumen",
    },
    {
      icon: WorkHistoryRoundedIcon,
      label: "Professional CV",
      sub: "View & download your CV",
      color: TEAL,
      done: true,
      key: "cv",
    },
  ]

  return (
    <div
      style={{
        background: T.bg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "background 0.35s",
      }}
    >
      <div className="flex-shrink-0">
        <BatikBand height={14} opacity={0.85} />
      </div>
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Profile header */}
        <div className="mx-4 mt-4 mb-4 rounded-2xl p-4" style={card}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://picsum.photos/seed/teuku/80/80"
                alt="TR"
                className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = "none"
                }}
              />
              <div>
                <p
                  style={{
                    color: T.text,
                    fontWeight: 900,
                    fontSize: 15,
                    fontFamily: FPOP,
                    lineHeight: 1.2,
                  }}
                >
                  Teuku Riski Rinaldi
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>Area Manager</p>
                <p style={{ color: T.textFaint, fontSize: 9.5, marginTop: 1 }}>
                  Carefast HO
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span
                    style={{
                      background: `${ORANGE}18`,
                      color: ORANGE,
                      fontSize: 9,
                      fontWeight: 800,
                      padding: "2px 8px",
                      borderRadius: 20,
                      border: `1px solid ${ORANGE}30`,
                    }}
                  >
                    CF-AM-0801
                  </span>
                  {/* Star rating badge — taps open history */}
                  <button
                    onClick={() => setRatingOpen(true)}
                    className="flex items-center gap-1 active:scale-95 transition-all"
                    style={{
                      background: "#EAB30815",
                      border: "1px solid #EAB30840",
                      borderRadius: 20,
                      padding: "2px 8px",
                    }}
                  >
                    <svg width={10} height={10} viewBox="0 0 24 24">
                      <path
                        fill="#EAB308"
                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      />
                    </svg>
                    <span
                      style={{ color: "#EAB308", fontSize: 9, fontWeight: 900 }}
                    >
                      {MY_AVG.toFixed(1)}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <button
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: T.inputBg }}
            >
              <LogoutRoundedIcon sx={{ fontSize: 16, color: T.textFaint }} />
            </button>
          </div>

          {/* Job details row */}
          <div
            className="mt-3 pt-3 grid grid-cols-3 gap-2"
            style={{ borderTop: `1px solid ${T.divider}` }}
          >
            {[
              { label: "Join Date", val: "01 Aug 2024" },
              { label: "Shift", val: "Morning" },
              { label: "Branch", val: "Jakarta" },
            ].map((d) => (
              <div
                key={d.label}
                className="rounded-xl p-2 text-center"
                style={{ background: T.inputBg }}
              >
                <p
                  style={{
                    color: T.text,
                    fontWeight: 800,
                    fontSize: 10,
                    fontFamily: FPOP,
                  }}
                >
                  {d.val}
                </p>
                <p style={{ color: T.textFaint, fontSize: 8, marginTop: 1 }}>
                  {d.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 mb-1">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 6,
            }}
          >
            PERSONAL DATA
          </p>
          <div className="rounded-2xl overflow-hidden" style={card}>
            {dataPersonal.map((item, i) => (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className="w-full flex items-center gap-3 px-4 py-3.5 active:opacity-60 transition-all"
                style={{
                  borderBottom:
                    i < dataPersonal.length - 1
                      ? `1px solid ${T.divider}`
                      : "none",
                }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15` }}
                >
                  <item.icon sx={{ fontSize: 18, color: item.color }} />
                </div>
                <div className="flex-1 text-left">
                  <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                    {item.label}
                  </p>
                  <p style={{ color: T.textFaint, fontSize: 10 }}>{item.sub}</p>
                </div>
                {item.done ? (
                  <CheckCircleRoundedIcon sx={{ fontSize: 18, color: GREEN }} />
                ) : (
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      border: `2px solid ${T.textFaint}`,
                    }}
                  />
                )}
                <ChevronRightRoundedIcon
                  sx={{ fontSize: 16, color: T.textFaint }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 mt-4 mb-8">
          <p
            style={{
              color: T.textFaint,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 6,
            }}
          >
            OTHER
          </p>
          <div className="rounded-2xl overflow-hidden" style={card}>
            <button
              onClick={() => setView("attendance")}
              className="w-full flex items-center gap-3 px-4 py-3.5 active:opacity-60 transition-all"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${ORANGE}15` }}
              >
                <EventAvailableRoundedIcon
                  sx={{ fontSize: 18, color: ORANGE }}
                />
              </div>
              <div className="flex-1 text-left">
                <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                  Attendance
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  Work days, late, leave & holidays
                </p>
              </div>
              <ChevronRightRoundedIcon
                sx={{ fontSize: 16, color: T.textFaint }}
              />
            </button>
            <button
              onClick={() => setView("signature")}
              className="w-full flex items-center gap-3 px-4 py-3.5 active:opacity-60 transition-all"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${TEAL}15` }}
              >
                <DrawRoundedIcon sx={{ fontSize: 18, color: TEAL }} />
              </div>
              <div className="flex-1 text-left">
                <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                  Digital Signature
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  Electronic signature
                </p>
              </div>
              <div
                className="px-2 py-0.5 rounded-full"
                style={{
                  background: `${GREEN}15`,
                  border: `1px solid ${GREEN}30`,
                }}
              >
                <span style={{ color: GREEN, fontSize: 9.5, fontWeight: 800 }}>
                  Registered
                </span>
              </div>
              <ChevronRightRoundedIcon
                sx={{ fontSize: 16, color: T.textFaint }}
              />
            </button>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${PURPLE}15` }}
              >
                {isDark ? (
                  <DarkModeRoundedIcon sx={{ fontSize: 18, color: PURPLE }} />
                ) : (
                  <LightModeRoundedIcon sx={{ fontSize: 18, color: PURPLE }} />
                )}
              </div>
              <div className="flex-1 text-left">
                <p style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>
                  Dark Mode
                </p>
                <p style={{ color: T.textFaint, fontSize: 10 }}>
                  {isDark ? "Dark mode is on" : "Light mode is on"}
                </p>
              </div>
              <button
                onClick={toggle}
                style={{
                  width: 44,
                  height: 24,
                  borderRadius: 12,
                  position: "relative",
                  background: isDark ? PURPLE : T.trackColor,
                  transition: "background 0.25s",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 3,
                    left: isDark ? 22 : 2,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "white",
                    transition: "left 0.25s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* end scroll area */}

      {/* Rating history modal */}
      {ratingOpen && (
        <ProfilRatingModal onClose={() => setRatingOpen(false)} T={T} />
      )}
    </div>
  )
}
