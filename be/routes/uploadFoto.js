import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import uploadFotoProfil from "../middleware/uploadFoto.js";
import { uploadFotoProfil as controller } from "../controllers/uploadFoto.js";

const router = express.Router();

router.post(
  "/upload",
  verifyToken,
  uploadFotoProfil.single("foto_profil"),
  controller
);

export default router;
