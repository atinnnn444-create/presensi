import { useState } from "react";
import PimpinanLayout from "../../components/layout/PimpinanLayout";

export default function MonitoringPresensi() {
  const [kelas, setKelas] = useState("");
  const [mapel, setMapel] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [search, setSearch] = useState("");

  const data = [
    {
      id: 1,
      nis: "200481100004",
      nama: "Bima Sakti",
      kelas: "9 C",
      mapel: "Bahasa Indonesia",
      jam: "07:30 - 09:30",
      status: "HADIR",
    },
    {
      id: 2,
      nis: "200481100005",
      nama: "Siti Aminah",
      kelas: "9 B",
      mapel: "Matematika",
      jam: "09:30 - 11:00",
      status: "IZIN",
    },
    {
      id: 3,
      nis: "200481100006",
      nama: "Rizky Pratama",
      kelas: "9 A",
      mapel: "IPA",
      jam: "11:00 - 12:30",
      status: "ALFA",
    },
  ];

  const filteredData = data.filter((item) => {
    return (
      (kelas === "" || item.kelas === kelas) &&
      (mapel === "" || item.mapel === mapel) &&
      (
        item.nis.toLowerCase().includes(search.toLowerCase()) ||
        item.nama.toLowerCase().includes(search.toLowerCase())
      )
    );
  });

  return (
    <PimpinanLayout>
      <div className="space-y-6">

        {/* ===== TITLE ===== */}
        <div>
          <h1 className="text-2xl font-semibold text-blue-600">
            Monitoring Absen Siswa
          </h1>
          <p className="text-sm text-slate-500">SMPN 1 Kamal</p>
        </div>

        {/* ===== CARD ===== */}
        <div className="bg-white rounded-xl shadow p-6 space-y-6">

          {/* ===== FILTER ===== */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <select
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">Pilih kelas</option>
              <option value="9 A">9 A</option>
              <option value="9 B">9 B</option>
              <option value="9 C">9 C</option>
            </select>

            <select
              value={mapel}
              onChange={(e) => setMapel(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">Mapel</option>
              <option value="Matematika">Matematika</option>
              <option value="Bahasa Indonesia">Bahasa Indonesia</option>
              <option value="IPA">IPA</option>
            </select>

            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />

            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 text-left">No</th>
                  <th className="px-4 py-3 text-left">NIS</th>
                  <th className="px-4 py-3 text-left">Nama Siswa</th>
                  <th className="px-4 py-3 text-left">Kelas</th>
                  <th className="px-4 py-3 text-left">Mata Pelajaran</th>
                  <th className="px-4 py-3 text-left">Jam Absen</th>
                  <th className="px-4 py-3 text-left">Keterangan</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.map((item, index) => (
                  <tr key={item.id} className="border-t hover:bg-slate-50">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">{item.nis}</td>
                    <td className="px-4 py-3">{item.nama}</td>
                    <td className="px-4 py-3">{item.kelas}</td>
                    <td className="px-4 py-3">{item.mapel}</td>
                    <td className="px-4 py-3">{item.jam}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium
                        ${
                          item.status === "HADIR"
                            ? "bg-green-100 text-green-600"
                            : item.status === "IZIN"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-6 text-slate-500">
                      Data tidak ditemukan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ================= MOBILE CARD ================= */}
          <div className="md:hidden space-y-4">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-4 hover:bg-slate-50 transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-slate-800">
                    {item.nama}
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded
                    ${
                      item.status === "HADIR"
                        ? "bg-green-100 text-green-600"
                        : item.status === "IZIN"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-sm text-slate-600">NIS: {item.nis}</p>
                <p className="text-sm text-slate-600">Kelas: {item.kelas}</p>
                <p className="text-sm text-slate-600">Mapel: {item.mapel}</p>
                <p className="text-sm text-slate-600">Jam: {item.jam}</p>
              </div>
            ))}

            {filteredData.length === 0 && (
              <p className="text-center text-slate-500">
                Data tidak ditemukan
              </p>
            )}
          </div>

        </div>
      </div>
    </PimpinanLayout>
  );
}
