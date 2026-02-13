import { useEffect, useState, useContext } from "react";
import axios from "axios";
import GuruLayout from "../../components/layout/GuruLayout";
import {
  Calendar,
  BarChart3,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

const API = "http://localhost:5000/api";

export default function DashboardGuru() {
  const { token } = useContext(AuthContext);

  const [namaLengkap, setNamaLengkap] = useState("");
  const [jadwalHariIni, setJadwalHariIni] = useState([]);
  const [rekap, setRekap] = useState({
    hadir: 0,
    sakit: 0,
    izin: 0,
    alfa: 0,
  });

  /* ================= GET PROFIL ================= */
  const fetchProfil = async () => {
    const res = await axios.get(`${API}/profil-guru`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNamaLengkap(res.data.data.nama_lengkap);
  };

  /* ================= GET JADWAL HARI INI ================= */
  const fetchJadwalHariIni = async () => {
    const hari = new Date().toLocaleDateString("id-ID", { weekday: "long" });

    const res = await axios.get(`${API}/jadwal-guru`, {
      headers: { Authorization: `Bearer ${token}` },
      params: { hari },
    });

    setJadwalHariIni(res.data.data || []);
  };

  /* ================= GET REKAP PRESENSI ================= */
  const fetchRekap = async () => {
    const res = await axios.get(`${API}/presensi/rekap-guru`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRekap(res.data.data);
  };

  useEffect(() => {
    if (!token) return;

    Promise.all([fetchProfil(), fetchJadwalHariIni(), fetchRekap()]).catch(() =>
      toast.error("Gagal memuat dashboard")
    );
  }, [token]);

  return (
    <GuruLayout>
      <div className="max-w-7xl mx-auto p-6 space-y-6">

        {/* ================= HI CARD ================= */}
        <div className="bg-blue-600 text-white rounded-xl p-6">
          <h1 className="text-2xl font-bold">
            Hi, {namaLengkap || "Guru"} 👋
          </h1>
          <p className="text-sm opacity-90">
            Semoga harimu menyenangkan dan penuh semangat mengajar
          </p>
        </div>

        {/* ================= JADWAL HARI INI ================= */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Calendar size={20} />
            Jadwal Hari Ini
          </h2>

          {jadwalHariIni.length === 0 ? (
            <p className="text-sm text-gray-500">Tidak ada jadwal hari ini</p>
          ) : (
            <ul className="space-y-3 text-sm">
              {jadwalHariIni.map((j) => (
                <li
                  key={j.id_jadwal}
                  className="flex justify-between border-b pb-2"
                >
                  <span>
                    {j.jam_mulai} - {j.jam_selesai}
                  </span>
                  <span className="font-medium">
                    {j.nama_mapel} - {j.nama_kelas}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ================= RINGKASAN ABSENSI ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <StatCard
            title="Hadir"
            value={rekap.hadir}
            icon={<CheckCircle className="text-green-600" />}
          />

          <StatCard
            title="Sakit"
            value={rekap.sakit}
            icon={<AlertCircle className="text-yellow-500" />}
          />

          <StatCard
            title="Izin"
            value={rekap.izin}
            icon={<Users className="text-blue-500" />}
          />

          <StatCard
            title="Alfa"
            value={rekap.alfa}
            icon={<XCircle className="text-red-500" />}
          />
        </div>

        {/* ================= GRAFIK ================= */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <BarChart3 size={20} />
            Grafik Kehadiran
          </h2>

          <div className="h-48 flex items-end gap-6">
            <Bar height={rekap.hadir} label="H" />
            <Bar height={rekap.sakit} label="S" />
            <Bar height={rekap.izin} label="I" />
            <Bar height={rekap.alfa} label="A" />
          </div>
        </div>

      </div>
    </GuruLayout>
  );
}

/* ================= KOMPONEN ================= */

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
      <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function Bar({ height, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-8 bg-blue-600 rounded-full"
        style={{ height: `${Math.min(height * 5, 100)}%` }}
      />
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}
