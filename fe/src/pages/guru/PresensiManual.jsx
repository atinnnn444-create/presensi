import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import GuruLayout from "../../components/layout/GuruLayout";

export default function PresensiManual() {
  const { id_jadwal } = useParams();
  const token = localStorage.getItem("token");

  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSiswa();
  }, []);

  const fetchSiswa = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/jadwal/${id_jadwal}/siswa`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSiswa(
        res.data.map((s) => ({
          ...s,
          status: "alfa",
        }))
      );
    } catch (err) {
      toast.error("Gagal mengambil data siswa");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index, value) => {
    const updated = [...siswa];
    updated[index].status = value;
    setSiswa(updated);
  };

  const handleSubmit = async () => {
    try {
      for (let s of siswa) {
        await axios.put(
          "http://localhost:5000/api/presensi/manual",
          {
            id_presensi: s.id_presensi,
            status: s.status,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      toast.success("Presensi manual berhasil disimpan");
    } catch (err) {
      toast.error("Gagal menyimpan presensi");
    }
  };

  return (
    <GuruLayout>
      <h1 className="text-xl font-semibold mb-4">Presensi Manual</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2">No</th>
                <th className="p-2">Nama</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {siswa.map((s, i) => (
                <tr key={i} className="border-t">
                  <td className="p-2">{s.no_absen}</td>
                  <td className="p-2">{s.nama_lengkap}</td>
                  <td className="p-2">
                    <select
                      value={s.status}
                      onChange={(e) => handleChange(i, e.target.value)}
                      className="border rounded px-2 py-1"
                    >
                      <option value="hadir">Hadir</option>
                      <option value="izin">Izin</option>
                      <option value="sakit">Sakit</option>
                      <option value="alfa">Alfa</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={handleSubmit}
            className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Simpan Presensi
          </button>
        </>
      )}
    </GuruLayout>
  );
}
