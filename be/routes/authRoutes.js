import express from "express";
import {
  login,
  registerGuru,
  requestResetPassword,
  resetPassword,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/register-guru", registerGuru);

// lupa password
router.post("/request-reset-password", requestResetPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
