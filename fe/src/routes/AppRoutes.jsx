import { Routes, Route } from "react-router-dom";

/* =====================
   AUTH
   ===================== */
import Login from "../pages/auth/Login";
import RegisterGuru from "../pages/auth/RegisterGuru";
import RequestResetPassword from "../pages/auth/RequestResetPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import ProtectedRoute from "./ProtectedRoute";
import "react-toastify/dist/ReactToastify.css";

/* =====================
   ADMIN
   ===================== */
import AdminDashboard from "../pages/admin/Dashboard";
import DataGuru from "../pages/admin/DataGuru";
import DataSiswa from "../pages/admin/DataSiswa";
import DataMapel from "../pages/admin/DataMapel";
import DataKelas from "../pages/admin/DataKelas";
import DataJamPelajaran from "../pages/admin/DataJamPelajaran";
import DataJadwal from "../pages/admin/DataJadwal";
import MonitoringKehadiran from "../pages/admin/MonitoringKehadiran";
import LaporanKehadiran from "../pages/admin/LaporanKehadiran";
import DataPengguna from "../pages/admin/DataPengguna";
import Pengaturan from "../pages/admin/Pengaturan";

/* =====================
   GURU
   ===================== */
import DashboardGuru from "../pages/guru/Dashboard";
import ProfilGuru from "../pages/guru/Profil";
import JadwalGuru from "../pages/guru/JadwalGuru";
import ScanQrUpload from "../pages/guru/Scan.jsx";
import PresensiManual from "../pages/guru/PresensiManual";
import PresensiScan from "../pages/guru/PresensiScan";

/* =====================
   PIMPINAN
   ===================== */
import PimpinanDashboard from "../pages/pimpinan/Dashboard";
import MonitoringPresensi from "../pages/pimpinan/MonitoringPresensi";

/* =====================
   WRAPPER ROLE
   ===================== */
const Admin = (page) => (
  <ProtectedRoute role="admin">{page}</ProtectedRoute>
);

const Guru = (page) => (
  <ProtectedRoute role="guru">{page}</ProtectedRoute>
);

const Pimpinan = (page) => (
  <ProtectedRoute role="pimpinan">{page}</ProtectedRoute>
);

export default function AppRoutes() {
  return (
    <Routes>
      {/* =====================
          AUTH
          ===================== */}
      <Route path="/" element={<Login />} />
      <Route path="/register-guru" element={<RegisterGuru />} />

      {/* LUPA PASSWORD */}
      <Route
        path="/request-reset-password"
        element={<RequestResetPassword />}
      />

      {/* RESET PASSWORD VIA EMAIL */}
      <Route
        path="/reset-password/:token"
        element={<ResetPassword />}
      />

      {/* =====================
          ADMIN
          ===================== */}
      <Route path="/admin" element={Admin(<AdminDashboard />)} />
      <Route path="/admin/guru" element={Admin(<DataGuru />)} />

      <Route path="/admin/siswa" element={Admin(<DataSiswa />)} />
      <Route path="/admin/mapel" element={Admin(<DataMapel />)} />
      <Route path="/admin/kelas" element={Admin(<DataKelas />)} />
      <Route path="/admin/jam" element={Admin(<DataJamPelajaran />)} />
      <Route path="/admin/jadwal" element={Admin(<DataJadwal />)} />
      <Route path="/admin/monitoring" element={Admin(<MonitoringKehadiran />)} />
      <Route path="/admin/laporan" element={Admin(<LaporanKehadiran />)} />
      <Route path="/admin/pengguna" element={Admin(<DataPengguna />)} />
      <Route path="/admin/pengaturan" element={Admin(<Pengaturan />)} />

      {/* =====================
          GURU
          ===================== */}
      <Route path="/guru" element={Guru(<DashboardGuru />)} />
      <Route path="/guru/profil" element={Guru(<ProfilGuru />)} />
      <Route path="/guru/jadwal" element={Guru(<JadwalGuru />)} />
      <Route path="/guru/scan" element={Guru(<ScanQrUpload />)} />
      <Route path="/guru/presensi/manual" element={<PresensiManual />} />
<Route path="/guru/presensi/scan" element={<PresensiScan />} /> 


      {/* =====================
          PIMPINAN
          ===================== */}
      <Route path="/pimpinan" element={Pimpinan(<PimpinanDashboard />)} />
      <Route
        path="/pimpinan/monitoring"
        element={Pimpinan(<MonitoringPresensi />)}
      />
    </Routes>
  );
}
