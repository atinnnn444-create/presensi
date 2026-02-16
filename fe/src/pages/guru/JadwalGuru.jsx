import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom"; // ✅ TAMBAHAN
import axios from "axios";
import { toast } from "react-toastify";
import GuruLayout from "../../components/layout/GuruLayout";

export default function JadwalGuru() {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ STATE POPUP
  const [showPopup, setShowPopup] = useState(false);
  const [selectedJadwal, setSelectedJadwal] = useState(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate(); // ✅ TAMBAHAN

  const fetchJadwal = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/jadwal/guru/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJadwal(res.data);
    } catch (err) {
      toast.error("Gagal mengambil jadwal guru");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchJadwal();
  }, [fetchJadwal]);

  const handleMulai = (jadwalItem) => {
    setSelectedJadwal(jadwalItem);
    setShowPopup(true);
  };

  return (
    <GuruLayout>
      <div className="space-y-6">

        <div>
          <h1 className="text-2xl font-semibold text-indigo-600">
            Jadwal Mengajar
          </h1>
          <p className="text-sm text-gray-500">
            {jadwal[0]?.nama_lengkap || "Guru"}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-5">

          {loading && (
            <p className="text-center text-gray-500 py-10">
              Memuat jadwal...
            </p>
          )}

          {!loading && jadwal.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              Jadwal belum tersedia
            </p>
          )}

          {!loading && jadwal.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-4 py-3 text-left">Hari</th>
                    <th className="px-4 py-3 text-left">Jam Ke</th>
                    <th className="px-4 py-3 text-left">Waktu</th>
                    <th className="px-4 py-3 text-left">Mapel</th>
                    <th className="px-4 py-3 text-left">Kelas</th>
                    <th className="px-4 py-3 text-left">Presensi</th>
                  </tr>
                </thead>

                <tbody>
                  {jadwal.map((j, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 font-medium">{j.hari}</td>
                      <td className="px-4 py-3">{j.jam_ke}</td>
                      <td className="px-4 py-3">
                        {j.jam_mulai} - {j.jam_selesai}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs">
                          {j.nama_mapel}
                        </span>
                      </td>
                      <td className="px-4 py-3">{j.nama_kelas}</td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleMulai(j)}
                          className="
                            bg-indigo-600 hover:bg-indigo-700
                            text-white text-xs font-medium
                            px-3 py-1.5 rounded-lg
                            transition
                          "
                        >
                          Mulai
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ✅ POPUP MODAL */}
        {showPopup && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg w-80 p-5 space-y-4">

              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Pilih Mode Presensi
                </h2>
                <p className="text-xs text-gray-500">
                  {selectedJadwal?.nama_mapel} - {selectedJadwal?.nama_kelas}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    navigate(`/guru/presensi/manual`);
                    setShowPopup(false);
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm py-2 rounded-lg transition"
                >
                  Manual
                </button>

                <button
                  onClick={() => {
                    navigate(`/guru/presensi/scan`);
                    setShowPopup(false);
                  }}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm py-2 rounded-lg transition"
                >
                  Scan
                </button>
              </div>

              <button
                onClick={() => setShowPopup(false)}
                className="w-full text-xs text-gray-500 hover:text-gray-700"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </div>
    </GuruLayout>
  );
}
