import db from "../config/db.js";

export const getJamPelajaran = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM jam_pelajaran ORDER BY hari, jam_ke"
  );
  res.json(rows);
};


export const createJamPelajaran = async (req, res) => {
  const { hari, jam_ke, jam_mulai, jam_selesai } = req.body;

  await db.query(
    `INSERT INTO jam_pelajaran 
     (hari, jam_ke, jam_mulai, jam_selesai)
     VALUES (?,?,?,?)`,
    [hari, jam_ke, jam_mulai, jam_selesai]
  );

  res.json({ message: "Jam pelajaran berhasil ditambahkan" });
};

export const updateJamPelajaran = async (req, res) => {
  const { hari, jam_ke, jam_mulai, jam_selesai } = req.body;

  await db.query(
    `UPDATE jam_pelajaran 
     SET hari=?, jam_ke=?, jam_mulai=?, jam_selesai=?
     WHERE id_jam=?`,
    [hari, jam_ke, jam_mulai, jam_selesai, req.params.id]
  );

  res.json({ message: "Jam pelajaran berhasil diupdate" });
};

export const deleteJamPelajaran = async (req, res) => {
  await db.query(
    "DELETE FROM jam_pelajaran WHERE id_jam=?",
    [req.params.id]
  );

  res.json({ message: "Jam pelajaran dihapus" });
};
