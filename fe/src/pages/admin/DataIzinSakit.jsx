import { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { FiEye } from "react-icons/fi";

export default function DataIzinSakit() {
  const [izinSakit, setIzinSakit] = useState([
    {
      id: 1,
      kode: "SKD6837599",
      tanggal: "21-07-2025 s/d 22-07-2025",
      nis: "200481100004",
      nama: "Bima Sakti",
      kelas: "9 C",
      diajukan: "Izin",
      keterangan: "Urusan Keluarga",
      status: "menunggu",
    },
    {
      id: 2,
      kode: "SKD6878457",
      tanggal: "03-08-2025",
      nis: "200481100004",
      nama: "Bima Sakti",
      kelas: "9 C",
      diajukan: "Sakit",
      keterangan: "Demam",
      status: "menunggu",
    },
  ]);

  // ================= VALIDASI ADMIN =================
  const handleStatus = (id, statusBaru) => {
    setIzinSakit((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
  };

  const renderStatus = (item) => {
    if (item.status === "disetujui") {
      return (
        <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
          Disetujui
        </span>
      );
    }

    if (item.status === "ditolak") {
      return (
        <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700">
          Ditolak
        </span>
      );
    }

    return (
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => handleStatus(item.id, "disetujui")}
          className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 hover:bg-green-200"
        >
          Setujui
        </button>
        <button
          onClick={() => handleStatus(item.id, "ditolak")}
          className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700 hover:bg-red-200"
        >
          Tolak
        </button>
      </div>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">

        {/* ===== HEADER ===== */}
        <div>
          <h1 className="text-2xl font-semibold text-blue-600">
            Data Izin / Sakit
          </h1>
          <p className="text-sm text-slate-500">SMPN 1 Kamal</p>
        </div>

        {/* ================= DESKTOP TABLE ================= */}
        <div className="bg-white rounded-xl shadow overflow-hidden hidden md:block">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">No</th>
                <th className="px-4 py-3 text-left">Kode</th>
                <th className="px-4 py-3 text-left">Nama</th>
                <th className="px-4 py-3 text-left">Kelas</th>
                <th className="px-4 py-3 text-left">Tanggal</th>
                <th className="px-4 py-3 text-left">Keterangan</th>
                <th className="px-4 py-3 text-center">Bukti</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>

            <tbody>
              {izinSakit.map((item, index) => (
                <tr key={item.id} className="border-t hover:bg-slate-50">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{item.kode}</td>
                  <td className="px-4 py-3">{item.nama}</td>
                  <td className="px-4 py-3">{item.kelas}</td>
                  <td className="px-4 py-3">{item.tanggal}</td>
                  <td className="px-4 py-3">{item.keterangan}</td>
                  <td className="px-4 py-3 text-center">
                    <button className="text-indigo-600 hover:text-indigo-800">
                      <FiEye />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {renderStatus(item)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= MOBILE CARD ================= */}
        <div className="md:hidden space-y-4">
          {izinSakit.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-4 space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-800">
                  {item.nama}
                </span>
                <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded">
                  {item.diajukan}
                </span>
              </div>

              <p className="text-sm text-slate-600">Kode: {item.kode}</p>
              <p className="text-sm text-slate-600">Kelas: {item.kelas}</p>
              <p className="text-sm text-slate-600">Tanggal: {item.tanggal}</p>
              <p className="text-sm text-slate-600">
                Keterangan: {item.keterangan}
              </p>

              <div className="flex items-center justify-between pt-2">
                <button className="text-indigo-600 hover:text-indigo-800">
                  <FiEye />
                </button>
                {renderStatus(item)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </AdminLayout>
  );
}
