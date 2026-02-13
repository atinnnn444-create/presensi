import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function FormDataGuru({ isOpen, editData, onClose }) {
  const [nip, setNip] = useState("");
  const [nama, setNama] = useState("");
  const [mapelList, setMapelList] = useState([]);
  const [selectedMapel, setSelectedMapel] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/datamapel", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setMapelList(res.data));
  }, [token]);

  useEffect(() => {
    if (editData) {
      setNip(editData.nip || "");
      setNama(editData.nama_lengkap || "");
      setSelectedMapel(editData.mapel || []);
    } else {
      setNip("");
      setNama("");
      setSelectedMapel([]);
    }
  }, [editData]);

  const handleSubmit = async () => {
    try {
      const payload = {
        nip,
        nama_lengkap: nama,
        mapel: selectedMapel,
      };

      if (editData) {
        await axios.put(
          `http://localhost:5000/api/data-guru/${editData.id_guru}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Guru berhasil diupdate");
      } else {
        await axios.post(
          "http://localhost:5000/api/data-guru",
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Guru berhasil ditambahkan");
      }

      onClose();
    } catch {
      toast.error("Gagal menyimpan guru");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-[400px] space-y-4">
        <h2 className="font-semibold text-lg">
          {editData ? "Edit Guru" : "Tambah Guru"}
        </h2>

        <input
          value={nip}
          onChange={(e) => setNip(e.target.value)}
          placeholder="NIP"
          className="border p-2 w-full rounded"
        />

        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama Guru"
          className="border p-2 w-full rounded"
        />

        <div className="space-y-2">
          {mapelList.map((m) => (
            <label key={m.id_mapel} className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={selectedMapel.includes(m.id_mapel)}
                onChange={() =>
                  setSelectedMapel(prev =>
                    prev.includes(m.id_mapel)
                      ? prev.filter(id => id !== m.id_mapel)
                      : [...prev, m.id_mapel]
                  )
                }
              />
              {m.nama_mapel}
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Batal</button>
          <button
            onClick={handleSubmit}
            className="bg-indigo-500 text-white px-4 py-2 rounded"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}
