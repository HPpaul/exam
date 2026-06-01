const db = require('../db');
(async () => {
  try {
    const [rows] = await db.query('SELECT * FROM Users LIMIT 100');
    console.log('users:', rows.length);
    rows.forEach(r => console.log(Object.keys(r).join(','), JSON.stringify(r)));
    process.exit(0);
  } catch (e) { console.error(e); process.exit(1); }
})();
