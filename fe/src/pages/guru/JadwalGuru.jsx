import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import GuruLayout from "../../components/layout/GuruLayout";

export default function JadwalGuru() {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  /* ================= FETCH JADWAL GURU LOGIN ================= */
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

  return (
    <GuruLayout>
      <div className="space-y-6">

        {/* ===== HEADER ===== */}
        <div>
          <h1 className="text-2xl font-semibold text-indigo-600">
            Jadwal Mengajar
          </h1>
          <p className="text-sm text-gray-500">
            {jadwal[0]?.nama_lengkap || "Guru"}
          </p>
        </div>

        {/* ===== CARD ===== */}
        <div className="bg-white rounded-xl shadow p-5">

          {/* LOADING */}
          {loading && (
            <p className="text-center text-gray-500 py-10">
              Memuat jadwal...
            </p>
          )}

          {/* EMPTY */}
          {!loading && jadwal.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              Jadwal belum tersedia
            </p>
          )}

          {/* TABLE */}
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
                  </tr>
                </thead>

                <tbody>
                  {jadwal.map((j, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 font-medium">
                        {j.hari}
                      </td>

                      <td className="px-4 py-3">
                        {j.jam_ke}
                      </td>

                      <td className="px-4 py-3">
                        {j.jam_mulai} - {j.jam_selesai}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className="
                            inline-block
                            bg-indigo-50 text-indigo-600
                            px-3 py-1 rounded-full text-xs
                          "
                        >
                          {j.nama_mapel}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        {j.nama_kelas}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </GuruLayout>
  );
}
