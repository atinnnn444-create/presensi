import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function RequestResetPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
  "http://localhost:5000/api/request-reset-password",
  { email },
  {
    headers: {
      "Content-Type": "application/json",
    },
  }
);

      toast.success("Link reset password berhasil dikirim ke email");
      setEmail("");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Gagal mengirim link reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow px-6 py-4">
        <h1 className="text-xl font-bold text-blue-700">SIPENSA</h1>
      </header>

      <main className="flex flex-1 items-center justify-center px-4">
        <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
          <h1 className="text-xl font-bold mb-4 text-center">
            Lupa Password
          </h1>

          <p className="text-sm text-gray-600 mb-4 text-center">
            Masukkan email yang terdaftar. Link reset akan dikirim ke email kamu.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-3 py-2 mb-4 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Mengirim..." : "Kirim Link Reset"}
            </button>
          </form>

          <p className="text-center text-sm mt-4">
            <Link to="/" className="text-blue-600 hover:underline">
              Kembali ke Login
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
