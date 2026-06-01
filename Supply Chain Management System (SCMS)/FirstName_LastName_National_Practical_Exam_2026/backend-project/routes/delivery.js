const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (_, res) => {
  const [rows] = await db.query('SELECT * FROM Delivery');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Delivery WHERE deliveryCode=?', [req.params.id]);
  res.json(rows[0] || {});
});

router.post('/', async (req, res) => {
  const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
  try {
    await db.query(
      'INSERT INTO Delivery VALUES (?,?,?,?,?)',
      [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber]
    );
    res.json({ message: 'Delivery added' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  const { deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
  try {
    await db.query(
      'UPDATE Delivery SET deliveryDate=?, quantityDelivered=?, deliveryStatus=?, shipmentNumber=? WHERE deliveryCode=?',
      [deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, req.params.id]
    );
    res.json({ message: 'Delivery updated' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM Delivery WHERE deliveryCode=?', [req.params.id]);
    res.json({ message: 'Delivery deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
