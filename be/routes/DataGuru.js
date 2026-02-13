import express from "express";
import {
  getDataGuru,
  addGuru,
  updateGuru,
  deleteGuru,
} from "../controllers/DataGuru.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/data-guru", verifyToken, getDataGuru);
router.post("/data-guru", verifyToken, addGuru);
router.put("/data-guru/:id", verifyToken, updateGuru);
router.delete("/data-guru/:id", verifyToken, deleteGuru);

export default router;
