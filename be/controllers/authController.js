import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendResetPasswordEmail } from "../utils/mailer.js";

/* ================= LOGIN ================= */
export const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username dan password wajib diisi" });
  }

  try {
    const [rows] = await db.query(
      `
      SELECT 
        u.id,
        u.username,
        u.email,
        u.password,
        u.role,
        g.nama_lengkap,
        g.nip
      FROM users u
      LEFT JOIN guru g ON g.id_user = u.id
      WHERE u.username = ?
      `,
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "User tidak ditemukan" });
    }

    const user = rows[0];
    const cocok = await bcrypt.compare(password, user.password);

    if (!cocok) {
      return res.status(401).json({ message: "Password salah" });
    }

    // ✅ INI YANG KEMARIN KURANG
    const token = jwt.sign(
      {
        id_user: user.id,   // ini penting buat profil guru
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login berhasil",
      token,
      user: {
        id_user: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        nama_lengkap: user.nama_lengkap,
        nip: user.nip,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= REGISTER (AKUN SAJA) ================= */
export const registerGuru = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Data belum lengkap" });
  }

  try {
    const [cek] = await db.query(
      "SELECT id FROM users WHERE username = ? OR email = ?",
      [username, email]
    );

    if (cek.length > 0) {
      return res
        .status(400)
        .json({ message: "Username atau email sudah terdaftar" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `
      INSERT INTO users (username, email, password, role)
      VALUES (?, ?, ?, 'guru')
      `,
      [username, email, hashedPassword]
    );

    res.json({ message: "Registrasi berhasil, silakan login" });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= RESET PASSWORD ================= */
export const requestResetPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email wajib diisi" });
  }

  try {
    const [users] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "Email tidak terdaftar" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const expiredAt = new Date(Date.now() + 15 * 60 * 1000);

    await db.query(
      `
      UPDATE users
      SET reset_token = ?, reset_token_expired = ?
      WHERE email = ?
      `,
      [resetToken, expiredAt, email]
    );

    await sendResetPasswordEmail(email, resetToken);

    res.json({ message: "Link reset password dikirim ke email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { passwordBaru } = req.body;

  if (!passwordBaru) {
    return res.status(400).json({ message: "Password baru wajib diisi" });
  }

  try {
    const [users] = await db.query(
      `
      SELECT id FROM users
      WHERE reset_token = ?
      AND reset_token_expired > NOW()
      `,
      [token]
    );

    if (users.length === 0) {
      return res
        .status(400)
        .json({ message: "Token tidak valid atau expired" });
    }

    const hashedPassword = await bcrypt.hash(passwordBaru, 10);

    await db.query(
      `
      UPDATE users
      SET password = ?, reset_token = NULL, reset_token_expired = NULL
      WHERE reset_token = ?
      `,
      [hashedPassword, token]
    );

    res.json({ message: "Password berhasil direset" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
