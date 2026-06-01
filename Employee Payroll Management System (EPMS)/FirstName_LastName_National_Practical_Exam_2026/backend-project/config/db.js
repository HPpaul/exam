const mysql = require('mysql2');
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',          // <-- set your MySQL password
  database: 'EPMS',
  waitForConnections: true,
  connectionLimit: 10
});
module.exports = pool.promise();
