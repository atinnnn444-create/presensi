import db from "../config/db.js";

/* ================= GET PROFIL ================= */
export const getProfilGuru = async (req, res) => {
  try {
    const userId = req.userId;

    const [rows] = await db.query(
      `
      SELECT 
        u.id,
        u.username,
        u.email,
        u.foto_profil,
        u.role,
        g.nama_lengkap,
        g.nip
      FROM users u
      LEFT JOIN guru g ON g.id_user = u.id
      WHERE u.id = ?
      `,
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json({ data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil profil" });
  }
};

/* ================= UPDATE DATA PROFIL (NO FOTO) ================= */
export const updateProfilGuru = async (req, res) => {
  try {
    const userId = req.userId;
    const { username, nama_lengkap, nip } = req.body;

    // UPDATE USERS (TANPA FOTO)
    await db.query(
      `
      UPDATE users SET
        username = ?
      WHERE id = ?
      `,
      [username, userId]
    );

    // CEK GURU
    const [guru] = await db.query(
      "SELECT id_guru FROM guru WHERE id_user = ?",
      [userId]
    );

    if (guru.length === 0) {
      await db.query(
        "INSERT INTO guru (id_user, nama_lengkap, nip) VALUES (?, ?, ?)",
        [userId, nama_lengkap, nip]
      );
    } else {
      await db.query(
        `
        UPDATE guru SET
          nama_lengkap = ?,
          nip = ?
        WHERE id_user = ?
        `,
        [nama_lengkap, nip, userId]
      );
    }

    res.json({ message: "Data profil berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal update profil" });
  }
};
