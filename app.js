const express = require('express');
const cors = require('cors');
const userRoutes = require('./userRoutes');
const app = express();

// Middleware
app.use(cors());  // Enable CORS for cross-origin requests
app.use(express.json());  // Parse JSON requests

// Use the user routes for queries
app.use('/api/users', userRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});