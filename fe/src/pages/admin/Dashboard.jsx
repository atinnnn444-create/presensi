import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* =====================
   Dummy Data Chart
   ===================== */
const attendanceData = [
  { time: "07.00", hadir: 30, izin: 5, sakit: 2, alfa: 1 },
  { time: "08.00", hadir: 45, izin: 3, sakit: 1, alfa: 2 },
  { time: "09.00", hadir: 60, izin: 4, sakit: 3, alfa: 1 },
  { time: "10.00", hadir: 75, izin: 6, sakit: 2, alfa: 0 },
  { time: "11.00", hadir: 90, izin: 5, sakit: 4, alfa: 2 },
];

export default function Dashboard() {
  return (
    <AdminLayout>
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-xs text-slate-500">Home / Dashboard</p>
      </div>

      {/* STAT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Hadir" subtitle="Hari Ini" value="145" color="emerald" />
        <StatCard title="Izin" subtitle="Hari Ini" value="145" color="indigo" />
        <StatCard title="Sakit" subtitle="Hari Ini" value="145" color="orange" />
        <StatCard title="Alfa" subtitle="Hari Ini" value="5" color="red" />
      </div>

      {/* CHART + CALENDAR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* CHART */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-slate-700 mb-3">
            Reports <span className="text-xs text-slate-400">/ Today</span>
          </h2>

          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="hadir" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="izin" stroke="#6366f1" strokeWidth={2} />
                <Line type="monotone" dataKey="sakit" stroke="#f97316" strokeWidth={2} />
                <Line type="monotone" dataKey="alfa" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CALENDAR */}
        <Calendar2026 />
      </div>
    </AdminLayout>
  );
}

/* =====================
   KALENDER 2026
   ===================== */
function Calendar2026() {
const year = new Date().getFullYear();
  const [month, setMonth] = useState(0); // Januari

  const monthNames = [
    "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember",
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div className="bg-white rounded-xl shadow p-4">
      {/* HEADER KALENDER */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setMonth((m) => Math.max(0, m - 1))}
          disabled={month === 0}
          className="
            p-1.5 rounded-full
            text-slate-600
            hover:bg-slate-100
            transition
            disabled:opacity-30
            disabled:cursor-not-allowed
          "
        >
          <ChevronLeft size={18} />
        </button>

        <h2 className="text-sm font-semibold text-slate-700">
          {monthNames[month]} {year}
        </h2>

        <button
          onClick={() => setMonth((m) => Math.min(11, m + 1))}
          disabled={month === 11}
          className="
            p-1.5 rounded-full
            text-slate-600
            hover:bg-slate-100
            transition
            disabled:opacity-30
            disabled:cursor-not-allowed
          "
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* NAMA HARI */}
      <div className="grid grid-cols-7 text-xs text-center text-slate-500 mb-2">
        {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* TANGGAL */}
      <div className="grid grid-cols-7 gap-1 text-sm">
        {days.map((day, i) => (
          <div
            key={i}
            className={`h-9 flex items-center justify-center rounded
              ${day ? "cursor-pointer hover:bg-slate-100" : ""}
            `}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =====================
   STAT CARD
   ===================== */
function StatCard({ title, subtitle, value, color }) {
  const colors = {
    emerald: "bg-emerald-400 text-emerald-500",
    indigo: "bg-indigo-500 text-indigo-500",
    orange: "bg-orange-500 text-orange-500",
    red: "bg-red-500 text-red-500",
  };

  return (
    <div className="bg-white rounded-xl shadow p-5 flex items-center gap-5">
      <div className={`w-14 h-14 rounded-full ${colors[color].split(" ")[0]}`} />
      <div>
        <p className={`text-sm font-semibold ${colors[color].split(" ")[1]}`}>
          {title}
          <span className="text-slate-400 font-normal"> | {subtitle}</span>
        </p>
        <h2 className="text-2xl font-bold text-slate-800 mt-1">
          {value}
        </h2>
      </div>
    </div>
  );
}
