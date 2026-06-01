const router = require('express').Router();
const db = require('../config/db');

// READ
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
    SELECT s.*, e.firstName, e.lastName
    FROM Salary s JOIN Employee e ON s.employeeNumber = e.employeeNumber
    ORDER BY s.createdAt DESC`);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// CREATE
router.post('/', async (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;
  const netSalary = Number(grossSalary) - Number(totalDeduction);
  try {
    await db.query(
      'INSERT INTO Salary (employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment) VALUES (?,?,?,?,?)',
      [employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment]
    );
    res.json({ message: 'Salary added', netSalary });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { grossSalary, totalDeduction, monthOfPayment } = req.body;
  const netSalary = Number(grossSalary) - Number(totalDeduction);
  try {
    await db.query(
      'UPDATE Salary SET grossSalary=?, totalDeduction=?, netSalary=?, monthOfPayment=? WHERE salaryId=?',
      [grossSalary, totalDeduction, netSalary, monthOfPayment, req.params.id]
    );
    res.json({ message: 'Salary updated' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM Salary WHERE salaryId=?', [req.params.id]);
    res.json({ message: 'Salary deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
