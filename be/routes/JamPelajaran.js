import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  getJamPelajaran,
  
  createJamPelajaran,
  updateJamPelajaran,
  deleteJamPelajaran,
} from "../controllers/JamPelajaran.js";

const router = express.Router();

// semua harus login
router.get("/jam-pelajaran", verifyToken, getJamPelajaran);
router.post("/jam-pelajaran", verifyToken, createJamPelajaran);
router.put("/jam-pelajaran/:id", verifyToken, updateJamPelajaran);
router.delete("/jam-pelajaran/:id", verifyToken, deleteJamPelajaran);

export default router;
