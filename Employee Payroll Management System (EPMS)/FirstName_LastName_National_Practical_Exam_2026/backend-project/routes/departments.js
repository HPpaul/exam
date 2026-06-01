const router = require('express').Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Department');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', async (req, res) => {
  const { departmentCode, departmentName } = req.body;
  try {
    await db.query('INSERT INTO Department VALUES (?,?)', [departmentCode, departmentName]);
    res.json({ message: 'Department added' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
