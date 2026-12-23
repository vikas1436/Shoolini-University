import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Edit3,
  ImagePlus,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import StatusBadge from "../../components/StatusBadge";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const SESSION_YEARS = [
  "2026-2027",
  "2025-2026",
  "2024-2025",
  "2027-2028",
];

const UOM_OPTIONS = [
  "NOS - Numbers",
  "SEM - Semester",
  "YR - Annual Year",
  "MON - Monthly",
  "OTH - Others",
];

const COUNTRY_OPTIONS = [
  "India",
  "Nepal",
  "Bhutan",
  "Bangladesh",
  "United States",
  "United Kingdom",
];

const STATE_OPTIONS = [
  "01-Jammu and Kashmir",
  "02-Himachal Pradesh",
  "03-Punjab",
  "04-Chandigarh",
  "05-Uttarakhand",
  "06-Haryana",
  "07-Delhi",
  "08-Rajasthan",
  "09-Uttar Pradesh",
  "10-Bihar",
  "19-West Bengal",
  "24-Gujarat",
  "27-Maharashtra",
  "29-Karnataka",
  "32-Kerala",
  "33-Tamil Nadu",
];

const EMPTY_FORM = {
  code: "",
  name: "",
  affiliationNo: "",
  sessionYear: "",
  uom: "",
  pan: "",
  gstin: "",
  contactPerson: "",
  contactNo: "",
  email: "",
  country: "",
  state: "01-Jammu and Kashmir",
  city: "",
  address: "",
  pin: "",
  website: "",
  graceDays: "0",
  finePerDay: "0",
  feeHeadReference: "",
  autoFeeGeneration: false,
  logoName: "",
  logoPreview: "",
  status: "Active",
};

const INITIAL_INSTITUTIONS = [
  {
    id: "INST-01",
    code: "SHU-MAIN",
    name: "Shoolini University",
    affiliationNo: "UGC/HP/2009/014",
    sessionYear: "2026-2027",
    uom: "SEM - Semester",
    pan: "AAATS4821K",
    gstin: "02AAATS4821K1Z5",
    contactPerson: "Kundan Singh",
    contactNo: "9816244012",
    email: "accounts@shooliniuniversity.com",
    country: "India",
    state: "02-Himachal Pradesh",
    city: "Solan",
    address: "Solan-Oachghat-Kumarhatti Highway, Bajhol, Solan",
    pin: "173229",
    website: "https://shooliniuniversity.com",
    graceDays: "10",
    finePerDay: "50",
    feeHeadReference: "TUI-MAIN-01",
    autoFeeGeneration: true,
    logoName: "shoolini-logo.png",
    logoPreview: "",
    status: "Active",
  },
  {
    id: "INST-02",
    code: "SHU-ODL",
    name: "Shoolini Online & Distance Learning",
    affiliationNo: "DEB/UGC/2021/089",
    sessionYear: "2026-2027",
    uom: "YR - Annual Year",
    pan: "AAATS4821K",
    gstin: "02AAATS4821K1Z5",
    contactPerson: "Accounts Desk",
    contactNo: "9805519230",
    email: "online.accounts@shooliniuniversity.com",
    country: "India",
    state: "02-Himachal Pradesh",
    city: "Solan",
    address: "Digital Education Wing, Bajhol Campus, Solan",
    pin: "173229",
    website: "https://shoolini.online",
    graceDays: "7",
    finePerDay: "25",
    feeHeadReference: "ODL-FEE-01",
    autoFeeGeneration: false,
    logoName: "",
    logoPreview: "",
    status: "Active",
  },
];

