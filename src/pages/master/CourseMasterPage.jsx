import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  GraduationCap,
  LogOut,
  Plus,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import {
  COURSE_DURATION_OPTIONS,
  COURSE_UOM_OPTIONS,
  INITIAL_COURSE_GROUPS,
  INITIAL_COURSES,
} from "../../data/courseCatalog";
import { createModuleService, getApiErrorMessage } from "../../services";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const courseApi = createModuleService("master", "course-master");
const courseGroupApi = createModuleService("master", "course-group-master");

const EMPTY_FORM = {
  courseGroup: "",
  name: "",
  duration: "",
  uom: "None",
};

export default function CourseMasterPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [courseGroups, setCourseGroups] = useState(INITIAL_COURSE_GROUPS);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mode, setMode] = useState("add"); // "add" | "edit"
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  // Hydrate from live backend when VITE_USE_MOCK=false
  useEffect(() => {
    let active = true;
    courseApi
      .list({}, INITIAL_COURSES)
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setCourses(rows);
        }
      })
      .catch(() => {
        // Fallback to mock catalog
      });

    courseGroupApi
      .list({}, INITIAL_COURSE_GROUPS)
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setCourseGroups(rows);
        }
      })
      .catch(() => {
        // Fallback to mock groups
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.courseGroup || "").toLowerCase().includes(q)
    );
  }, [courses, search]);

  const handleAddNew = () => {
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setMode("add");
    toast.info("Ready to add a new Course");
  };

  const handleExit = () => {
    if (mode === "edit" && selectedId) {
      setSelectedId(null);
      setForm(EMPTY_FORM);
      setMode("add");
      return;
    }
    navigate("/home");
  };

  const handleSelectCourse = (course) => {
    setSelectedId(course.id);
    setForm({
      courseGroup: course.courseGroup || "",
      name: course.name,
      duration: course.duration || "",
      uom: course.uom || "None",
    });
    setMode("edit");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    if (!trimmedName) {
      toast.error("Course Name is required");
      return;
    }

    setSaving(true);
    try {
      if (mode === "edit" && selectedId) {
        const payload = {
          id: selectedId,
          courseGroup: form.courseGroup,
          name: trimmedName,
          duration: form.duration,
          uom: form.uom,
        };
        const updated = await courseApi.update(selectedId, payload);
        setCourses((prev) =>
          prev.map((item) =>
            item.id === selectedId
              ? { ...item, ...updated, ...payload }
              : item
          )
        );
        toast.success(`"${trimmedName}" updated successfully`);
      } else {
        const duplicate = courses.some(
          (item) => item.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (duplicate) {
          toast.error("This Course already exists in the list");
          return;
        }

        const newId = `CRS-${String(courses.length + 1).padStart(3, "0")}-${Date.now().toString().slice(-3)}`;
        const payload = {
          id: newId,
          courseGroup: form.courseGroup,
          name: trimmedName,
          duration: form.duration,
          uom: form.uom,
        };
        const created = await courseApi.create(payload);
        const record = {
          id: created?.id || newId,
          name: created?.name || trimmedName,
          courseGroup: created?.courseGroup ?? form.courseGroup,
          duration: created?.duration ?? form.duration,
          uom: created?.uom ?? form.uom,
        };
        setCourses((prev) => [record, ...prev]);
        setForm(EMPTY_FORM);
        setSelectedId(null);
        toast.success(`"${trimmedName}" added to Course Master List`);
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to save Course"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    const target = courses.find((item) => item.id === selectedId);
    setSaving(true);
    try {
      await courseApi.remove(selectedId);
      setCourses((prev) => prev.filter((item) => item.id !== selectedId));
      setSelectedId(null);
      setForm(EMPTY_FORM);
      setMode("add");
      toast.success(`"${target?.name || "Course"}" removed`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to delete Course"));
    } finally {
      setSaving(false);
    }
  };

  const fieldClass =
    "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-orange-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/12";

  return (
    <div className="space-y-4">
      {/* HEADER ACTION BAR (matches screenshot: Add New / Exit on right) */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
        className="flex flex-col justify-between gap-3 rounded-2xl border border-white/90 bg-white/88 px-5 py-3 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
            <GraduationCap size={20} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Course Master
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
              Manage academic programs, duration, UOM, and linked course groups.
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
            onClick={handleExit}
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-9 min-w-[78px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-red-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-600/25 transition-all hover:brightness-105"
          >
            <LogOut size={14} />
            Exit
          </motion.button>
        </div>
      </motion.div>

      {/* MAIN SPLIT CARD: LEFT FORM + RIGHT COURSE MASTER LIST */}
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

        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_390px] lg:p-6">
          {/* LEFT AREA: COURSE GROUP, COURSE NAME, COURSE DURATION, UOM */}
          <form onSubmit={handleSave} className="flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <div>
                  <label
                    htmlFor="course-group"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Course Group
                  </label>
                  <select
                    id="course-group"
                    value={form.courseGroup}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        courseGroup: e.target.value,
                      }))
                    }
                    className={fieldClass}
                  >
                    <option value="">Select</option>
                    {courseGroups.map((group) => (
                      <option key={group.id} value={group.name}>
                        {group.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="course-name"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Course Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="course-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Enter course name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="course-duration"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    Course Duration
                  </label>
                  <select
                    id="course-duration"
                    value={form.duration}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, duration: e.target.value }))
                    }
                    className={fieldClass}
                  >
                    <option value="">---Select---</option>
                    {COURSE_DURATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="course-uom"
                    className="mb-1.5 block text-[13px] font-semibold text-slate-700"
                  >
                    UOM
                  </label>
                  <select
                    id="course-uom"
                    value={form.uom}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, uom: e.target.value }))
                    }
                    className={fieldClass}
                  >
                    {COURSE_UOM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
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
                      ? "Update Course"
                      : "Save Course"}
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
                  Editing selected course. Assign{" "}
                  <strong className="font-semibold text-slate-700">
                    Course Group
                  </strong>
                  ,{" "}
                  <strong className="font-semibold text-slate-700">
                    Duration
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-slate-700">UOM</strong>,
                  then click{" "}
                  <strong className="font-semibold text-slate-700">
                    Update Course
                  </strong>
                  .
                </span>
              ) : (
                <span>
                  Tip: Click any course in{" "}
                  <strong className="font-semibold text-slate-700">
                    Course Master List
                  </strong>{" "}
                  on the right to view, edit, or delete it. Showing{" "}
                  <strong className="font-semibold text-slate-700">
                    {filteredCourses.length}
                  </strong>{" "}
                  of{" "}
                  <strong className="font-semibold text-slate-700">
                    {courses.length}
                  </strong>{" "}
                  courses.
                </span>
              )}
            </div>
          </form>

          {/* RIGHT PANEL: COURSE MASTER LIST */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.22)]">
            {/* Dark header matching screenshot */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#28233d] via-[#322c4a] to-[#28233d] px-4 py-3 text-white">
              <span className="w-10" aria-hidden="true" />
              <h2 className="text-center text-[13.5px] font-bold tracking-wide">
                Course Master List
              </h2>
              <span className="inline-flex min-w-10 items-center justify-center rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white/95">
                {courses.length}
              </span>
            </div>

            {/* Quick search filter */}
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
                  placeholder="Search courses..."
                  className="h-8 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 text-[11.5px] text-slate-700 placeholder:text-slate-400 outline-none transition-colors focus:border-orange-400"
                />
              </div>
            </div>

            {/* Scrollable course list */}
            <div className="max-h-[460px] divide-y divide-slate-100 overflow-y-auto overscroll-contain">
              {filteredCourses.length === 0 ? (
                <div className="px-4 py-10 text-center text-xs text-slate-400">
                  No matching courses found.
                </div>
              ) : (
                filteredCourses.map((course) => {
                  const isSelected = course.id === selectedId;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => handleSelectCourse(course)}
                      className={`group flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-all duration-150 ${
                        isSelected
                          ? "bg-orange-50/90 text-orange-700"
                          : "bg-white text-slate-700 hover:translate-x-0.5 hover:bg-slate-50"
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
                        {course.name}
                      </span>
                    </button>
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
