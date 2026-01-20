// routes/jwtauthRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/jwtauthController');
const authenticate = require('../middleware/jwtAuthmiddleware');

// Register new user
router.post('/register', registerUser);

// Login & get JWT token
router.post('/login', loginUser);

// Protected route example
router.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Hello, authenticated user!' });
});

module.exports = router;
