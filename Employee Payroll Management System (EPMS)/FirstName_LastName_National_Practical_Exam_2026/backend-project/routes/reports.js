const router = require('express').Router();
const db = require('../config/db');

// period = daily | weekly | monthly
router.get('/:period', async (req, res) => {
  const { period } = req.params;
  let interval = '1 DAY';
  if (period === 'weekly') interval = '7 DAY';
  else if (period === 'monthly') interval = '30 DAY';

  try {
    const [employees] = await db.query(
      `SELECT * FROM Employee WHERE hiredDate >= DATE_SUB(CURDATE(), INTERVAL ${interval})`);
    const [departments] = await db.query('SELECT * FROM Department');
    const [salaries] = await db.query(
      `SELECT s.*, e.firstName, e.lastName FROM Salary s
       JOIN Employee e ON s.employeeNumber=e.employeeNumber
       WHERE s.createdAt >= DATE_SUB(NOW(), INTERVAL ${interval})`);
    res.json({ period, employees, departments, salaries });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
