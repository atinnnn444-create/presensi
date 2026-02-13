import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import GuruLayout from "../../components/layout/GuruLayout";
import { Camera } from "lucide-react";
import { toast } from "react-toastify";
import ChangePasswordModal from "../../components/modal/Password";

const API = "http://localhost:5000/api";
const BASE_URL = "http://localhost:5000";

export default function ProfilGuru() {
  const { token } = useContext(AuthContext);

  /* ================= STATE ================= */
  const [profil, setProfil] = useState({
    username: "",
    email: "",
    nama_lengkap: "",
    nip: "",
    foto_profil: "",
  });

  const [fotoPreview, setFotoPreview] = useState("/default-avatar.png");
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  /* ================= GET PROFIL ================= */
  const fetchProfil = async () => {
    try {
      const res = await axios.get(`${API}/profil-guru`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const d = res.data.data;

      setProfil({
        username: d.username || "",
        email: d.email || "",
        nama_lengkap: d.nama_lengkap || "",
        nip: d.nip || "",
        foto_profil: d.foto_profil || "",
      });

      if (d.foto_profil) {
        setFotoPreview(`${BASE_URL}/uploads/foto-profil/${d.foto_profil}`);
      }
    } catch {
      toast.error("Gagal memuat profil");
    }
  };

  useEffect(() => {
    if (token) fetchProfil();
  }, [token]);

  /* ================= UPDATE DATA PROFIL ================= */
  const handleUpdateProfil = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `${API}/profil-guru`,
        {
          username: profil.username,
          nama_lengkap: profil.nama_lengkap,
          nip: profil.nip,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Profil berhasil diperbarui");
      fetchProfil();
    } catch {
      toast.error("Gagal memperbarui profil");
    }
  };

  /* ================= UPLOAD FOTO PROFIL ================= */
  const handleUploadFoto = async (file) => {
    const fd = new FormData();
    fd.append("foto_profil", file);

    try {
      await axios.post(`${API}/upload`, fd, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Foto profil berhasil diubah");
      fetchProfil();
    } catch {
      toast.error("Gagal upload foto");
    }
  };

  return (
    <GuruLayout>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ================= KOLOM KIRI ================= */}
        <div className="space-y-6">

          {/* FOTO PROFIL */}
          <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
            <h2 className="font-bold text-lg mb-4 self-start">Foto Profil</h2>

            <div className="relative w-32 h-32">
              <img
                src={fotoPreview}
                className="w-32 h-32 rounded-full object-cover border"
                alt="Foto Profil"
              />

              <label className="absolute bottom-1 right-1 bg-blue-600 p-2 rounded-full cursor-pointer">
                <Camera size={16} color="white" />
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setFotoPreview(URL.createObjectURL(file));
                      handleUploadFoto(file);
                    }
                  }}
                />
              </label>
            </div>
          </div>

          {/* KEAMANAN AKUN */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold text-lg mb-4">Keamanan Akun</h2>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="w-full bg-red-600 text-white py-2 rounded"
            >
              Ubah Password
            </button>
          </div>
        </div>

        {/* ================= KOLOM KANAN ================= */}
        <form
          onSubmit={handleUpdateProfil}
          className="lg:col-span-2 bg-white p-6 rounded-xl shadow space-y-4"
        >
          <h2 className="font-bold text-lg">Data Profil</h2>

          <Input
            label="Username"
            value={profil.username}
            onChange={(v) => setProfil({ ...profil, username: v })}
          />

          <Input
            label="Email"
            value={profil.email}
            readOnly
            note="Email tidak dapat diubah"
          />

          <Input
            label="Nama Lengkap"
            value={profil.nama_lengkap}
            onChange={(v) =>
              setProfil({ ...profil, nama_lengkap: v })
            }
          />

          <Input
            label="NIP"
            value={profil.nip}
            onChange={(v) => setProfil({ ...profil, nip: v })}
          />

          <button className="bg-blue-600 text-white px-6 py-2 rounded">
            Simpan Profil
          </button>
        </form>
      </div>

      {/* ================= MODAL PASSWORD ================= */}
      {showPasswordModal && (
        <ChangePasswordModal
          token={token}
          onClose={() => setShowPasswordModal(false)}
        />
      )}
    </GuruLayout>
  );
}

/* ================= INPUT ================= */
function Input({
  label,
  value,
  onChange,
  readOnly = false,
  note,
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        value={value}
        readOnly={readOnly}
        onChange={(e) => !readOnly && onChange(e.target.value)}
        className={`w-full border px-4 py-2 rounded mt-1 ${
          readOnly ? "bg-gray-100 cursor-not-allowed" : ""
        }`}
      />
      {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
    </div>
  );
}
