import express from "express";
import {
  getAllKelas,
  getKelasById,
  createKelas,
  updateKelas,
  deleteKelas,
} from "../controllers/kelasController.js";

import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/kelas", verifyToken, getAllKelas);
router.get("/kelas/:id", verifyToken, getKelasById);
router.post("/kelas", verifyToken, createKelas);
router.put("/kelas/:id", verifyToken, updateKelas);
router.delete("/kelas/:id", verifyToken, deleteKelas);

export default router;
