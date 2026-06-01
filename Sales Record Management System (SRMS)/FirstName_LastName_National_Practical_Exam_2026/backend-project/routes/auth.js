const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log('[AUTH] register attempt for:', username);
    const hash = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, hash]);
    res.json({ message: 'User created' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log('[AUTH] login attempt for:', username);
    const [rows] = await db.query('SELECT * FROM Users WHERE username=? ORDER BY user_id DESC LIMIT 1', [username]);
    console.log('[AUTH] found rows:', rows.length);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });
    const user = rows[0];
    console.log('[AUTH] using user_id:', user.user_id, 'username:', user.username);
    const ok = await bcrypt.compare(password, user.password);
    console.log('[AUTH] password match:', ok);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.user_id, username }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    res.json({ token, username: user.username });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
