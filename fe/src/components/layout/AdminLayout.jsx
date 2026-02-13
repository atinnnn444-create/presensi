import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiBookOpen,
  FiGrid,
  FiClock,
  FiFileText,
  FiEye,
  FiBarChart2,
  FiUser,
  FiSettings,
  FiLogOut,
  FiBell,
} from "react-icons/fi";

const sidebarItems = [
  { to: "/admin", label: "Dashboard", icon: FiHome },
  { to: "/admin/guru", label: "Data Guru", icon: FiUser },
  { to: "/admin/siswa", label: "Data Siswa", icon: FiUsers },
  { to: "/admin/mapel", label: "Data Mapel", icon: FiBookOpen },
  { to: "/admin/kelas", label: "Data Kelas", icon: FiGrid },
  { to: "/admin/jam", label: "Data Jam Pelajaran", icon: FiClock },

  // 🔽 DIUBAH DARI DATA IZIN / SAKIT
  { to: "/admin/jadwal", label: "Data Jadwal", icon: FiFileText },

  { to: "/admin/monitoring", label: "Monitoring Kehadiran", icon: FiEye },
  { to: "/admin/laporan", label: "Laporan", icon: FiBarChart2 },
  { to: "/admin/pengguna", label: "Data Pengguna", icon: FiUser },
  { to: "/admin/pengaturan", label: "Pengaturan", icon: FiSettings },
];

export default function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-40 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 flex flex-col`}
      >
        <div className="p-6 font-bold text-xl text-blue-700">
          SIPENSA
        </div>

        <nav className="px-4 flex-1 flex flex-col">
          <div className="space-y-1 flex-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
                ${
                  pathname === item.to
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <item.icon className="text-lg" />
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t">
            <button
              onClick={() => (window.location.href = "/")}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <FiLogOut className="text-lg" />
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* CONTENT */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen relative">
        {/* HEADER */}
        <header className="bg-white shadow flex items-center justify-between px-6 py-4 w-full z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-xl"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>
            <span className="font-semibold text-slate-700">
              Selamat Datang,{" "}
              <span className="text-blue-600">Admin</span>
            </span>
          </div>

          <button className="relative text-slate-600 hover:text-blue-600">
            <FiBell className="text-xl" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </header>

        {/* MAIN */}
        <main className="p-4 md:p-6 bg-slate-100 flex-1">
          {children}
        </main>
      </div>

      {/* OVERLAY MOBILE */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
