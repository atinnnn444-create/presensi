import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiPlus, FiX } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminLayout from "../../components/layout/AdminLayout";

export default function DataJamPelajaran() {
  const [data, setData] = useState([]);
  const [filterHari, setFilterHari] = useState("Senin");
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({
    id_jam: null,
    hari: "Senin",
    jam_ke: "",
    jam_mulai: "",
    jam_selesai: "",
  });

  const token = localStorage.getItem("token");
  const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  /* ================= FETCH ================= */
  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jam-pelajaran",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setData(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error("Gagal mengambil data");
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (form.id_jam) {
        await axios.put(
          `http://localhost:5000/api/jam-pelajaran/${form.id_jam}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Data berhasil diupdate");
      } else {
        await axios.post(
          "http://localhost:5000/api/jam-pelajaran",
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Data berhasil ditambahkan");
      }

      setOpenModal(false);
      resetForm();
      fetchData();
    } catch {
      toast.error("Gagal menyimpan data");
    }
  };

  const resetForm = () => {
    setForm({
      id_jam: null,
      hari: filterHari,
      jam_ke: "",
      jam_mulai: "",
      jam_selesai: "",
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus data ini?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/jam-pelajaran/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Data berhasil dihapus");
      fetchData();
    } catch {
      toast.error("Gagal menghapus data");
    }
  };

  /* ================= FILTER + SEARCH ================= */
  const filteredData = data.filter(
    (d) =>
      d.hari === filterHari &&
      (
        d.jam_ke.toString().includes(search) ||
        d.jam_mulai.includes(search) ||
        d.jam_selesai.includes(search)
      )
  );

  return (
    <AdminLayout>
      <ToastContainer />

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-indigo-600">
            Data Jam Pelajaran
          </h1>
          <p className="text-sm text-gray-500">
            Filter hari untuk melihat jadwal
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setOpenModal(true);
          }}
          className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
        >
          <FiPlus /> Tambah Jam
        </button>
      </div>

      {/* CARD */}
      <div className="bg-white rounded-xl shadow p-5">
        {/* FILTER + SEARCH */}
        <div className="flex justify-between items-center mb-4">
          <select
            value={filterHari}
            onChange={(e) => {
              setFilterHari(e.target.value);
              setForm({ ...form, hari: e.target.value });
            }}
            className="border px-4 py-2 rounded-lg text-sm"
          >
            {hariList.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Cari jam..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded-lg text-sm w-56"
          />
        </div>

        {/* TABLE */}
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-center">Jam Ke</th>
              <th className="px-4 py-3 text-center">Mulai</th>
              <th className="px-4 py-3 text-center">Selesai</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id_jam} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 text-center font-medium">
                  {item.jam_ke}
                </td>
                <td className="px-4 py-3 text-center">
                  {item.jam_mulai}
                </td>
                <td className="px-4 py-3 text-center">
                  {item.jam_selesai}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => {
                        setForm(item);
                        setOpenModal(true);
                      }}
                      className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id_jam)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-gray-500"
                >
                  Data tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <div className="flex justify-between mb-4">
              <h2 className="font-semibold text-lg">
                {form.id_jam ? "Edit Jam" : "Tambah Jam"}
              </h2>
              <button onClick={() => setOpenModal(false)}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="number"
                placeholder="Jam Ke"
                value={form.jam_ke}
                onChange={(e) =>
                  setForm({ ...form, jam_ke: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="time"
                value={form.jam_mulai}
                onChange={(e) =>
                  setForm({ ...form, jam_mulai: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="time"
                value={form.jam_selesai}
                onChange={(e) =>
                  setForm({ ...form, jam_selesai: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <button className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600">
                Simpan
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
