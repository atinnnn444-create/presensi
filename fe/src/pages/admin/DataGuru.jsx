import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "../../components/layout/AdminLayout";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import FormDataGuru from "./FormDataGuru";
import ConfirmDeleteModal from "../../components/modal/Delete";

export default function DataGuru() {
  const [guru, setGuru] = useState([]);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  // DELETE MODAL STATE
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const token = localStorage.getItem("token");
  const API = "http://localhost:5000/api";

  /* ================= FETCH DATA ================= */
  const fetchGuru = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/data-guru`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGuru(res.data);
    } catch {
      toast.error("Gagal mengambil data guru");
    }
  }, [token]);

  useEffect(() => {
    fetchGuru();
  }, [fetchGuru]);

  /* ================= DELETE ================= */
  const handleDelete = async () => {
    try {
      setLoadingDelete(true);
      await axios.delete(`${API}/data-guru/${selectedId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Data guru berhasil dihapus");
      setOpenDelete(false);
      fetchGuru();
    } catch {
      toast.error("Gagal menghapus data guru");
    } finally {
      setLoadingDelete(false);
    }
  };

  /* ================= FILTER ================= */
  const filteredGuru = guru.filter(
    (g) =>
      g.nama_lengkap.toLowerCase().includes(search.toLowerCase()) ||
      (g.nip || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">

        {/* ===== HEADER ===== */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-blue-600">
              Data Guru
            </h1>
            <p className="text-sm text-slate-500">
              SMPN 1 Kamal
            </p>
          </div>

          <button
            onClick={() => {
              setEditData(null);
              setOpenForm(true);
            }}
            className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
          >
            <FiPlus /> Tambah Guru
          </button>
        </div>

        {/* ===== CARD TABLE ===== */}
        <div className="bg-white rounded-xl shadow p-5">

          {/* SEARCH */}
          <div className="flex justify-end mb-4">
            <input
              type="text"
              placeholder="Cari guru..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left w-12">No</th>
                  <th className="px-4 py-3 text-left">NIP</th>
                  <th className="px-4 py-3 text-left">Nama Guru</th>
                  <th className="px-4 py-3 text-left">Mapel</th>
                  <th className="px-4 py-3 text-center w-28">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredGuru.map((g, i) => (
                  <tr
                    key={g.id_guru}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3">{g.nip || "-"}</td>
                    <td className="px-4 py-3 font-medium text-slate-700">
                      {g.nama_lengkap}
                    </td>
                    <td className="px-4 py-3">
                      {g.nama_mapel ? (
                        <span className="inline-block bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs">
                          {g.nama_mapel}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => {
                            setEditData(g);
                            setOpenForm(true);
                          }}
                          className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition"
                        >
                          <FiEdit />
                        </button>

                        <button
                          onClick={() => {
                            setSelectedId(g.id_guru);
                            setOpenDelete(true);
                          }}
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredGuru.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-500">
                      Data tidak ditemukan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== MODAL FORM ===== */}
        <FormDataGuru
          isOpen={openForm}
          editData={editData}
          onClose={() => {
            setOpenForm(false);
            fetchGuru();
          }}
        />

        {/* ===== DELETE MODAL ===== */}
        <ConfirmDeleteModal
          open={openDelete}
          onClose={() => setOpenDelete(false)}
          onConfirm={handleDelete}
          loading={loadingDelete}
          title="Hapus Guru"
          description="Data guru yang dihapus tidak dapat dikembalikan."
        />
      </div>
    </AdminLayout>
  );
}
