const router = require('express').Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const SECRET = 'epms_secret_key';

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM Users WHERE username=? AND password=?', [username, password]);
    if (rows.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ username }, SECRET, { expiresIn: '8h' });
    res.json({ token, username });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    await db.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, password]);
    res.json({ message: 'Account created' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
