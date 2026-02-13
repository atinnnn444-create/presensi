import db from "../config/db.js";

/**
 * GET DATA PENGGUNA
 * Akses: admin & pimpinan
 */
export const getDataPengguna = async (req, res) => {
  try {
    // 🔧 FIX DI SINI
    if (!["admin", "pimpinan"].includes(req.role)) {
      return res.status(403).json({ message: "Akses ditolak" });
    }

    const { role } = req.query;

    let sql = `
      SELECT 
        id,
        username,
        email,
        role,
        created_at
      FROM users
      WHERE role != 'admin'
    `;

    const params = [];

    if (role) {
      sql += " AND role = ?";
      params.push(role);
    }

    const [rows] = await db.query(sql, params);

    res.json({ data: rows });
  } catch (error) {
    console.error("getDataPengguna:", error);
    res.status(500).json({ message: "Gagal mengambil data pengguna" });
  }
};

/**
 * UPDATE ROLE PENGGUNA
 * Akses: admin
 */
export const updateRolePengguna = async (req, res) => {
  try {
    // 🔧 FIX
    if (req.role !== "admin") {
      return res.status(403).json({ message: "Hanya admin" });
    }

    const { role } = req.body;
    const { id } = req.params;

    const allowedRoles = ["admin", "guru", "pimpinan"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Role tidak valid" });
    }

    // 🔧 FIX
    if (Number(id) === req.userId) {
      return res
        .status(400)
        .json({ message: "Tidak bisa mengubah role sendiri" });
    }

    await db.query(
      "UPDATE users SET role = ? WHERE id = ?",
      [role, id]
    );

    res.json({ message: "Role pengguna berhasil diubah" });
  } catch (error) {
    console.error("updateRolePengguna:", error);
    res.status(500).json({ message: "Gagal mengubah role pengguna" });
  }
};

/**
 * DELETE PENGGUNA
 * Akses: admin
 */
export const deletePengguna = async (req, res) => {
  try {
    // 🔧 FIX
    if (req.role !== "admin") {
      return res.status(403).json({ message: "Hanya admin" });
    }

    // 🔧 FIX
    if (Number(req.params.id) === req.userId) {
      return res
        .status(400)
        .json({ message: "Tidak bisa menghapus akun sendiri" });
    }

    await db.query(
      "DELETE FROM users WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "Pengguna berhasil dihapus" });
  } catch (error) {
    console.error("deletePengguna:", error);
    res.status(500).json({ message: "Gagal menghapus pengguna" });
  }
};
