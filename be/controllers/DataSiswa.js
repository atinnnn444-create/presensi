import db from "../config/db.js";
import QRCode from "qrcode";

/* =============================
   GET SISWA
   ============================= */
export const getSiswa = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        s.id,
        s.no_absen,
        s.nisn,
        s.nama_lengkap,
        s.id_kelas,
        k.nama_kelas
      FROM siswa s
      LEFT JOIN kelas k ON s.id_kelas = k.id_kelas
      ORDER BY s.no_absen ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data siswa" });
  }
};

/* =============================
   CREATE SISWA
   ============================= */
export const createSiswa = async (req, res) => {
  const { no_absen, nisn, nama_lengkap, id_kelas } = req.body;

  if (!no_absen || !nisn || !nama_lengkap || !id_kelas) {
    return res.status(400).json({ message: "Data belum lengkap" });
  }

  try {
    await db.query(
      `INSERT INTO siswa (no_absen, nisn, nama_lengkap, id_kelas)
       VALUES (?, ?, ?, ?)`,
      [no_absen, nisn, nama_lengkap, id_kelas]
    );

    res.json({ message: "Siswa berhasil ditambahkan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menambah siswa" });
  }
};

/* =============================
   UPDATE SISWA
   ============================= */
export const updateSiswa = async (req, res) => {
  const { id } = req.params;
  const { no_absen, nisn, nama_lengkap, id_kelas } = req.body;

  try {
    await db.query(
      `UPDATE siswa 
       SET no_absen=?, nisn=?, nama_lengkap=?, id_kelas=?
       WHERE id=?`,
      [no_absen, nisn, nama_lengkap, id_kelas, id]
    );

    res.json({ message: "Siswa berhasil diupdate" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal update siswa" });
  }
};

/* =============================
   DELETE SISWA
   ============================= */
export const deleteSiswa = async (req, res) => {
  try {
    await db.query("DELETE FROM siswa WHERE id=?", [
      req.params.id,
    ]);

    res.json({ message: "Siswa berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: "Gagal menghapus siswa" });
  }
};

/* =============================
   VIEW QR
   ============================= */
export const viewQr = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        s.no_absen,
        s.nisn,
        s.nama_lengkap,
        k.nama_kelas
      FROM siswa s
      LEFT JOIN kelas k ON s.id_kelas = k.id_kelas
      WHERE s.id=?
      `,
      [req.params.id]
    );

    if (!rows.length)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });

    const qrData = JSON.stringify({
      no_absen: rows[0].no_absen,
      nisn: rows[0].nisn,
      nama: rows[0].nama_lengkap,
      kelas: rows[0].nama_kelas,
    });

    const qr = await QRCode.toDataURL(qrData);
    res.json({ qr });
  } catch {
    res.status(500).json({ message: "Gagal generate QR" });
  }
};

/* =============================
   DOWNLOAD QR
   ============================= */
export const downloadQr = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        s.no_absen,
        s.nisn,
        s.nama_lengkap,
        k.nama_kelas
      FROM siswa s
      LEFT JOIN kelas k ON s.id_kelas = k.id_kelas
      WHERE s.id=?
      `,
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }

    const buffer = await QRCode.toBuffer(
      JSON.stringify({
        no_absen: rows[0].no_absen,
        nisn: rows[0].nisn,
        nama: rows[0].nama_lengkap,
        kelas: rows[0].nama_kelas,
      })
    );

    // 🔥 FORMAT NAMA FILE
    const noAbsen = rows[0].no_absen;
    const kelas = rows[0].nama_kelas.replace(/\s+/g, "");

    res.setHeader("Content-Type", "image/png");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=QR-${noAbsen}-${kelas}.png`
    );

    res.send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal download QR" });
  }
};
