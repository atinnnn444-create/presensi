import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API = "http://localhost:5000/api";

export default function ChangePasswordModal({ token, onClose }) {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.oldPassword || !form.newPassword) {
      return toast.error("Semua field wajib diisi");
    }

    try {
      await axios.put(
        `${API}/change-password`,
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Password berhasil diubah");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Gagal mengubah password");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">Ubah Password</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Password Lama"
            className="w-full border px-4 py-2 rounded"
            onChange={(e) =>
              setForm({ ...form, oldPassword: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password Baru"
            className="w-full border px-4 py-2 rounded"
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
