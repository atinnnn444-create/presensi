import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import GuruLayout from "../../components/layout/GuruLayout";

export default function PresensiManual() {
  const { id_jadwal } = useParams();
  const token = localStorage.getItem("token");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPresensi();
  }, []);

  const fetchPresensi = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/jadwal/${id_jadwal}/siswa`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengambil data presensi");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index, value) => {
    const updated = [...data];
    updated[index].status = value;
    setData(updated);
  };

  const handleSubmit = async () => {
    try {
      for (const p of data) {
        await axios.put(
          "http://localhost:5000/api/presensi/manual",
          {
            id_presensi: p.id_presensi,
            status: p.status,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      toast.success("Presensi berhasil disimpan");
    } catch (err) {
      console.error(err);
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
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">No</th>
                <th className="p-2">Nama</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((p, i) => (
                <tr key={p.id_presensi} className="border-t">
                  <td className="p-2">{p.no_absen}</td>
                  <td className="p-2">{p.nama_lengkap}</td>
                  <td className="p-2">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        handleChange(i, e.target.value)
                      }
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
