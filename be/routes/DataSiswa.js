import express from "express";
import {
  getSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa,
  viewQr,
  downloadQr,
} from "../controllers/DataSiswa.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/datasiswa", verifyToken, getSiswa);
router.post("/datasiswa", verifyToken, createSiswa);
router.put("/datasiswa/:id", verifyToken, updateSiswa);
router.delete("/datasiswa/:id", verifyToken, deleteSiswa);

router.get("/datasiswa/view/:id", viewQr);
router.get("/datasiswa/download/:id", downloadQr);

export default router;
