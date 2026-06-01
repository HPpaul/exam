const router = require('express').Router();
const db = require('../db');

// period = daily | weekly | monthly
router.get('/:period', async (req, res) => {
  const p = req.params.period;
  let where = '';
  if (p === 'daily')   where = 'WHERE DATE(s.salesDate) = CURDATE()';
  else if (p === 'weekly')  where = 'WHERE YEARWEEK(s.salesDate, 1) = YEARWEEK(CURDATE(), 1)';
  else if (p === 'monthly') where = 'WHERE YEAR(s.salesDate)=YEAR(CURDATE()) AND MONTH(s.salesDate)=MONTH(CURDATE())';
  else return res.status(400).json({ message: 'Invalid period' });

  const [sales] = await db.query(`
    SELECT s.*, c.firstName, c.lastName, p.productName
    FROM Sale s
    LEFT JOIN Customer c ON s.customerNumber=c.customerNumber
    LEFT JOIN Product p ON s.productCode=p.productCode
    ${where}
    ORDER BY s.salesDate DESC
  `);
  const total = sales.reduce((a, s) => a + Number(s.totalAmountPaid || 0), 0);
  res.json({ period: p, count: sales.length, total, sales });
});

module.exports = router;
