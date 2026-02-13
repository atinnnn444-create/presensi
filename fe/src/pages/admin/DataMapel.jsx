import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "../../components/layout/AdminLayout";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import FormDataMapel from "./FormDataMapel";

export default function DataMapel() {
  const [mapel, setMapel] = useState([]);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [selectedMapel, setSelectedMapel] = useState(null);

  const token = localStorage.getItem("token");

  /* ================= FETCH MAPEL ================= */
  const fetchMapel = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/datamapel", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMapel(res.data);
    } catch {
      toast.error("Gagal mengambil data mapel");
    }
  }, [token]);

  useEffect(() => {
    fetchMapel();
  }, [fetchMapel]);

  /* ================= DELETE (TOAST CONFIRM) ================= */
  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div className="text-sm text-center">
          <p className="mb-4 font-medium">
            Yakin ingin menghapus mapel ini?
          </p>

          <div className="flex justify-center gap-3">
            <button
              onClick={async () => {
                try {
                  await axios.delete(
                    `http://localhost:5000/api/datamapel/${id}`,
                    {
                      headers: { Authorization: `Bearer ${token}` },
                    }
                  );
                  toast.success("Mapel berhasil dihapus");
                  fetchMapel();
                } catch {
                  toast.error("Gagal menghapus mapel");
                }
                closeToast();
              }}
              className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600"
            >
              Hapus
            </button>

            <button
              onClick={closeToast}
              className="bg-gray-200 px-4 py-1.5 rounded-lg hover:bg-gray-300"
            >
              Batal
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeButton: false,
        closeOnClick: false,
        draggable: false,
        className: "toast-modal",
      }
    );
  };

  /* ================= FILTER ================= */
  const filteredMapel = mapel.filter(
    (m) =>
      m.nama_mapel.toLowerCase().includes(search.toLowerCase()) ||
      (m.kode_mapel || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* ===== HEADER ===== */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-blue-600">
              Data Mata Pelajaran
            </h1>
            <p className="text-sm text-slate-500">SMPN 1 Kamal</p>
          </div>

          <button
            onClick={() => {
              setSelectedMapel(null);
              setOpenForm(true);
            }}
            className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
          >
            <FiPlus /> Tambah Mapel
          </button>
        </div>

        {/* ===== CARD TABLE ===== */}
        <div className="bg-white rounded-xl shadow p-5">
          {/* SEARCH */}
          <div className="flex justify-end mb-4">
            <input
              type="text"
              placeholder="Cari mapel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm md:w-72"
            />
          </div>

          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">No</th>
                <th className="px-4 py-3 text-left">Kode Mapel</th>
                <th className="px-4 py-3 text-left">Nama Mapel</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredMapel.map((m, i) => (
                <tr key={m.id_mapel} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{m.kode_mapel || "-"}</td>
                  <td className="px-4 py-3">{m.nama_mapel}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => {
                          setSelectedMapel(m);
                          setOpenForm(true);
                        }}
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
                      >
                        <FiEdit />
                      </button>

                      <button
                        onClick={() => handleDelete(m.id_mapel)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMapel.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    Data tidak ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ===== FORM ===== */}
        <FormDataMapel
          open={openForm}
          onClose={() => setOpenForm(false)}
          onSuccess={fetchMapel}
          data={selectedMapel}
        />
      </div>
    </AdminLayout>
  );
}
