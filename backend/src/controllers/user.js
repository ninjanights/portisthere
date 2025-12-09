import db from "../database.js";

export const registerUserC = (req, res) => {
  const { username, email, password } = req.body;

  const q = `INSERT INTO users (username, email, hashed_password)
    VALUES (?,?,?)`;

  db.query(q, [username, email, password], (e, result) => {
    if (e) return res.status(400).json({ error: e.message });
    res.json({ id: result.insertId, username, email });
  });
};
