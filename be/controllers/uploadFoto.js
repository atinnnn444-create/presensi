import db from "../config/db.js";

export const uploadFotoProfil = async (req, res) => {
  try {
    const userId = req.userId;

    // CEK FILE
    if (!req.file) {
      return res.status(400).json({ message: "File foto tidak ada" });
    }

    const filename = req.file.filename;

    // UPDATE KE USERS (INI PENTING)
    await db.query(
      "UPDATE users SET foto_profil = ? WHERE id = ?",
      [filename, userId]
    );

    res.json({
      message: "Foto profil berhasil diupload",
      foto_profil: filename,
    });
  } catch (err) {
    console.error("UPLOAD FOTO ERROR:", err);
    res.status(500).json({ message: "Gagal upload foto profil" });
  }
};
