import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams, Link } from "react-router-dom";

export default function ResetPassword() {
  const [passwordBaru, setPasswordBaru] = useState("");
  const { token } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `http://localhost:5000/api/reset-password/${token}`,
        { passwordBaru }
      );

      toast.success("Password berhasil direset");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Gagal reset password");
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
            Reset Password
          </h1>

          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Password Baru"
              className="w-full border px-3 py-2 mb-4 rounded"
              value={passwordBaru}
              onChange={(e) => setPasswordBaru(e.target.value)}
              required
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Reset Password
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
