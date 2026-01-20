// index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./db/dbconnection');
const authRoutes = require('./routes/jwtauthRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use('/api/auth', authRoutes); // Mount auth routes

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


