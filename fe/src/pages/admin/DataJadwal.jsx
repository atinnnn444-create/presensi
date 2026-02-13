import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiDownload,
} from "react-icons/fi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import AdminLayout from "../../components/layout/AdminLayout";
import FormJadwal from "./FormJadwal";

export default function DataJadwal() {
  const [jadwal, setJadwal] = useState([]);
  const [kelasList, setKelasList] = useState([]);
  const [filterKelas, setFilterKelas] = useState("");
  const [search, setSearch] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const token = localStorage.getItem("token");

  const listHari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const listJam = [1, 2, 3, 4, 5, 6, 7, 8];

  /* ================= FETCH KELAS ================= */
  const fetchKelas = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/kelas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setKelasList(res.data);
      if (res.data.length > 0) {
        setFilterKelas(res.data[0].id_kelas);
      }
    } catch {
      toast.error("Gagal mengambil kelas");
    }
  }, [token]);

  /* ================= FETCH JADWAL ================= */
  const fetchJadwal = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jadwal", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJadwal(res.data);
    } catch {
      toast.error("Gagal mengambil jadwal");
    }
  }, [token]);

  useEffect(() => {
    fetchKelas();
    fetchJadwal();
  }, [fetchKelas, fetchJadwal]);

  /* ================= FILTER ================= */
  const jadwalFiltered = jadwal.filter((j) => {
    const byKelas = j.id_kelas === Number(filterKelas);
    const bySearch =
      j.nama_mapel.toLowerCase().includes(search.toLowerCase()) ||
      j.nama_lengkap.toLowerCase().includes(search.toLowerCase());
    return byKelas && bySearch;
  });

  /* ================= DELETE ================= */
  const deleteJadwal = async (id) => {
    if (!window.confirm("Yakin hapus jadwal ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/jadwal/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Jadwal dihapus");
      fetchJadwal();
    } catch {
      toast.error("Gagal menghapus jadwal");
    }
  };

  /* ================= DOWNLOAD PDF ================= */
  const downloadPDF = () => {
    const kelasAktif = kelasList.find(
      (k) => k.id_kelas === Number(filterKelas)
    );

    const doc = new jsPDF("landscape");
    doc.setFontSize(14);
    doc.text(
      `Jadwal Pelajaran - ${kelasAktif?.nama_kelas || ""}`,
      14,
      15
    );

    const head = [["Hari", ...listJam.map((j) => `Jam ${j}`)]];
    const body = listHari.map((hari) => {
      const row = [hari];
      listJam.forEach((jam) => {
        const cell = jadwalFiltered.find(
          (j) => j.hari === hari && j.jam_ke === jam
        );
        row.push(cell ? `${cell.nama_mapel}\n${cell.nama_lengkap}` : "-");
      });
      return row;
    });

    autoTable(doc, {
      head,
      body,
      startY: 22,
      styles: { fontSize: 9 },
    });

    doc.save(`jadwal-${kelasAktif?.nama_kelas}.pdf`);
  };

  return (
    <AdminLayout>
      {/* ================= HEADER ================= */}
      <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Jadwal Pelajaran
          </h1>
          <p className="text-sm text-gray-400">
            Tampilan jadwal per kelas
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 border px-4 py-2 rounded-xl
                       text-sm hover:bg-gray-50 transition"
          >
            <FiDownload /> PDF
          </button>

          <button
            onClick={() => {
              setEditData(null);
              setOpenForm(true);
            }}
            className="flex items-center gap-2 bg-gray-900 text-white
                       px-4 py-2 rounded-xl hover:bg-gray-800 transition"
          >
            <FiPlus /> Tambah Jadwal
          </button>
        </div>
      </div>

      {/* ================= CARD ================= */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        {/* FILTER */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-4 py-4 border-b bg-gray-50">
          <select
            value={filterKelas}
            onChange={(e) => setFilterKelas(e.target.value)}
            className="border px-4 py-2 rounded-xl text-sm"
          >
            {kelasList.map((k) => (
              <option key={k.id_kelas} value={k.id_kelas}>
                {k.nama_kelas}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Cari guru / mapel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded-xl text-sm w-full sm:w-64"
          />
        </div>

        {/* ================= DESKTOP TABLE ================= */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-100 text-gray-500">
                <th className="px-4 py-3 text-left">Hari</th>
                {listJam.map((j) => (
                  <th key={j} className="px-4 py-3 text-center">
                    Jam {j}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {listHari.map((hari) => (
                <tr key={hari} className="border-b">
                  <td className="px-4 py-4 font-semibold bg-gray-50">
                    {hari}
                  </td>

                  {listJam.map((jam) => {
                    const cell = jadwalFiltered.find(
                      (j) => j.hari === hari && j.jam_ke === jam
                    );

                    return (
                      <td
                        key={jam}
                        className="px-3 py-4 text-center group
                                   hover:bg-blue-50 cursor-pointer"
                        onClick={() => {
                          if (cell) {
                            setEditData(cell);
                            setOpenForm(true);
                          }
                        }}
                      >
                        {cell ? (
                          <>
                            <div className="font-semibold">
                              {cell.nama_mapel}
                            </div>
                            <div className="text-xs text-purple-600">
                              {cell.nama_lengkap}
                            </div>

                            <div className="flex justify-center gap-3 mt-2
                                            opacity-0 group-hover:opacity-100">
                              <FiEdit
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditData(cell);
                                  setOpenForm(true);
                                }}
                              />
                              <FiTrash2
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteJadwal(cell.id_jadwal);
                                }}
                              />
                            </div>
                          </>
                        ) : (
                          <span className="text-gray-300">•</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= MOBILE CARD ================= */}
        <div className="md:hidden p-4 space-y-4">
          {jadwalFiltered.map((j) => (
            <div
              key={j.id_jadwal}
              className="border rounded-xl p-4 space-y-1"
            >
              <div className="font-semibold">
                {j.hari} • Jam {j.jam_ke}
              </div>
              <div>{j.nama_mapel}</div>
              <div className="text-sm text-gray-500">
                {j.nama_lengkap}
              </div>

              <div className="flex gap-4 pt-2">
                <FiEdit
                  className="text-blue-600"
                  onClick={() => {
                    setEditData(j);
                    setOpenForm(true);
                  }}
                />
                <FiTrash2
                  className="text-red-500"
                  onClick={() => deleteJadwal(j.id_jadwal)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      <FormJadwal
        isOpen={openForm}
        editData={editData}
        onClose={() => {
          setOpenForm(false);
          setEditData(null);
          fetchJadwal();
        }}
      />
    </AdminLayout>
  );
}
