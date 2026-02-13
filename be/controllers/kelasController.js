import db from "../config/db.js";

/* =============================
   GET ALL KELAS
   ============================= */
export const getAllKelas = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id_kelas,
        nama_kelas,
        wali_kelas,
        jumlah_siswa
      FROM kelas
      ORDER BY nama_kelas ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data kelas" });
  }
};

/* =============================
   GET KELAS BY ID
   ============================= */
export const getKelasById = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM kelas WHERE id_kelas=?",
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Kelas tidak ditemukan" });
    }

    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: "Gagal mengambil data kelas" });
  }
};

/* =============================
   CREATE KELAS
   ============================= */
export const createKelas = async (req, res) => {
  const { nama_kelas, wali_kelas, jumlah_siswa } = req.body;

  if (!nama_kelas) {
    return res.status(400).json({ message: "Nama kelas wajib diisi" });
  }

  try {
    await db.query(
      `INSERT INTO kelas (nama_kelas, wali_kelas, jumlah_siswa)
       VALUES (?, ?, ?)`,
      [nama_kelas, wali_kelas || null, jumlah_siswa || 0]
    );

    res.json({ message: "Kelas berhasil ditambahkan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menambah kelas" });
  }
};

/* =============================
   UPDATE KELAS
   ============================= */
export const updateKelas = async (req, res) => {
  const { id } = req.params;
  const { nama_kelas, wali_kelas, jumlah_siswa } = req.body;

  if (!nama_kelas) {
    return res.status(400).json({ message: "Nama kelas wajib diisi" });
  }

  try {
    await db.query(
      `UPDATE kelas 
       SET nama_kelas=?, wali_kelas=?, jumlah_siswa=?
       WHERE id_kelas=?`,
      [nama_kelas, wali_kelas || null, jumlah_siswa || 0, id]
    );

    res.json({ message: "Kelas berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal update kelas" });
  }
};

/* =============================
   DELETE KELAS
   ============================= */
export const deleteKelas = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM kelas WHERE id_kelas=?",
      [req.params.id]
    );

    res.json({ message: "Kelas berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menghapus kelas" });
  }
};
