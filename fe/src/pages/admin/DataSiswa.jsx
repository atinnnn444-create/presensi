import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
  FiDownload,
} from "react-icons/fi";
import AdminLayout from "../../components/layout/AdminLayout";
import FormDataSiswa from "./FormDataSiswa";

export default function DataSiswa() {
  const [siswa, setSiswa] = useState([]);
  const [kelasList, setKelasList] = useState([]);

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [qrImage, setQrImage] = useState(null);

  const [search, setSearch] = useState("");
  const [filterKelas, setFilterKelas] = useState("");

  const token = localStorage.getItem("token");

  /* ================= FETCH KELAS ================= */
  const fetchKelas = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/kelas", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // urutkan biar rapi
      const kelasSorted = res.data.sort((a, b) =>
        a.nama_kelas.localeCompare(b.nama_kelas)
      );

      setKelasList(kelasSorted);

      // default ke kelas 7A
      const kelas7A = kelasSorted.find(
        (k) => k.nama_kelas.toUpperCase() === "7A"
      );

      if (kelas7A) {
        setFilterKelas(kelas7A.id);
      } else if (kelasSorted.length > 0) {
        // fallback kalau 7A tidak ada
        setFilterKelas(kelasSorted[0].id);
      }
    } catch {
      toast.error("Gagal mengambil data kelas");
    }
  }, [token]);

  /* ================= FETCH SISWA ================= */
  const fetchSiswa = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/datasiswa", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSiswa(res.data);
    } catch {
      toast.error("Gagal mengambil data siswa");
    }
  }, [token]);

  useEffect(() => {
    fetchKelas();
    fetchSiswa();
  }, [fetchKelas, fetchSiswa]);

  /* ================= VIEW QR ================= */
  const viewQR = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/datasiswa/view/${id}`
      );
      setQrImage(res.data.qr);
    } catch {
      toast.error("Gagal memuat QR Code");
    }
  };

  /* ================= DELETE ================= */
  const deleteSiswa = (id) => {
    toast(
      ({ closeToast }) => (
        <div className="text-sm text-center">
          <p className="mb-4 font-medium">Yakin hapus siswa ini?</p>

          <div className="flex justify-center gap-3">
            <button
              onClick={async () => {
                try {
                  await axios.delete(
                    `http://localhost:5000/api/datasiswa/${id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                  );
                  toast.success("Siswa berhasil dihapus");
                  fetchSiswa();
                } catch {
                  toast.error("Gagal menghapus siswa");
                }
                closeToast();
              }}
              className="bg-red-500 text-white px-4 py-1.5 rounded-lg"
            >
              Hapus
            </button>

            <button
              onClick={closeToast}
              className="bg-gray-200 px-4 py-1.5 rounded-lg"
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
      }
    );
  };

  /* ================= FILTER SISWA ================= */
  const filteredSiswa = siswa.filter((s) => {
    const keyword = search.toLowerCase();

    return (
      (!filterKelas || s.id_kelas === Number(filterKelas)) &&
      (
        s.nama_lengkap.toLowerCase().includes(keyword) ||
        s.nisn.toLowerCase().includes(keyword) ||
        String(s.no_absen).includes(keyword)
      )
    );
  });

  return (
    <AdminLayout>
      {/* ===== HEADER ===== */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-blue-600">
            Data Siswa
          </h1>
          <p className="text-gray-500">SMPN 1 Kamal</p>
        </div>

        <button
          onClick={() => {
            setEditData(null);
            setOpenForm(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          <FiPlus /> Tambah Siswa
        </button>
      </div>

      {/* ===== CARD ===== */}
      <div className="bg-white rounded-xl shadow p-5">
        {/* FILTER & SEARCH */}
        <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-4">
          <select
            value={filterKelas}
            onChange={(e) => setFilterKelas(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm md:w-64"
          >
            {kelasList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama_kelas}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Cari no absen / NISN / nama..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 text-sm md:w-72"
          />
        </div>

        {/* ===== TABLE ===== */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">No Absen</th>
                <th className="px-4 py-3 text-left">NISN</th>
                <th className="px-4 py-3 text-left">Nama Lengkap</th>
                <th className="px-4 py-3 text-left">Kelas</th>
                <th className="px-4 py-3 text-center">Kartu</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredSiswa.map((s) => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{s.no_absen}</td>
                  <td className="px-4 py-3">{s.nisn}</td>
                  <td className="px-4 py-3">{s.nama_lengkap}</td>
                  <td className="px-4 py-3">{s.nama_kelas}</td>

                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-3">
                      <FiEye
                        className="text-blue-500 cursor-pointer"
                        onClick={() => viewQR(s.id)}
                      />
                      <FiDownload
                        className="text-green-600 cursor-pointer"
                        onClick={() =>
                          window.open(
                            `http://localhost:5000/api/datasiswa/download/${s.id}`,
                            "_blank"
                          )
                        }
                      />
                    </div>
                  </td>

                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-3">
                      <FiEdit
                        className="text-blue-500 cursor-pointer"
                        onClick={() => {
                          setEditData(s);
                          setOpenForm(true);
                        }}
                      />
                      <FiTrash2
                        className="text-red-500 cursor-pointer"
                        onClick={() => deleteSiswa(s.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSiswa.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    Data tidak ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <FormDataSiswa
        isOpen={openForm}
        editData={editData}
        onClose={() => {
          setOpenForm(false);
          fetchSiswa();
        }}
      />

      {qrImage && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-xl">
            <img src={qrImage} alt="QR" className="w-56 mx-auto" />
            <button
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg"
              onClick={() => setQrImage(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
