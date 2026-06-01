const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Product');
  res.json(rows);
});

router.post('/', async (req, res) => {
  try {
    const { productName, quantitySold, unitPrice } = req.body;
    const [r] = await db.query(
      'INSERT INTO Product (productName, quantitySold, unitPrice) VALUES (?, ?, ?)',
      [productName, quantitySold || 0, unitPrice]
    );
    res.json({ productCode: r.insertId, ...req.body });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
