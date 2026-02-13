import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminLayout from "../../components/layout/AdminLayout";

export default function Pengaturan() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword) {
      toast.error("Sandi lama dan sandi baru wajib diisi");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/change-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Password berhasil diubah");

      // reset form
      setOldPassword("");
      setNewPassword("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Gagal mengubah password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">

        {/* ===== JUDUL ===== */}
        <h1 className="text-2xl font-semibold text-indigo-600">
          Pengaturan
        </h1>

        {/* ===== CARD FORM ===== */}
        <div className="bg-white rounded-xl shadow-md p-6 max-w-xl">
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* PASSWORD LAMA */}
            <div>
              <input
                type="password"
                placeholder="Sandi Lama"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="
                  w-full border border-slate-300 rounded-lg
                  px-4 py-2 text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500
                "
              />
            </div>

            {/* PASSWORD BARU */}
            <div>
              <input
                type="password"
                placeholder="Sandi Baru"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="
                  w-full border border-slate-300 rounded-lg
                  px-4 py-2 text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500
                "
              />
            </div>

            {/* BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="
                  bg-slate-600 text-white
                  px-5 py-2 rounded-lg text-sm
                  hover:bg-slate-700 transition
                  disabled:opacity-50
                "
              >
                {loading ? "Menyimpan..." : "Selesai"}
              </button>
            </div>

          </form>
        </div>

      </div>
    </AdminLayout>
  );
}
