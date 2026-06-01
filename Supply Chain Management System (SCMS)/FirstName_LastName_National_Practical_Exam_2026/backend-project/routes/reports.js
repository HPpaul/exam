const router = require('express').Router();
const db = require('../db/connection');

// period: daily | weekly | monthly
function dateFilter(period, col) {
  if (period === 'daily')   return `DATE(${col}) = CURDATE()`;
  if (period === 'weekly')  return `YEARWEEK(${col},1) = YEARWEEK(CURDATE(),1)`;
  if (period === 'monthly') return `YEAR(${col})=YEAR(CURDATE()) AND MONTH(${col})=MONTH(CURDATE())`;
  return '1=1';
}

router.get('/:entity/:period', async (req, res) => {
  const { entity, period } = req.params;
  try {
    let sql;
    if (entity === 'supplier') {
      // suppliers don't have a date column -> just return all
      sql = 'SELECT * FROM Supplier';
    } else if (entity === 'shipment') {
      sql = `SELECT * FROM Shipment WHERE ${dateFilter(period, 'shipmentDate')}`;
    } else if (entity === 'delivery') {
      sql = `SELECT * FROM Delivery WHERE ${dateFilter(period, 'deliveryDate')}`;
    } else return res.status(400).json({ error: 'Invalid entity' });

    const [rows] = await db.query(sql);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
