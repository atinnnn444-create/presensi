import express from "express";
import {
  getMapel,
  createMapel,
  updateMapel,
  deleteMapel,
} from "../controllers/DataMapel.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/datamapel", verifyToken, getMapel);
router.post("/datamapel", verifyToken, createMapel);
router.put("/datamapel/:id_mapel", verifyToken, updateMapel);
router.delete("/datamapel/:id_mapel", verifyToken, deleteMapel);

export default router;
