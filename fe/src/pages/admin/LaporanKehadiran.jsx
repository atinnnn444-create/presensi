import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";

export default function LaporanKehadiran() {
  const [bulan, setBulan] = useState("");
  const [tahun, setTahun] = useState("");
  const [siswa, setSiswa] = useState("");

  const dataMonitoring = [
    {
      id: 1,
      tanggal: "2026-01-03",
      nis: "200481100004",
      nama: "Bima Sakti",
      kelas: "9 C",
      mapel: "Bahasa Indonesia",
      jam: "07:30 - 09:30",
      status: "HADIR",
    },
    {
      id: 2,
      tanggal: "2026-01-04",
      nis: "200481100004",
      nama: "Bima Sakti",
      kelas: "9 C",
      mapel: "Matematika",
      jam: "09:30 - 11:00",
      status: "IZIN",
    },
    {
      id: 3,
      tanggal: "2026-01-05",
      nis: "200481100005",
      nama: "Siti Aminah",
      kelas: "9 B",
      mapel: "IPA",
      jam: "07:30 - 09:30",
      status: "HADIR",
    },
  ];

  const filtered = dataMonitoring.filter((item) => {
    const tgl = new Date(item.tanggal);
    return (
      (bulan === "" || tgl.getMonth() + 1 === parseInt(bulan)) &&
      (tahun === "" || tgl.getFullYear() === parseInt(tahun)) &&
      (siswa === "" || item.nama === siswa)
    );
  });

  const rekap = {
    HADIR: filtered.filter((i) => i.status === "HADIR").length,
    IZIN: filtered.filter((i) => i.status === "IZIN").length,
    SAKIT: filtered.filter((i) => i.status === "SAKIT").length,
    ALFA: filtered.filter((i) => i.status === "ALFA").length,
  };

  const daftarSiswa = [...new Set(dataMonitoring.map((i) => i.nama))];

  return (
    <AdminLayout>
      <div className="space-y-6">

        <div>
          <h1 className="text-2xl font-semibold text-blue-600">
            Laporan Kehadiran Siswa
          </h1>
          <p className="text-sm text-slate-500">SMPN 1 Kamal</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 space-y-4 max-w-xl">

          <select
            value={bulan}
            onChange={(e) => setBulan(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Bulan</option>
            {[...Array(12)].map((_, i) => (
              <option key={i} value={i + 1}>
                {new Date(0, i).toLocaleString("id-ID", { month: "long" })}
              </option>
            ))}
          </select>

          <select
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Tahun</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
          </select>

          <select
            value={siswa}
            onChange={(e) => setSiswa(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Nama Siswa</option>
            {daftarSiswa.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>

          <div className="flex gap-3 pt-2">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
              Cetak
            </button>
            <button className="bg-slate-600 text-white px-5 py-2 rounded-lg">
              Export to Excel
            </button>
          </div>
        </div>

        {filtered.length > 0 && (
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <h2 className="font-semibold text-slate-700">
              Rekap Kehadiran
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-green-50 text-green-700">
                Hadir: {rekap.HADIR}
              </div>
              <div className="p-4 rounded-lg bg-yellow-50 text-yellow-700">
                Izin: {rekap.IZIN}
              </div>
              <div className="p-4 rounded-lg bg-blue-50 text-blue-700">
                Sakit: {rekap.SAKIT}
              </div>
              <div className="p-4 rounded-lg bg-red-50 text-red-700">
                Alfa: {rekap.ALFA}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