export default function InstitutionMasterPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef(null);

  const [institutions, setInstitutions] = useState(INITIAL_INSTITUTIONS);
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("view"); // "view" | "add" | "edit"
  const [form, setForm] = useState(EMPTY_FORM);

  const isEditing = mode === "add" || mode === "edit";

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdd = () => {
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setMode("add");
    if (fileInputRef.current) fileInputRef.current.value = "";
    toast.info("Add mode enabled — fill institution details and click Save");
  };

  const handleEdit = () => {
    if (!selectedId) {
      const first = institutions[0];
      if (!first) {
        toast.error("No institution available to edit. Click Add first.");
        return;
      }
      setSelectedId(first.id);
      setForm({ ...EMPTY_FORM, ...first });
    }
    setMode("edit");
    toast.info("Edit mode enabled");
  };

  const handleSelectRow = (inst) => {
    setSelectedId(inst.id);
    setForm({ ...EMPTY_FORM, ...inst });
    setMode("view");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCancel = () => {
    if (selectedId) {
      const existing = institutions.find((item) => item.id === selectedId);
      setForm(existing ? { ...EMPTY_FORM, ...existing } : EMPTY_FORM);
    } else {
      setForm(EMPTY_FORM);
    }
    setMode("view");
  };

  const handleExit = () => {
    if (isEditing) {
      handleCancel();
      toast.info("Exited edit mode");
      return;
    }
    navigate("/home");
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file for Logo");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        logoName: file.name,
        logoPreview: typeof reader.result === "string" ? reader.result : "",
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      ["code", "Institution Code"],
      ["name", "Institution Name"],
      ["affiliationNo", "Affiliation No"],
      ["sessionYear", "Session Year"],
      ["uom", "UOM"],
      ["country", "Country"],
      ["state", "State"],
      ["city", "City"],
      ["address", "Registered Address"],
      ["pin", "PIN"],
    ];

    const missing = requiredFields.find(
      ([key]) => !String(form[key] ?? "").trim()
    );
    if (missing) {
      toast.error(`${missing[1]} is required`);
      return;
    }

    if (mode === "add") {
      const newRecord = {
        ...form,
        id: `INST-${String(institutions.length + 1).padStart(2, "0")}`,
        code: form.code.trim().toUpperCase(),
        name: form.name.trim(),
        status: "Active",
      };
      setInstitutions((prev) => [newRecord, ...prev]);
      setSelectedId(newRecord.id);
      setMode("view");
      toast.success(`Institution "${newRecord.name}" added successfully`);
    } else if (mode === "edit" && selectedId) {
      setInstitutions((prev) =>
        prev.map((item) =>
          item.id === selectedId
            ? {
                ...item,
                ...form,
                code: form.code.trim().toUpperCase(),
                name: form.name.trim(),
              }
            : item
        )
      );
      setMode("view");
      toast.success(`Institution "${form.name}" updated successfully`);
    }
  };

  const handleDelete = (id) => {
    setInstitutions((prev) => prev.filter((item) => item.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
      setForm(EMPTY_FORM);
      setMode("view");
    }
    toast.success("Institution removed");
  };

  const inputClass =
    "h-10 w-full rounded-xl border border-slate-200/90 px-3 text-xs font-medium outline-none transition-all duration-200 " +
    (isEditing
      ? "bg-white text-slate-900 placeholder:text-slate-400 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/12"
      : "cursor-not-allowed bg-slate-100/80 text-slate-600 placeholder:text-slate-400");

  const labelClass =
    "mb-1.5 flex items-center gap-0.5 text-[12px] font-semibold text-slate-700";

  return (
    <div className="space-y-5">
      {/* HEADER ACTION BAR (MATCHES SCREENSHOT: Add / Edit / Exit + Save when editing) */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        className="flex flex-col justify-between gap-3 rounded-2xl border border-white/90 bg-white/85 px-5 py-3.5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
            <Building2 size={20} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Institution Master
              </h1>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
                Master
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ${
                  mode === "add"
                    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                    : mode === "edit"
                      ? "bg-amber-50 text-amber-700 ring-amber-200"
                      : "bg-slate-100 text-slate-600 ring-slate-200"
                }`}
              >
                {mode === "add"
                  ? "Adding New"
                  : mode === "edit"
                    ? "Editing"
                    : "View Mode"}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500">
              Configure campus registration, GST/PAN, billing grace days, and logo.
            </p>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center gap-2">
          {isEditing && (
            <>
              <motion.button
                type="submit"
                form="institution-master-form"
                whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 text-xs font-bold text-white shadow-md shadow-emerald-600/25 hover:brightness-105"
              >
                <Save size={14} />
                Save
              </motion.button>

              <motion.button
                type="button"
                onClick={handleCancel}
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <X size={14} />
                Cancel
              </motion.button>
            </>
          )}

          <motion.button
            type="button"
            onClick={handleAdd}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[78px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/30 transition-all hover:brightness-105"
          >
            <Plus size={14} />
            Add
          </motion.button>

          <motion.button
            type="button"
            onClick={handleEdit}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[78px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/30 transition-all hover:brightness-105"
          >
            <Edit3 size={14} />
            Edit
          </motion.button>

          <motion.button
            type="button"
            onClick={handleExit}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[78px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-red-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-600/30 transition-all hover:brightness-105"
          >
            <LogOut size={14} />
            Exit
          </motion.button>
        </div>
      </motion.div>

      {/* MAIN INSTITUTION FORM CARD */}
      <motion.form
        id="institution-master-form"
        onSubmit={handleSave}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT_EXPO }}
        className="relative overflow-hidden rounded-3xl border border-white/95 bg-white/88 p-5 shadow-[0_18px_48px_-16px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:p-6"
      >
        {/* Animated top accent strip */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ backgroundSize: "200% 100%" }}
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-blue-600"
        />

        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* ROW 1 */}
          <div>
            <label htmlFor="inst-code" className={labelClass}>
              Institution Code <span className="text-rose-500">*</span>
            </label>
            <input
              id="inst-code"
              type="text"
              disabled={!isEditing}
              value={form.code}
              onChange={(e) => updateField("code", e.target.value)}
              placeholder="Institution Code"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-name" className={labelClass}>
              Institution Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="inst-name"
              type="text"
              disabled={!isEditing}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Institution Name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-affiliation" className={labelClass}>
              Affiliation No <span className="text-rose-500">*</span>
            </label>
            <input
              id="inst-affiliation"
              type="text"
              disabled={!isEditing}
              value={form.affiliationNo}
              onChange={(e) => updateField("affiliationNo", e.target.value)}
              placeholder="Affiliation No"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-session" className={labelClass}>
              Session Year <span className="text-rose-500">*</span>
            </label>
            <select
              id="inst-session"
              disabled={!isEditing}
              value={form.sessionYear}
              onChange={(e) => updateField("sessionYear", e.target.value)}
              className={inputClass}
            >
              <option value="">---Select---</option>
              {SESSION_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {/* ROW 2 */}
          <div>
            <label htmlFor="inst-uom" className={labelClass}>
              UOM <span className="text-rose-500">*</span>
            </label>
            <select
              id="inst-uom"
              disabled={!isEditing}
              value={form.uom}
              onChange={(e) => updateField("uom", e.target.value)}
              className={inputClass}
            >
              <option value="">---Select---</option>
              {UOM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="inst-pan" className={labelClass}>
              PAN
            </label>
            <input
              id="inst-pan"
              type="text"
              disabled={!isEditing}
              value={form.pan}
              onChange={(e) => updateField("pan", e.target.value.toUpperCase())}
              placeholder="XXXX0000X"
              maxLength={10}
              className={`${inputClass} font-mono uppercase`}
            />
          </div>

          <div>
            <label htmlFor="inst-gstin" className={labelClass}>
              GSTIN
            </label>
            <input
              id="inst-gstin"
              type="text"
              disabled={!isEditing}
              value={form.gstin}
              onChange={(e) => updateField("gstin", e.target.value.toUpperCase())}
              placeholder="GSTIN"
              maxLength={15}
              className={`${inputClass} font-mono uppercase`}
            />
          </div>

          <div>
            <label htmlFor="inst-contact-person" className={labelClass}>
              Contact Person
            </label>
            <input
              id="inst-contact-person"
              type="text"
              disabled={!isEditing}
              value={form.contactPerson}
              onChange={(e) => updateField("contactPerson", e.target.value)}
              placeholder="Contact Person Name"
              className={inputClass}
            />
          </div>

          {/* ROW 3 */}
          <div>
            <label htmlFor="inst-contact-no" className={labelClass}>
              Contact No.
            </label>
            <input
              id="inst-contact-no"
              type="tel"
              disabled={!isEditing}
              value={form.contactNo}
              onChange={(e) => updateField("contactNo", e.target.value)}
              placeholder="9999999999"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-email" className={labelClass}>
              Email ID
            </label>
            <input
              id="inst-email"
              type="email"
              disabled={!isEditing}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="email@email.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-country" className={labelClass}>
              Country <span className="text-rose-500">*</span>
            </label>
            <select
              id="inst-country"
              disabled={!isEditing}
              value={form.country}
              onChange={(e) => updateField("country", e.target.value)}
              className={inputClass}
            >
              <option value="">----Select----</option>
              {COUNTRY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="inst-state" className={labelClass}>
              State <span className="text-rose-500">*</span>
            </label>
            <select
              id="inst-state"
              disabled={!isEditing}
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className={inputClass}
            >
              {STATE_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* ROW 4 */}
          <div>
            <label htmlFor="inst-city" className={labelClass}>
              City <span className="text-rose-500">*</span>
            </label>
            <input
              id="inst-city"
              type="text"
              disabled={!isEditing}
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="City Name"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <label htmlFor="inst-address" className={labelClass}>
              Registered Address <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="inst-address"
              rows={1}
              disabled={!isEditing}
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Address"
              className={`min-h-[40px] w-full resize-y rounded-xl border border-slate-200/90 px-3 py-2.5 text-xs font-medium outline-none transition-all duration-200 ${
                isEditing
                  ? "bg-white text-slate-900 placeholder:text-slate-400 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/12"
                  : "cursor-not-allowed bg-slate-100/80 text-slate-600 placeholder:text-slate-400"
              }`}
            />
          </div>

          <div>
            <label htmlFor="inst-pin" className={labelClass}>
              PIN <span className="text-rose-500">*</span>
            </label>
            <input
              id="inst-pin"
              type="text"
              disabled={!isEditing}
              value={form.pin}
              onChange={(e) => updateField("pin", e.target.value)}
              placeholder="000000"
              maxLength={6}
              className={`${inputClass} font-mono`}
            />
          </div>

          {/* ROW 5 */}
          <div>
            <label htmlFor="inst-website" className={labelClass}>
              Website
            </label>
            <input
              id="inst-website"
              type="url"
              disabled={!isEditing}
              value={form.website}
              onChange={(e) => updateField("website", e.target.value)}
              placeholder="https://example.edu"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-grace-days" className={labelClass}>
              Fee Grace Days (Due Days)
            </label>
            <input
              id="inst-grace-days"
              type="number"
              min="0"
              disabled={!isEditing}
              value={form.graceDays}
              onChange={(e) => updateField("graceDays", e.target.value)}
              placeholder="0"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-fine" className={labelClass}>
              Fine Fee(Per Day)
            </label>
            <input
              id="inst-fine"
              type="number"
              min="0"
              disabled={!isEditing}
              value={form.finePerDay}
              onChange={(e) => updateField("finePerDay", e.target.value)}
              placeholder="0"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="inst-fee-ref" className={labelClass}>
              Fee Head Reference
            </label>
            <input
              id="inst-fee-ref"
              type="text"
              disabled={!isEditing}
              value={form.feeHeadReference}
              onChange={(e) => updateField("feeHeadReference", e.target.value)}
              placeholder="Fee Head Reference"
              className={inputClass}
            />
          </div>

          {/* ROW 6: AUTO FEE TOGGLE + USERPIC / LOGO UPLOAD */}
          <div className="flex items-center pt-2 lg:col-span-1">
            <label
              className={`flex items-center gap-3 select-none ${
                isEditing ? "cursor-pointer" : "cursor-not-allowed opacity-75"
              }`}
            >
              <button
                type="button"
                role="switch"
                aria-checked={form.autoFeeGeneration}
                disabled={!isEditing}
                onClick={() =>
                  updateField("autoFeeGeneration", !form.autoFeeGeneration)
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 ${
                  form.autoFeeGeneration
                    ? "bg-gradient-to-r from-orange-500 to-amber-500"
                    : "bg-slate-300"
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm ${
                    form.autoFeeGeneration ? "translate-x-[22px]" : "translate-x-1"
                  }`}
                />
              </button>
              <span className="text-xs font-semibold text-slate-700">
                Auto Fee generation
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 sm:col-span-2 lg:col-span-3">
            {/* UserPic Preview Box */}
            <div className="flex h-16 w-20 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/90 text-slate-400">
              {form.logoPreview ? (
                <img
                  src={form.logoPreview}
                  alt="UserPic Preview"
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <>
                  <ImagePlus size={18} />
                  <span className="mt-0.5 text-[9.5px] font-semibold">
                    UserPic
                  </span>
                </>
              )}
            </div>

            {/* Logo File Input */}
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-[12px] font-semibold text-slate-700">
                Logo
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  id="inst-logo"
                  type="file"
                  accept="image/*"
                  disabled={!isEditing}
                  onChange={handleLogoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={!isEditing}
                  onClick={() => fileInputRef.current?.click()}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
                    isEditing
                      ? "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
                      : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                  }`}
                >
                  <Upload size={13} />
                  Choose file
                </button>
                <span className="truncate text-xs text-slate-500">
                  {form.logoName || "No file chosen"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* TALLY NOTE */}
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200/80 bg-rose-50/80 px-3.5 py-2 text-xs font-semibold text-rose-600">
          <AlertCircle size={15} className="shrink-0" />
          <span>* Institution Name should be the same as in Tally</span>
        </div>
      </motion.form>

      {/* SAVED INSTITUTIONS DIRECTORY */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 0.12, ease: EASE_OUT_EXPO }}
        className="overflow-hidden rounded-2xl border border-white/90 bg-white/88 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
          <h2 className="text-sm font-bold text-slate-900">
            Saved Institutions ({institutions.length})
          </h2>
          <span className="text-[11px] font-medium text-slate-400">
            Click a row to load details into the form above
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Institution Name (Tally)</th>
                <th className="px-4 py-3">Affiliation No</th>
                <th className="px-4 py-3">Session</th>
                <th className="px-4 py-3">City / State</th>
                <th className="px-4 py-3">Auto Fee</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {institutions.map((inst) => {
                const isSelected = selectedId === inst.id;
                return (
                  <tr
                    key={inst.id}
                    onClick={() => handleSelectRow(inst)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? "bg-orange-50/75" : "hover:bg-blue-50/40"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-blue-700">
                      {inst.code}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {inst.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600">
                      {inst.affiliationNo}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {inst.sessionYear}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {inst.city}, {inst.state}
                    </td>
                    <td className="px-4 py-3">
                      {inst.autoFeeGeneration ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                          <CheckCircle2 size={11} />
                          Enabled
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-500">
                          Off
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={inst.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(inst.id);
                        }}
                        title="Remove institution"
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
