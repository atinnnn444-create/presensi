import express from "express";
import {
  getJadwal,
  createJadwal,
  updateJadwal,
  deleteJadwal,
  getJadwalGuru,
  getSiswaByJadwal,
} from "../controllers/Jadwal.js";

import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

/* ================= JADWAL ADMIN ================= */

// tampilkan semua jadwal (tabel & grid)
router.get("/jadwal", verifyToken, getJadwal);

// tambah jadwal
router.post("/jadwal", verifyToken, createJadwal);

// update jadwal
router.put("/jadwal/:id", verifyToken, updateJadwal);

// hapus jadwal
router.delete("/jadwal/:id", verifyToken, deleteJadwal);

/* ================= JADWAL GURU ================= */

// jadwal guru login
router.get("/jadwal/guru/me", verifyToken, getJadwalGuru);

router.get("/jadwal/:id_jadwal/siswa", verifyToken, getSiswaByJadwal);


export default router;
