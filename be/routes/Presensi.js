import express from "express";
import {
  startPresensi,
  scanPresensi,
  manualPresensi
} from "../controllers/Presensi.js";

import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/presensi/start/:id_jadwal", verifyToken, startPresensi);
router.post("/presensi/scan", scanPresensi);
router.put("/presensi/manual", verifyToken, manualPresensi);

export default router;
