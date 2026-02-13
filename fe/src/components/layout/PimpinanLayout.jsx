import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiEye,
  FiBarChart2,
  FiLogOut,
} from "react-icons/fi";

export default function PimpinanLayout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-100 relative">

      {/* ========== SIDEBAR ========== */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          w-64 bg-white shadow-lg
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-6 font-bold text-xl text-blue-700">
          SIPENSA
          <p className="text-sm font-normal text-slate-500">
            Pimpinan
          </p>
        </div>

        <nav className="px-4 flex flex-col h-[calc(100vh-96px)]">
          <div className="space-y-1">
            <SidebarItem
              to="/pimpinan"
              icon={FiHome}
              label="Dashboard"
              active={location.pathname === "/pimpinan"}
            />

            <SidebarItem
              to="/pimpinan/monitoring"
              icon={FiEye}
              label="Monitoring Kehadiran"
              active={location.pathname === "/pimpinan/monitoring"}
            />

            <SidebarItem
              to="/pimpinan/rekap"
              icon={FiBarChart2}
              label="Rekapitulasi"
              active={location.pathname === "/pimpinan/rekap"}
            />
          </div>

          <div className="mt-auto pt-4 border-t">
            <LogoutItem />
          </div>
        </nav>
      </aside>

      {/* Overlay Mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ========== CONTENT ========== */}
      <div className="flex flex-col min-h-screen md:ml-64">

        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <button
            className="md:hidden text-xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700">
              Pimpinan
            </span>
          </div>
        </header>

        <main className="p-4 md:p-6 bg-slate-100 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ========== SIDEBAR ITEM ========== */
function SidebarItem({ to, icon: Icon, label, active }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
        ${
          active
            ? "bg-blue-100 text-blue-700"
            : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
        }
      `}
    >
      <Icon className="text-lg" />
      {label}
    </Link>
  );
}

/* ========== LOGOUT ========== */
function LogoutItem() {
  return (
    <button
      onClick={() => (window.location.href = "/")}
      className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
    >
      <FiLogOut className="text-lg" />
      Logout
    </button>
  );
}
