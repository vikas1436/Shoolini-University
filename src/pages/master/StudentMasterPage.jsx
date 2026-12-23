import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BookOpenCheck,
  Plus,
  Search,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "sonner";

import StatusBadge from "../../components/StatusBadge";
import { usePortal } from "../../context/usePortal";
import { CAMPUSES, formatINR } from "../../data/portalData";

export default function StudentMasterPage() {
  const { students, addStudent, campus } = usePortal();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    enrolmentNo: "",
    name: "",
    program: "B.Tech CSE (AI & ML)",
    semester: "Sem 2",
    batch: "2026-2030",
    phone: "",
    totalFee: "145000",
  });

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((stu) => {
      if (statusFilter !== "ALL" && stu.status !== statusFilter) return false;
      if (!q) return true;
      return (
        stu.enrolmentNo.toLowerCase().includes(q) ||
        stu.name.toLowerCase().includes(q) ||
        stu.program.toLowerCase().includes(q)
      );
    });
  }, [students, search, statusFilter]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!form.enrolmentNo.trim() || !form.name.trim()) {
      toast.error("Enrolment number and student name are required");
      return;
    }

    const totalFee = Math.max(0, Number(form.totalFee) || 0);
    const created = {
      id: `STU-${students.length + 101}`,
      enrolmentNo: form.enrolmentNo.trim().toUpperCase(),
      name: form.name.trim(),
      program: form.program.trim(),
      semester: form.semester,
      batch: form.batch,
      campus: campus || CAMPUSES[0],
      phone: form.phone.trim() || "+91 98160-00000",
      totalFee,
      paidFee: 0,
      scholarship: 0,
      concession: 0,
      status: "Active",
    };

    addStudent(created);
    toast.success(`Added ${created.name} (${created.enrolmentNo})`);
    setForm({
      enrolmentNo: "",
      name: "",
      program: "B.Tech CSE (AI & ML)",
      semester: "Sem 2",
      batch: "2026-2030",
      phone: "",
      totalFee: "145000",
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
            <Users size={21} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
                Master
              </span>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Student Master
              </h1>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-orange-700 ring-1 ring-orange-200/80">
                {students.length} Records
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
              Manage student enrolment profiles, fee structures, and direct
              ledger/payment access.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={prefersReducedMotion ? undefined : { y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition-all hover:brightness-105"
        >
          <Plus size={16} />
          New Student
        </motion.button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/90 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search enrolment no, name or program..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {["ALL", "Active", "Pass Out", "Left Out"].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  statusFilter === status
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                }`}
              >
                {status === "ALL" ? "All" : status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">Enrolment No.</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total Fee</th>
                <th className="px-4 py-3 text-right">Paid</th>
                <th className="px-4 py-3 text-right">Balance</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((stu) => {
                const balance = Math.max(
                  0,
                  stu.totalFee - stu.paidFee - stu.scholarship - stu.concession
                );

                return (
                  <tr
                    key={stu.id}
                    className="transition-colors hover:bg-blue-50/40"
                  >
                    <td className="px-4 py-3 font-mono font-semibold text-blue-700">
                      {stu.enrolmentNo}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{stu.name}</p>
                      <p className="text-[11px] text-slate-400">{stu.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-700">
                        {stu.program}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {stu.semester} • {stu.batch}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={stu.status} />
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-700">
                      {formatINR(stu.totalFee)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                      {formatINR(stu.paidFee)}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-orange-600">
                      {formatINR(balance)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/reports/student-ledger?enrolment=${encodeURIComponent(
                                stu.enrolmentNo
                              )}`
                            )
                          }
                          title="Open Student Ledger"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
                        >
                          <BookOpenCheck size={12} />
                          Ledger
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/transaction/offline-receipt?enrolment=${encodeURIComponent(
                                stu.enrolmentNo
                              )}`
                            )
                          }
                          title="Collect Offline Receipt"
                          className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-200/80 transition-colors hover:bg-orange-100"
                        >
                          <Wallet size={12} />
                          Pay
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-3xl border border-white bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <UserPlus size={18} />
                  </span>
                  <h2 className="text-base font-bold text-slate-900">
                    Register Student
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddStudent} className="mt-4 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Enrolment No.
                    </label>
                    <input
                      type="text"
                      value={form.enrolmentNo}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, enrolmentNo: e.target.value }))
                      }
                      placeholder="GF/2026/0012"
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Student Name"
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Program
                  </label>
                  <input
                    type="text"
                    value={form.program}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, program: e.target.value }))
                    }
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Annual Fee (INR)
                    </label>
                    <input
                      type="number"
                      value={form.totalFee}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, totalFee: e.target.value }))
                      }
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="+91 98160-00000"
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-xs font-bold text-white shadow-sm hover:brightness-105"
                  >
                    Save Student
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
