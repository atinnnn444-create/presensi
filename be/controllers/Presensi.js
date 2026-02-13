import db from "../config/db.js";

/* =============================
   SCAN PRESENSI (HADIR)
============================= */
export const scanPresensi = async (req, res) => {
  try {
    const { id_siswa, id_jadwal } = req.body;
    const today = new Date().toISOString().split("T")[0];
    const now = new Date().toTimeString().slice(0, 8);

    if (!id_siswa || !id_jadwal) {
      return res.status(400).json({ message: "QR tidak valid" });
    }

    // cek sudah presensi
    const [cek] = await db.query(
      `SELECT id FROM presensi
       WHERE id_siswa=? AND id_jadwal=? AND tanggal=?`,
      [id_siswa, id_jadwal, today]
    );
    if (cek.length) {
      return res.status(409).json({ message: "Sudah presensi" });
    }

    // ambil jam
    const [jadwal] = await db.query(
      `SELECT jp.jam_mulai, jp.jam_selesai
       FROM jadwal j
       JOIN jam_pelajaran jp ON j.id_jam = jp.id_jam
       WHERE j.id_jadwal=?`,
      [id_jadwal]
    );

    if (!jadwal.length)
      return res.status(404).json({ message: "Jadwal tidak ditemukan" });

    let status = "HADIR";
    if (now > jadwal[0].jam_mulai) status = "TERLAMBAT";

    await db.query(
      `INSERT INTO presensi
       (id_siswa,id_jadwal,tanggal,jam_scan,status)
       VALUES (?,?,?,?,?)`,
      [id_siswa, id_jadwal, today, now, status]
    );

    res.json({ message: "Presensi berhasil", status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =============================
   AUTO ALFA + WA
============================= */
export const autoAlfa = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const now = new Date().toTimeString().slice(0, 8);

    const [jadwalAktif] = await db.query(`
      SELECT j.id_jadwal, jp.jam_selesai
      FROM jadwal j
      JOIN jam_pelajaran jp ON j.id_jam = jp.id_jam
      WHERE jp.jam_selesai < ?
    `, [now]);

    for (const j of jadwalAktif) {
      const [siswa] = await db.query(`
        SELECT s.id, s.nama_lengkap, s.no_hp_ortu
        FROM siswa s
        JOIN jadwal j2 ON s.id_kelas = j2.id_kelas
        WHERE j2.id_jadwal=?
        AND s.id NOT IN (
          SELECT id_siswa FROM presensi
          WHERE id_jadwal=? AND tanggal=?
        )
      `, [j.id_jadwal, j.id_jadwal, today]);

      for (const s of siswa) {
        await db.query(
          `INSERT INTO presensi
           (id_siswa,id_jadwal,tanggal,status)
           VALUES (?,?,?,?)`,
          [s.id, j.id_jadwal, today, "ALFA"]
        );

        // 🔥 KIRIM WA
        sendWhatsapp(
          s.no_hp_ortu,
          `INFO PRESENSI\nAnak anda ${s.nama_lengkap} TIDAK HADIR hari ini.`
        );
      }
    }

    res.json({ message: "Auto alfa dijalankan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal auto alfa" });
  }
};
