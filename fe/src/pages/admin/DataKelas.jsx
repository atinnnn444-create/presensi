import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { FiTrash2, FiPlus, FiEdit2 } from "react-icons/fi";
import AdminLayout from "../../components/layout/AdminLayout";
import FormDataKelas from "./FormDataKelas";

export default function DataKelas() {
  const [kelas, setKelas] = useState([]);
  const [filteredKelas, setFilteredKelas] = useState([]);
  const [search, setSearch] = useState("");
  const [filterTingkat, setFilterTingkat] = useState("");
  const [loading, setLoading] = useState(false);

  // ===== NOTIF MANUAL =====
  const [notif, setNotif] = useState({
    show: false,
    message: "",
    type: "success", // success | error
  });

  // ===== DELETE MODAL =====
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [openForm, setOpenForm] = useState(false);
  const [selectedKelas, setSelectedKelas] = useState(null);

  const token = localStorage.getItem("token");

  // ===== AUTO HIDE NOTIF (3 DETIK) =====
  useEffect(() => {
    if (!notif.show) return;

    const timer = setTimeout(() => {
      setNotif({ show: false, message: "", type: "success" });
    }, 3000);

    return () => clearTimeout(timer);
  }, [notif.show]);

  // ===== FETCH DATA =====
  const fetchKelas = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/kelas", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = res.data.data || res.data;
      setKelas(data);
      setFilteredKelas(data);
    } catch {
      setNotif({
        show: true,
        message: "Gagal mengambil data kelas",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchKelas();
  }, [fetchKelas]);

  // ===== FILTER =====
  useEffect(() => {
    let data = [...kelas];

    if (filterTingkat) {
      data = data.filter((k) =>
        k.nama_kelas?.startsWith(filterTingkat)
      );
    }

    if (search) {
      const keyword = search.toLowerCase();
      data = data.filter(
        (k) =>
          k.nama_kelas?.toLowerCase().includes(keyword) ||
          k.wali_kelas?.toLowerCase().includes(keyword)
      );
    }

    setFilteredKelas(data);
  }, [kelas, search, filterTingkat]);

  // ===== DELETE HANDLER =====
  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/kelas/${deleteId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setNotif({
        show: true,
        message: "Data kelas berhasil dihapus",
        type: "success",
      });

      fetchKelas();
    } catch {
      setNotif({
        show: true,
        message: "Gagal menghapus data kelas",
        type: "error",
      });
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  return (
    <AdminLayout>
      {/* ================= NOTIF ================= */}
      {notif.show && (
        <div
          className={`mb-4 px-4 py-3 rounded-lg border text-sm font-medium
            ${
              notif.type === "success"
                ? "bg-green-100 border-green-300 text-green-700"
                : "bg-red-100 border-red-300 text-red-700"
            }`}
        >
          {notif.message}
        </div>
      )}

      {/* ================= MODAL DELETE ================= */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowConfirm(false)}
          />

          <div className="relative bg-white rounded-xl shadow-lg w-[90%] max-w-sm p-6 z-10">
            <h3 className="text-lg font-semibold text-center mb-2">
              Konfirmasi Hapus
            </h3>

            <p className="text-sm text-gray-600 text-center mb-6">
              Yakin ingin menghapus data kelas ini?
            </p>

            <div className="flex justify-center gap-3">
              <button
                onClick={confirmDelete}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Hapus
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-blue-600">
            Data Kelas
          </h1>
          <p className="text-gray-500">SMPN 1 Kamal</p>
        </div>

        <button
          onClick={() => {
            setSelectedKelas(null);
            setOpenForm(true);
          }}
          className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg"
        >
          <FiPlus /> Tambah Kelas
        </button>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="bg-white rounded-xl shadow p-5">
        {/* FILTER */}
        <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-4">
          <select
            value={filterTingkat}
            onChange={(e) => setFilterTingkat(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm w-40"
          >
            <option value="">Semua Kelas</option>
            <option value="7">Kelas 7</option>
            <option value="8">Kelas 8</option>
            <option value="9">Kelas 9</option>
          </select>

          <input
            type="text"
            placeholder="Cari kelas / wali kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm md:w-72"
          />
        </div>

        {loading ? (
          <p className="py-6 text-center">Loading...</p>
        ) : (
          <>
            {/* MOBILE */}
            <div className="grid gap-4 md:hidden">
              {filteredKelas.map((k) => (
                <div
                  key={k.id_kelas}
                  className="border rounded-xl p-4 shadow-sm"
                >
                  <h3 className="font-semibold text-lg">
                    {k.nama_kelas}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Wali: {k.wali_kelas}
                  </p>
                  <p className="text-sm mt-1">
                    👥 {k.jumlah_siswa} siswa
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => {
                        setSelectedKelas(k);
                        setOpenForm(true);
                      }}
                      className="text-blue-500 p-2 rounded-lg hover:bg-blue-50"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      onClick={() => handleDelete(k.id_kelas)}
                      className="text-red-500 p-2 rounded-lg hover:bg-red-50"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 text-left">Nama Kelas</th>
                    <th className="px-4 py-3 text-left">Jumlah Siswa</th>
                    <th className="px-4 py-3 text-left">Wali Kelas</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredKelas.map((k, i) => (
                    <tr
                      key={k.id_kelas}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="px-4 py-3">{i + 1}</td>
                      <td className="px-4 py-3">{k.nama_kelas}</td>
                      <td className="px-4 py-3">
                        {k.jumlah_siswa} siswa
                      </td>
                      <td className="px-4 py-3">{k.wali_kelas}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedKelas(k);
                              setOpenForm(true);
                            }}
                            className="text-blue-500 p-2 rounded-lg hover:bg-blue-50"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDelete(k.id_kelas)}
                            className="text-red-500 p-2 rounded-lg hover:bg-red-50"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <FormDataKelas
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSuccess={fetchKelas}
        data={selectedKelas}
      />
    </AdminLayout>
  );
}
