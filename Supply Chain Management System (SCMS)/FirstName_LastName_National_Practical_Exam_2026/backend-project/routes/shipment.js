const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (_, res) => {
  const [rows] = await db.query('SELECT * FROM Shipment');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Shipment WHERE shipmentNumber=?', [req.params.id]);
  res.json(rows[0] || {});
});

router.post('/', async (req, res) => {
  const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
  try {
    await db.query(
      'INSERT INTO Shipment VALUES (?,?,?,?,?)',
      [shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode]
    );
    res.json({ message: 'Shipment added' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', async (req, res) => {
  const { shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
  try {
    await db.query(
      'UPDATE Shipment SET shipmentDate=?, shipmentStatus=?, destination=?, supplierCode=? WHERE shipmentNumber=?',
      [shipmentDate, shipmentStatus, destination, supplierCode, req.params.id]
    );
    res.json({ message: 'Shipment updated' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM Shipment WHERE shipmentNumber=?', [req.params.id]);
    res.json({ message: 'Shipment deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
