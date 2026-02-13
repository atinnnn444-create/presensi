import db from "../config/db.js";

/* =========================
   GET MAPEL
   ========================= */
export const getMapel = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id_mapel, nama_mapel, kode_mapel FROM mapel ORDER BY nama_mapel ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data mapel" });
  }
};

/* =========================
   CREATE MAPEL
   ========================= */
export const createMapel = async (req, res) => {
  const { nama_mapel, kode_mapel } = req.body;

  if (!nama_mapel) {
    return res.status(400).json({ message: "Nama mapel wajib diisi" });
  }

  try {
    await db.query(
      "INSERT INTO mapel (nama_mapel, kode_mapel) VALUES (?, ?)",
      [nama_mapel, kode_mapel || null]
    );

    res.status(201).json({ message: "Mapel berhasil ditambahkan" });
  } catch (err) {
    // ⚠️ handle UNIQUE error
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        message: "Kode mapel sudah digunakan",
      });
    }

    console.error(err);
    res.status(500).json({ message: "Gagal menambahkan mapel" });
  }
};

/* =========================
   UPDATE MAPEL
   ========================= */
export const updateMapel = async (req, res) => {
  const { id_mapel } = req.params;
  const { nama_mapel, kode_mapel } = req.body;

  if (!nama_mapel) {
    return res.status(400).json({ message: "Nama mapel wajib diisi" });
  }

  try {
    const [result] = await db.query(
      `UPDATE mapel
       SET nama_mapel = ?, kode_mapel = ?
       WHERE id_mapel = ?`,
      [nama_mapel, kode_mapel || null, id_mapel]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Mapel tidak ditemukan" });
    }

    res.json({ message: "Mapel berhasil diperbarui" });
  } catch (err) {
    // ⚠️ handle UNIQUE error
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        message: "Kode mapel sudah digunakan",
      });
    }

    console.error(err);
    res.status(500).json({ message: "Gagal memperbarui mapel" });
  }
};

/* =========================
   DELETE MAPEL
   ========================= */
export const deleteMapel = async (req, res) => {
  const { id_mapel } = req.params;

  try {
    const [result] = await db.query(
      "DELETE FROM mapel WHERE id_mapel = ?",
      [id_mapel]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Mapel tidak ditemukan" });
    }

    res.json({ message: "Mapel berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menghapus mapel" });
  }
};
