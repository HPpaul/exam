const router = require('express').Router();
const db = require('../db');

// READ all sales (with customer/product details)
router.get('/', async (req, res) => {
  const [rows] = await db.query(`
    SELECT s.*, c.firstName, c.lastName, p.productName, p.unitPrice
    FROM Sale s
    LEFT JOIN Customer c ON s.customerNumber = c.customerNumber
    LEFT JOIN Product p ON s.productCode = p.productCode
    ORDER BY s.salesDate DESC
  `);
  res.json(rows);
});

// READ one
router.get('/:id', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Sale WHERE invoiceNumber=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

// CREATE
router.post('/', async (req, res) => {
  try {
    const { salesDate, paymentMethod, totalAmountPaid, customerNumber, productCode } = req.body;
    const [r] = await db.query(
      'INSERT INTO Sale (salesDate, paymentMethod, totalAmountPaid, customerNumber, productCode) VALUES (?, ?, ?, ?, ?)',
      [salesDate, paymentMethod, totalAmountPaid, customerNumber, productCode]
    );
    res.json({ invoiceNumber: r.insertId, ...req.body });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const { salesDate, paymentMethod, totalAmountPaid, customerNumber, productCode } = req.body;
    await db.query(
      'UPDATE Sale SET salesDate=?, paymentMethod=?, totalAmountPaid=?, customerNumber=?, productCode=? WHERE invoiceNumber=?',
      [salesDate, paymentMethod, totalAmountPaid, customerNumber, productCode, req.params.id]
    );
    res.json({ message: 'Updated' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM Sale WHERE invoiceNumber=?', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
