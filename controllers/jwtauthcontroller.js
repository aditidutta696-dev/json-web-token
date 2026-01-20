
// controllers/jwtauthController.js
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const JwtUser = require('../models/jwtuser');

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await JwtUser.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const user = new JwtUser({ username, email, password });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Error registering user' });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await JwtUser.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Error logging in user' });
  }
};

module.exports = { registerUser, loginUser };

