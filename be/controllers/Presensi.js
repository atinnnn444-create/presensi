import db from "../config/db.js";
import { sendWhatsapp } from "../config/whatsapp.js";

export const startPresensi = async (req, res) => {
  const { id_jadwal } = req.params;
  const today = new Date().toISOString().slice(0, 10);

  try {
    const [[jadwal]] = await db.query(
      "SELECT id_kelas FROM jadwal WHERE id_jadwal = ?",
      [id_jadwal]
    );

    if (!jadwal) {
      return res.status(404).json({ message: "Jadwal tidak ditemukan" });
    }

    const [siswa] = await db.query(
      "SELECT id FROM siswa WHERE id_kelas = ?",
      [jadwal.id_kelas]
    );

    const data = siswa.map(s => [
      id_jadwal,
      s.id,
      today,
      "alfa",
      "auto",
      null
    ]);

    await db.query(
      `INSERT IGNORE INTO presensi 
       (id_jadwal, id_siswa, tanggal, status, metode, waktu_absen)
       VALUES ?`,
      [data]
    );

    res.json({ message: "Presensi dimulai", total: siswa.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mulai presensi" });
  }
};

export const scanPresensi = async (req, res) => {
  const { id_jadwal, id_siswa } = req.body;
  const today = new Date().toISOString().slice(0, 10);

  try {
    const [result] = await db.query(
      `UPDATE presensi
       SET status='hadir', metode='scan', waktu_absen=NOW()
       WHERE id_jadwal=? AND id_siswa=? AND tanggal=?`,
      [id_jadwal, id_siswa, today]
    );

    if (!result.affectedRows) {
      return res.status(400).json({ message: "Presensi belum dibuka" });
    }

    res.json({ message: "Presensi berhasil (HADIR)" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Scan gagal" });
  }
};

export const manualPresensi = async (req, res) => {
  const { id_presensi, status } = req.body;

  try {
    await db.query(
      `UPDATE presensi
       SET status=?, metode='manual', waktu_absen=NOW()
       WHERE id_presensi=?`,
      [status, id_presensi]
    );

    res.json({ message: "Presensi manual berhasil" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal update manual" });
  }
};
