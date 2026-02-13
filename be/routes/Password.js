import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { changePassword } from "../controllers/Password.js";

const router = express.Router();

router.put("/change-password", verifyToken, changePassword);

export default router;
