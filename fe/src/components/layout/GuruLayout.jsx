import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiCamera,
  FiCalendar,
  FiBarChart2,
  FiUser,
  FiLogOut,
  FiBell,
  FiChevronDown,
  FiChevronRight,
} from "react-icons/fi";
import { AuthContext } from "../../context/AuthContext";

export default function GuruLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [presensiOpen, setPresensiOpen] = useState(true); // default kebuka
  const location = useLocation();
  const { logout } = useContext(AuthContext);

  const isPresensiActive =
    location.pathname.includes("/guru/presensi");

  return (
    <div className="min-h-screen bg-slate-100">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          w-64 bg-white shadow-lg
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* LOGO */}
        <div className="px-6 py-5">
          <h1 className="font-bold text-xl text-blue-700">SIPENSA</h1>
        </div>

        {/* MENU */}
        <nav className="px-4 flex flex-col h-[calc(100vh-80px)]">
          <div className="space-y-1">

            <SidebarItem
              to="/guru"
              icon={FiHome}
              label="Dashboard"
              active={location.pathname === "/guru/dashboard"}
            />

            {/* ================= PRESENSI MENU ================= */}
            <button
              onClick={() => setPresensiOpen(!presensiOpen)}
              className={`w-full flex items-center justify-between px-4 py-2 rounded-lg
                text-sm font-medium transition
                ${
                  isPresensiActive
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }
              `}
            >
              <span className="flex items-center gap-3">
                <FiCamera className="text-lg" />
                Presensi
              </span>

              {presensiOpen ? <FiChevronDown /> : <FiChevronRight />}
            </button>

            {/* SUBMENU */}
            {presensiOpen && (
              <div className="ml-9 space-y-1">
                <SidebarItem
                  to="/guru/presensi/scan"
                  label="Scan QR"
                  active={location.pathname === "/guru/presensi/scan"}
                />
                <SidebarItem
                  to="/guru/presensi/manual"
                  label="Manual"
                  active={location.pathname === "/guru/presensi/manual"}
                />
              </div>
            )}

            <SidebarItem
              to="/guru/jadwal"
              icon={FiCalendar}
              label="Jadwal"
              active={location.pathname === "/guru/jadwal"}
            />

            <SidebarItem
              to="/guru/rekapitulasi"
              icon={FiBarChart2}
              label="Rekapitulasi"
              active={location.pathname === "/guru/rekapitulasi"}
            />

            <SidebarItem
              to="/guru/profil"
              icon={FiUser}
              label="Profil"
              active={location.pathname === "/guru/profil"}
            />
          </div>

          {/* LOGOUT */}
          <div className="mt-auto px-4 py-4">
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg
                         text-sm font-medium text-red-600
                         hover:bg-red-50 transition"
            >
              <FiLogOut className="text-lg" />
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* OVERLAY MOBILE */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* CONTENT */}
      <div className="flex flex-col min-h-screen md:ml-64">
        <header className="bg-white shadow-sm px-6 py-4
                           flex items-center justify-between
                           sticky top-0 z-40">

          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-xl"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>

            <p className="font-semibold text-lg">
              Selamat Datang, <span className="text-blue-600">Guru</span> 👋
            </p>
          </div>

          <button className="relative text-slate-600 hover:text-blue-600">
            <FiBell className="text-xl" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </header>

        <main className="p-4 md:p-6 bg-slate-100 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ================= SIDEBAR ITEM ================= */
function SidebarItem({ to, icon: Icon, label, active }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg
        text-sm font-medium transition
        ${
          active
            ? "bg-blue-100 text-blue-700"
            : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
        }
      `}
    >
      {Icon && <Icon className="text-lg" />}
      {label}
    </Link>
  );
}
