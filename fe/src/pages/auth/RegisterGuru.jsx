import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { User, Mail, Lock } from "lucide-react";

export default function RegisterGuru() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/register-guru", {
        username: form.username,
        email: form.email,
        password: form.password,
      });

      toast.success("Registrasi berhasil, silakan login");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registrasi gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
      {/* HEADER */}
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-10 h-10" />
          <h1 className="text-lg font-bold text-blue-700">SIPENSA</h1>
        </div>

        <Link to="/" className="text-sm text-blue-600 hover:underline">
          Login
        </Link>
      </header>

      {/* CONTENT */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
            Registrasi Guru
          </h1>
          <p className="text-center text-gray-500 mb-6 text-sm">
            Buat akun untuk mengakses sistem
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Username
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan username"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                    transition outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="contoh@email.com"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                    transition outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                    transition outline-none"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 py-2.5 rounded-lg font-semibold text-white
                bg-blue-600 hover:bg-blue-700 active:scale-[0.98]
                transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Menyimpan..." : "Daftar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
