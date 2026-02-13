import db from "../config/db.js";
import bcrypt from "bcrypt";

/* =========================
   GANTI PASSWORD (SEMUA ROLE)
   ========================= */
export const changePassword = async (req, res) => {
  const userId = req.userId; // dari token (admin/guru/siswa/pimpinan)
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({
      message: "Sandi lama dan sandi baru wajib diisi",
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      message: "Sandi baru minimal 6 karakter",
    });
  }

  try {
    // 🔹 ambil password user TANPA peduli rolenya
    const [user] = await db.query(
      "SELECT password FROM users WHERE id = ?",
      [userId]
    );

    if (user.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    // 🔹 cek sandi lama
    const isMatch = await bcrypt.compare(
      oldPassword,
      user[0].password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Sandi lama salah",
      });
    }

    // 🔹 hash sandi baru
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 🔹 update password
    await db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedPassword, userId]
    );

    res.status(200).json({
      message: "Password berhasil diubah",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Terjadi kesalahan server",
    });
  }
};
