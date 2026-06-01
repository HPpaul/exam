const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Customer');
  res.json(rows);
});

router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, telephone, address } = req.body;
    const [r] = await db.query(
      'INSERT INTO Customer (firstName, lastName, telephone, address) VALUES (?, ?, ?, ?)',
      [firstName, lastName, telephone, address]
    );
    res.json({ customerNumber: r.insertId, ...req.body });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
