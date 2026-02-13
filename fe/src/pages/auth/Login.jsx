import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login gagal");
        return;
      }

      login(data.user, data.token);

      switch (data.user.role) {
        case "admin":
          navigate("/admin");
          break;
        case "guru":
          navigate("/guru");
          break;
        case "pimpinan":
          navigate("/pimpinan");
          break;
        default:
          setError("Role tidak dikenali");
      }
    } catch {
      setError("Server tidak bisa diakses");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-700">SIPENSA</h1>
        <Link
          to="/register-guru"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
        >
          Daftar Guru
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">
          {/* KIRI */}
          <div className="flex flex-col justify-center items-center md:items-start">
            <img src="/logo.png" alt="Logo" className="w-32 mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Selamat Datang
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mt-2">
              Di SIPENSA
            </h3>
            <p className="text-gray-600 mt-4 max-w-sm">
              Silakan login menggunakan akun yang telah terdaftar.
            </p>
          </div>

          {/* FORM LOGIN */}
          <div className="bg-white p-8 rounded-xl shadow w-full max-w-sm">
            <h1 className="text-xl font-bold text-center mb-6">
              Login
            </h1>

            <form onSubmit={handleLogin}>
              <label className="block mb-2 text-sm">Username</label>
              <input
                className="w-full border rounded px-4 py-2 mb-4"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <label className="block mb-2 text-sm">Password</label>
              <input
                type="password"
                className="w-full border rounded px-4 py-2 mb-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="flex justify-end mb-4">
                <Link
                  to="/request-reset-password"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Lupa password?
                </Link>
              </div>

              {error && (
                <p className="text-red-600 text-sm mb-4">{error}</p>
              )}

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full"
              >
                Login
              </button>

              <p className="text-center text-sm mt-4">
                Belum punya akun?{" "}
                <Link
                  to="/register-guru"
                  className="text-blue-600 hover:underline"
                >
                  Daftar Guru
                </Link>
              </p>
            </form>
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-sm text-gray-600">
        Sistem Informasi Presensi SMPN 1 Kamal
      </footer>
    </div>
  );
}
