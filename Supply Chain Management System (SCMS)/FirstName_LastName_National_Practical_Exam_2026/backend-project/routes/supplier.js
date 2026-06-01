const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (_, res) => {
  const [rows] = await db.query('SELECT * FROM Supplier');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { supplierCode, supplierName, telephone, address, email } = req.body;
  try {
    await db.query(
      'INSERT INTO Supplier VALUES (?,?,?,?,?)',
      [supplierCode, supplierName, telephone, address, email]
    );
    res.json({ message: 'Supplier added' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
