const express = require('express');
const router = express.Router();
const db = require('./db');

// Endpoint to query users based on any field
router.get('/query', (req, res) => {
  const searchTerm = req.query.search || '';

  const query = `
    SELECT * FROM users
    WHERE id_card LIKE ? OR full_name LIKE ? OR dob LIKE ? OR age LIKE ? OR house_name LIKE ?
  `;
  
  db.query(query, [
    `%${searchTerm}%`,
    `%${searchTerm}%`,
    `%${searchTerm}%`,
    `%${searchTerm}%`,
    `%${searchTerm}%`
  ], (err, results) => {
    if (err) {
      console.error('Database query error:', err);  // Log the error to the console
      return res.status(500).json({ error: 'Database query failed', details: err.message });
    }
    res.json(results);
  });
});

module.exports = router;
