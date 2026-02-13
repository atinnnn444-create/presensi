import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function FormJadwal({ isOpen, onClose, editData }) {
  const [form, setForm] = useState({
    id_guru: "",
    id_mapel: "",
    id_kelas: "",
    id_jam: "",
  });

  const [guru, setGuru] = useState([]);
  const [mapel, setMapel] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [jam, setJam] = useState([]);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  /* ================= FETCH DROPDOWN ================= */
  useEffect(() => {
    if (!isOpen) return;

    axios.get("http://localhost:5000/api/data-guru", { headers })
      .then(res => setGuru(res.data));

    axios.get("http://localhost:5000/api/datamapel", { headers })
      .then(res => setMapel(res.data));

    axios.get("http://localhost:5000/api/kelas", { headers })
      .then(res => setKelas(res.data));

    axios.get("http://localhost:5000/api/jam-pelajaran", { headers })
      .then(res => setJam(res.data));
  }, [isOpen]);

  /* ================= EDIT MODE ================= */
  useEffect(() => {
    if (!isOpen) return;

    if (editData) {
      setForm({
        id_guru: editData.id_guru,
        id_mapel: editData.id_mapel,
        id_kelas: editData.id_kelas,
        id_jam: editData.id_jam,
      });
    } else {
      setForm({
        id_guru: "",
        id_mapel: "",
        id_kelas: "",
        id_jam: "",
      });
    }
  }, [isOpen, editData]);

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editData) {
        await axios.put(
          `http://localhost:5000/api/jadwal/${editData.id_jadwal}`,
          form,
          { headers }
        );
        toast.success("Jadwal diupdate");
      } else {
        await axios.post(
          "http://localhost:5000/api/jadwal",
          form,
          { headers }
        );
        toast.success("Jadwal ditambahkan");
      }

      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Gagal menyimpan jadwal");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          {editData ? "Edit Jadwal" : "Tambah Jadwal"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            value={form.id_guru}
            onChange={(e) => setForm({ ...form, id_guru: e.target.value })}
            className="w-full border rounded-lg px-4 py-2"
            required
          >
            <option value="">Pilih Guru</option>
            {guru.map((g) => (
              <option key={g.id_guru} value={g.id_guru}>
                {g.nama_lengkap}
              </option>
            ))}
          </select>

          <select
            value={form.id_mapel}
            onChange={(e) => setForm({ ...form, id_mapel: e.target.value })}
            className="w-full border rounded-lg px-4 py-2"
            required
          >
            <option value="">Pilih Mapel</option>
            {mapel.map((m) => (
              <option key={m.id_mapel} value={m.id_mapel}>
                {m.nama_mapel}
              </option>
            ))}
          </select>

          <select
            value={form.id_kelas}
            onChange={(e) => setForm({ ...form, id_kelas: e.target.value })}
            className="w-full border rounded-lg px-4 py-2"
            required
          >
            <option value="">Pilih Kelas</option>
            {kelas.map((k) => (
              <option key={k.id_kelas} value={k.id_kelas}>
                {k.nama_kelas}
              </option>
            ))}
          </select>

          <select
            value={form.id_jam}
            onChange={(e) => setForm({ ...form, id_jam: e.target.value })}
            className="w-full border rounded-lg px-4 py-2"
            required
          >
            <option value="">Pilih Jam Pelajaran</option>
            {jam.map((j) => (
              <option key={j.id_jam} value={j.id_jam}>
                {j.hari} • Jam {j.jam_ke} ({j.jam_mulai} - {j.jam_selesai})
              </option>
            ))}
          </select>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
