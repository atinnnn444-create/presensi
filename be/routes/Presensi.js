import express from "express";
import { scanPresensi, autoAlfa } from "../controllers/Presensi.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/scan", verifyToken, scanPresensi);
router.post("/auto-alfa", autoAlfa);

export default router;
