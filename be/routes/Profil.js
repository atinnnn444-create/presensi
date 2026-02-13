import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  getProfilGuru,
  updateProfilGuru,
} from "../controllers/Profil.js";

const router = express.Router();

router.get("/profil-guru", verifyToken, getProfilGuru);
router.put("/profil-guru", verifyToken, updateProfilGuru);

export default router;
