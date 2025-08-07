const mysql = require('mysql2');

// Create a connection to the database
const connection = mysql.createConnection({
  host: 'localhost',  // MySQL server host
  user: 'root',       // Your MySQL username
  password: '',       // Your MySQL password
  database: 'kaashidhoo_registery' // Your database name
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the MySQL database');
});

module.exports = connection;