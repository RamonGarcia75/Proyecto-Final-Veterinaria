const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'veterinaria_db'
});

db.connect((err) => {
    if (err) console.error('❌ Error DB:', err.message);
    else console.log('✅ MySQL Conectado');
});
module.exports = db;