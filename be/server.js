import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ================= ROUTES =================
// ADMIN
import authRoutes from "./routes/authRoutes.js";
import kelasRoutes from "./routes/kelasRoutes.js";
import dataPenggunaRoutes from "./routes/DataPengguna.js";
import DataMapel from "./routes/DataMapel.js";
import JamPelajaran from "./routes/JamPelajaran.js";
import Jadwal from "./routes/Jadwal.js";
import DataSiswa from "./routes/DataSiswa.js";
import DataGuru from "./routes/DataGuru.js";
import passwordRoutes from "./routes/Password.js";

// GURU
import Profil from "./routes/Profil.js";
import PresensiUniversal from "./routes/Presensi.js";

// UPLOAD FOTO PROFIL (kalau sudah kamu pisah)
import uploadFotoProfil from "./routes/uploadFoto.js";

dotenv.config();

const app = express();

/* ================= BASIC CONFIG ================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= PATH ================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ================= STATIC FILE ================= */
// 🔥 WAJIB supaya foto bisa dibuka dari browser
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= ROUTES ================= */
// ADMIN
app.use("/api", authRoutes);
app.use("/api", kelasRoutes);
app.use("/api", dataPenggunaRoutes);
app.use("/api", DataMapel);
app.use("/api", JamPelajaran);
app.use("/api", Jadwal);
app.use("/api", DataSiswa);
app.use("/api", DataGuru);
app.use("/api", passwordRoutes);

// GURU
app.use("/api", Profil);
app.use("/api", PresensiUniversal);

// UPLOAD FOTO PROFIL
app.use("/api", uploadFotoProfil);

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
