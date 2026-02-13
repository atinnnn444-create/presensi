import db from "../config/db.js";

/* =========================
   GET DATA GURU
========================= */
export const getDataGuru = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        g.id_guru,
        g.nip,
        g.nama_lengkap,
        GROUP_CONCAT(DISTINCT m.nama_mapel SEPARATOR ', ') AS nama_mapel,
        GROUP_CONCAT(DISTINCT m.id_mapel) AS mapel
      FROM guru g
      LEFT JOIN guru_mapel gm ON g.id_guru = gm.id_guru
      LEFT JOIN mapel m ON gm.id_mapel = m.id_mapel
      GROUP BY g.id_guru
    `);

    const result = rows.map(r => ({
      ...r,
      mapel: r.mapel ? r.mapel.split(",").map(Number) : []
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   ADD GURU
========================= */
export const addGuru = async (req, res) => {
  const { nip, nama_lengkap, mapel } = req.body;

  try {
    const [guru] = await db.query(
      "INSERT INTO guru (nip, nama_lengkap) VALUES (?, ?)",
      [nip, nama_lengkap]
    );

    if (mapel?.length) {
      const values = mapel.map(id => [guru.insertId, id]);
      await db.query(
        "INSERT INTO guru_mapel (id_guru, id_mapel) VALUES ?",
        [values]
      );
    }

    res.json({ message: "Guru berhasil ditambahkan" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   UPDATE GURU
========================= */
export const updateGuru = async (req, res) => {
  const { id } = req.params;
  const { nip, nama_lengkap, mapel } = req.body;

  try {
    await db.query(
      "UPDATE guru SET nip = ?, nama_lengkap = ? WHERE id_guru = ?",
      [nip, nama_lengkap, id]
    );

    await db.query("DELETE FROM guru_mapel WHERE id_guru = ?", [id]);

    if (mapel?.length) {
      const values = mapel.map(m => [id, m]);
      await db.query(
        "INSERT INTO guru_mapel (id_guru, id_mapel) VALUES ?",
        [values]
      );
    }

    res.json({ message: "Guru berhasil diupdate" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   DELETE GURU
========================= */
export const deleteGuru = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("DELETE FROM guru_mapel WHERE id_guru = ?", [id]);
    await db.query("DELETE FROM guru WHERE id_guru = ?", [id]);

    res.json({ message: "Guru berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
