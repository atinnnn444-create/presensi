import express from "express";
import {
  getDataPengguna,
  updateRolePengguna,
  deletePengguna,
} from "../controllers/DataPengguna.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// ambil data pengguna (admin & pimpinan)
router.get("/data-pengguna", verifyToken, getDataPengguna);

// admin ubah role pengguna
router.put("/data-pengguna/:id/role", verifyToken, updateRolePengguna);

// admin hapus pengguna
router.delete("/data-pengguna/:id", verifyToken, deletePengguna);

export default router;
