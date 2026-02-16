import db from "../config/db.js";

/* ================= GET ALL ================= */
export const getJadwal = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        j.id_jadwal,
        j.id_guru,
        j.id_mapel,
        j.id_kelas,
        j.id_jam,

        g.nama_lengkap,
        m.nama_mapel,
        k.nama_kelas,

        jp.hari,
        jp.jam_ke,
        jp.jam_mulai,
        jp.jam_selesai
      FROM jadwal j
      JOIN guru g ON j.id_guru = g.id_guru
      JOIN mapel m ON j.id_mapel = m.id_mapel
      JOIN kelas k ON j.id_kelas = k.id_kelas
      JOIN jam_pelajaran jp ON j.id_jam = jp.id_jam
      ORDER BY jp.hari, jp.jam_ke
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil jadwal" });
  }
};

/* ================= CREATE ================= */
export const createJadwal = async (req, res) => {
  const { id_guru, id_mapel, id_kelas, id_jam } = req.body;

  if (!id_guru || !id_mapel || !id_kelas || !id_jam) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  try {
    // 🔴 CEK BENTROK (kelas + jam)
    const [cek] = await db.query(
      "SELECT id_jadwal FROM jadwal WHERE id_kelas=? AND id_jam=?",
      [id_kelas, id_jam]
    );

    if (cek.length > 0) {
      return res.status(400).json({
        message: "Jadwal bentrok: kelas sudah terisi di jam tersebut",
      });
    }

    await db.query(
      `INSERT INTO jadwal (id_guru, id_mapel, id_kelas, id_jam)
       VALUES (?, ?, ?, ?)`,
      [id_guru, id_mapel, id_kelas, id_jam]
    );

    res.json({ message: "Jadwal berhasil ditambahkan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menyimpan jadwal" });
  }
};

/* ================= UPDATE ================= */
export const updateJadwal = async (req, res) => {
  const { id } = req.params;
  const { id_guru, id_mapel, id_kelas, id_jam } = req.body;

  try {
    // 🔴 CEK BENTROK (kecuali data sendiri)
    const [cek] = await db.query(
      `SELECT id_jadwal FROM jadwal 
       WHERE id_kelas=? AND id_jam=? AND id_jadwal!=?`,
      [id_kelas, id_jam, id]
    );

    if (cek.length > 0) {
      return res.status(400).json({
        message: "Jadwal bentrok: kelas sudah terisi di jam tersebut",
      });
    }

    await db.query(
      `UPDATE jadwal SET
        id_guru=?,
        id_mapel=?,
        id_kelas=?,
        id_jam=?
       WHERE id_jadwal=?`,
      [id_guru, id_mapel, id_kelas, id_jam, id]
    );

    res.json({ message: "Jadwal berhasil diupdate" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal update jadwal" });
  }
};

/* ================= DELETE ================= */
export const deleteJadwal = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM jadwal WHERE id_jadwal=?",
      [req.params.id]
    );
    res.json({ message: "Jadwal berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal hapus jadwal" });
  }
};

/* ================= JADWAL GURU ================= */
export const getJadwalGuru = async (req, res) => {
  try {
    const userId = req.userId;

    const [rows] = await db.query(`
      SELECT
        jp.hari,
        jp.jam_ke,
        jp.jam_mulai,
        jp.jam_selesai,
        m.nama_mapel,
        k.nama_kelas,
        g.nama_lengkap
      FROM users u
      JOIN guru g ON u.id = g.id_user
      JOIN jadwal j ON g.id_guru = j.id_guru
      JOIN jam_pelajaran jp ON j.id_jam = jp.id_jam
      JOIN mapel m ON j.id_mapel = m.id_mapel
      JOIN kelas k ON j.id_kelas = k.id_kelas
      WHERE u.id = ?
      ORDER BY jp.hari, jp.jam_ke
    `, [userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal ambil jadwal guru" });
  }
};

export const getSiswaByJadwal = async (req, res) => {
  const { id } = req.params;

  try {
    const [[jadwal]] = await db.query(
      "SELECT id_kelas FROM jadwal WHERE id_jadwal = ?",
      [id]
    );

    if (!jadwal) {
      return res.status(404).json({ message: "Jadwal tidak ditemukan" });
    }

    const [siswa] = await db.query(
      "SELECT id, nama_lengkap, no_absen FROM siswa WHERE id_kelas = ? ORDER BY no_absen",
      [jadwal.id_kelas]
    );

    res.json(siswa);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};