import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";

export default function FormDataSiswa({ isOpen, onClose, editData }) {
  const [form, setForm] = useState({
    no_absen: "",
    nisn: "",
    nama_lengkap: "",
    id_kelas: "",
  });

  const [kelas, setKelas] = useState([]);
  const token = localStorage.getItem("token");

  /* =========================
     SET FORM SAAT EDIT
     ========================= */
  useEffect(() => {
    if (editData) {
      setForm({
        no_absen: editData.no_absen,
        nisn: editData.nisn,
        nama_lengkap: editData.nama_lengkap,
        id_kelas: editData.id_kelas,
      });
    } else {
      setForm({
        no_absen: "",
        nisn: "",
        nama_lengkap: "",
        id_kelas: "",
      });
    }
  }, [editData]);

  /* =========================
     FETCH DATA KELAS
     ========================= */
  const fetchKelas = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/kelas", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = Array.isArray(res.data) ? res.data : res.data.data;
      setKelas(data || []);
    } catch {
      toast.error("Gagal mengambil data kelas");
      setKelas([]);
    }
  }, [token]);

  useEffect(() => {
    if (isOpen) fetchKelas();
  }, [isOpen, fetchKelas]);

  if (!isOpen) return null;

  /* =========================
     SUBMIT
     ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editData) {
        await axios.put(
          `http://localhost:5000/api/datasiswa/${editData.id}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Siswa berhasil diupdate");
      } else {
        await axios.post(
          "http://localhost:5000/api/datasiswa",
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Siswa berhasil ditambahkan");
      }

      onClose();
    } catch {
      toast.error("Gagal menyimpan data siswa");
    }
  };

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">
          {editData ? "Edit Siswa" : "Tambah Siswa"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* NO ABSEN */}
          <input
            type="number"
            min="1"
            className="w-full border p-2 rounded"
            placeholder="Nomor Absen"
            value={form.no_absen}
            onChange={(e) =>
              setForm({ ...form, no_absen: e.target.value })
            }
            required
          />

          {/* NISN */}
          <input
            className="w-full border p-2 rounded"
            placeholder="NISN"
            value={form.nisn}
            onChange={(e) =>
              setForm({ ...form, nisn: e.target.value })
            }
            required
          />

          {/* NAMA */}
          <input
            className="w-full border p-2 rounded"
            placeholder="Nama Lengkap"
            value={form.nama_lengkap}
            onChange={(e) =>
              setForm({ ...form, nama_lengkap: e.target.value })
            }
            required
          />

          {/* KELAS */}
          <select
            className="w-full border p-2 rounded"
            value={form.id_kelas}
            onChange={(e) =>
              setForm({ ...form, id_kelas: e.target.value })
            }
            required
          >
            <option value="">Pilih Kelas</option>
            {kelas.map((k) => (
              <option key={k.id_kelas} value={k.id_kelas}>
                {k.nama_kelas}
              </option>
            ))}
          </select>

          {/* ACTION */}
          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-indigo-500 text-white px-4 py-2 rounded"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
