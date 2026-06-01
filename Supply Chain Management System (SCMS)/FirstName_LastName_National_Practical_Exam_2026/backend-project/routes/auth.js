const router = require('express').Router();
const db = require('../db/connection');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query(
      'SELECT id, username FROM Users WHERE username=? AND password=?',
      [username, password]
    );
    if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ user: rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    await db.query('INSERT INTO Users (username, password) VALUES (?,?)', [username, password]);
    res.json({ message: 'User created' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
