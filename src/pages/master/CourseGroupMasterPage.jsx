import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Layers,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { createModuleService, getApiErrorMessage } from "../../services";
import { INITIAL_COURSE_GROUPS } from "../../data/courseCatalog";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const courseGroupApi = createModuleService("master", "course-group-master");

const EMPTY_FORM = {
  name: "",
  code: "",
};

export default function CourseGroupMasterPage() {
  const prefersReducedMotion = useReducedMotion();

  const [groups, setGroups] = useState(INITIAL_COURSE_GROUPS);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mode, setMode] = useState("add"); // "add" | "edit"
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  // Hydrate from live backend when VITE_USE_MOCK=false
  useEffect(() => {
    let active = true;
    courseGroupApi
      .list({}, INITIAL_COURSE_GROUPS)
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setGroups(rows);
        }
      })
      .catch(() => {
        // Keep initial mock groups if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredGroups = groups.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.code || "").toLowerCase().includes(q)
    );
  });

  const handleAddNew = () => {
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setMode("add");
    toast.info("Ready to add a new Course Group");
  };

  const handleCancel = () => {
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setMode("add");
  };

  const handleSelectGroup = (group) => {
    setSelectedId(group.id);
    setForm({ name: group.name, code: group.code || "" });
    setMode("edit");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedCode = form.code.trim().toUpperCase();

    if (!trimmedName) {
      toast.error("Group Name is required");
      return;
    }

    setSaving(true);
    try {
      if (mode === "edit" && selectedId) {
        const payload = { id: selectedId, name: trimmedName, code: trimmedCode };
        const updated = await courseGroupApi.update(selectedId, payload);
        setGroups((prev) =>
          prev.map((item) =>
            item.id === selectedId
              ? { ...item, ...updated, name: trimmedName, code: trimmedCode }
              : item
          )
        );
        toast.success(`"${trimmedName}" updated successfully`);
      } else {
        const duplicate = groups.some(
          (item) => item.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (duplicate) {
          toast.error("This Course Group already exists");
          return;
        }

        const newId = `CG-${String(groups.length + 1).padStart(2, "0")}-${Date.now().toString().slice(-3)}`;
        const payload = { id: newId, name: trimmedName, code: trimmedCode };
        const created = await courseGroupApi.create(payload);
        const record = {
          id: created?.id || newId,
          name: created?.name || trimmedName,
          code: created?.code ?? trimmedCode,
        };
        setGroups((prev) => [...prev, record]);
        setForm(EMPTY_FORM);
        setSelectedId(null);
        toast.success(`"${trimmedName}" added to Course Group List`);
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to save Course Group"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    const target = groups.find((item) => item.id === selectedId);
    setSaving(true);
    try {
      await courseGroupApi.remove(selectedId);
      setGroups((prev) => prev.filter((item) => item.id !== selectedId));
      setSelectedId(null);
      setForm(EMPTY_FORM);
      setMode("add");
      toast.success(`"${target?.name || "Course Group"}" removed`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to delete Course Group"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* HEADER ACTION BAR (matches screenshot: Add New / Cancel on right) */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
        className="flex flex-col justify-between gap-3 rounded-2xl border border-white/90 bg-white/88 px-5 py-3 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
            <Layers size={19} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Course Group Master
              </h1>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
                Master
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ${
                  mode === "edit"
                    ? "bg-amber-50 text-amber-700 ring-amber-200"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-200"
                }`}
              >
                {mode === "edit" ? "Editing" : "Add Mode"}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500">
              Create and manage faculty schools and course groups.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            onClick={handleAddNew}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[96px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/30 transition-all hover:brightness-105"
          >
            <Plus size={14} />
            Add New
          </motion.button>

          <motion.button
            type="button"
            onClick={handleCancel}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[84px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-600/25 transition-all hover:brightness-105"
          >
            <X size={14} />
            Cancel
          </motion.button>
        </div>
      </motion.div>

      {/* MAIN SPLIT CARD: LEFT FORM + RIGHT COURSE GROUP LIST */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.05, ease: EASE_OUT_EXPO }}
        className="relative overflow-hidden rounded-3xl border border-white/95 bg-white/88 shadow-[0_18px_48px_-18px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl"
      >
        {/* Subtle animated top accent bar */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="h-1 w-full bg-[linear-gradient(90deg,#f97316,#f59e0b,#3b82f6,#f97316)] bg-[length:200%_100%]"
        />

        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:p-6">
          {/* LEFT AREA: GROUP NAME & GROUP CODE */}
          <form onSubmit={handleSave} className="flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-xl">
                <div>
                  <label
                    htmlFor="group-name"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Group Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="group-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Enter course group name"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="group-code"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Group Code
                  </label>
                  <input
                    id="group-code"
                    type="text"
                    value={form.code}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        code: e.target.value.toUpperCase(),
                      }))
                    }
                    placeholder="e.g. SBM"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 font-mono text-xs font-semibold uppercase text-slate-900 placeholder:font-sans placeholder:font-medium placeholder:normal-case placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/12"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  type="submit"
                  disabled={saving}
                  whileHover={
                    prefersReducedMotion || saving
                      ? undefined
                      : { y: -1, scale: 1.02 }
                  }
                  whileTap={
                    prefersReducedMotion || saving ? undefined : { scale: 0.97 }
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 text-xs font-bold text-white shadow-md shadow-emerald-600/25 transition-all hover:brightness-105 disabled:opacity-60"
                >
                  <Save size={14} />
                  {saving
                    ? "Saving..."
                    : mode === "edit"
                      ? "Update Group"
                      : "Save Group"}
                </motion.button>

                {mode === "edit" && selectedId && (
                  <motion.button
                    type="button"
                    disabled={saving}
                    onClick={handleDelete}
                    whileHover={
                      prefersReducedMotion || saving ? undefined : { y: -1 }
                    }
                    whileTap={
                      prefersReducedMotion || saving
                        ? undefined
                        : { scale: 0.97 }
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 text-xs font-bold text-red-600 transition-all hover:bg-red-100 disabled:opacity-60"
                  >
                    <Trash2 size={14} />
                    Delete
                  </motion.button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50/75 px-4 py-3 text-[11.5px] text-slate-500">
              {mode === "edit" && selectedId ? (
                <span>
                  Editing selected group. Update the fields above and click{" "}
                  <strong className="font-semibold text-slate-700">
                    Update Group
                  </strong>
                  , or click{" "}
                  <strong className="font-semibold text-orange-600">
                    Add New
                  </strong>{" "}
                  to create another.
                </span>
              ) : (
                <span>
                  Tip: Click any item in{" "}
                  <strong className="font-semibold text-slate-700">
                    Course Group List
                  </strong>{" "}
                  on the right to view, edit, or remove it.
                </span>
              )}
            </div>
          </form>

          {/* RIGHT PANEL: COURSE GROUP LIST */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.22)]">
            {/* Dark header matching screenshot */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#28233d] via-[#322c4a] to-[#28233d] px-4 py-3 text-white">
              <span className="w-8" aria-hidden="true" />
              <h2 className="text-center text-[13.5px] font-bold tracking-wide">
                Course Group List
              </h2>
              <span className="inline-flex min-w-8 items-center justify-center rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white/95">
                {groups.length}
              </span>
            </div>

            {/* Subtle search bar inside panel */}
            <div className="border-b border-slate-100 bg-slate-50/70 px-3 py-2">
              <div className="relative">
                <Search
                  size={13}
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter course groups..."
                  className="h-8 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 text-[11.5px] text-slate-700 placeholder:text-slate-400 outline-none transition-colors focus:border-orange-400"
                />
              </div>
            </div>

            {/* Scrollable checklist */}
            <div className="max-h-[410px] divide-y divide-slate-100 overflow-y-auto overscroll-contain">
              {filteredGroups.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-slate-400">
                  No matching course groups found.
                </div>
              ) : (
                filteredGroups.map((group) => {
                  const isSelected = group.id === selectedId;
                  return (
                    <motion.button
                      key={group.id}
                      type="button"
                      onClick={() => handleSelectGroup(group)}
                      whileHover={
                        prefersReducedMotion ? undefined : { x: 2 }
                      }
                      className={`group flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "bg-orange-50/90 text-orange-700"
                          : "bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <CheckCircle2
                        size={16}
                        className={`shrink-0 transition-colors ${
                          isSelected
                            ? "text-orange-500"
                            : "text-slate-400/80 group-hover:text-orange-400"
                        }`}
                      />
                      <span className="min-w-0 flex-1 truncate text-[12px] font-medium">
                        {group.name}
                      </span>
                      {group.code && (
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                            isSelected
                              ? "bg-orange-100 text-orange-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {group.code}
                        </span>
                      )}
                    </motion.button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
