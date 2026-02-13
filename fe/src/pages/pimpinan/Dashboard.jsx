import PimpinanLayout from "../../components/layout/PimpinanLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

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

export default function DashboardPimpinan() {
  return (
    <PimpinanLayout>
      {/* ================= HEADER ================= */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">
          Dashboard Pimpinan
        </h1>
        <p className="text-xs text-slate-500">
          Home / Dashboard Pimpinan
        </p>
      </div>

      {/* ================= STATISTIK ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Hadir" subtitle="Hari Ini" value="145" color="emerald" />
        <StatCard title="Izin" subtitle="Hari Ini" value="12" color="indigo" />
        <StatCard title="Sakit" subtitle="Hari Ini" value="8" color="orange" />
        <StatCard title="Alfa" subtitle="Hari Ini" value="5" color="red" />
      </div>

      {/* ================= CHART ================= */}
      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="text-sm font-semibold text-slate-700 mb-3">
          Laporan Kehadiran
          <span className="text-xs text-slate-400 ml-1">
            / Hari Ini
          </span>
        </h2>

        <div className="h-[240px] w-full">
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
    </PimpinanLayout>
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
          <span className="text-slate-400 font-normal">
            {" "} | {subtitle}
          </span>
        </p>
        <h2 className="text-2xl font-bold text-slate-800 mt-1">
          {value}
        </h2>
      </div>
    </div>
  );
}
