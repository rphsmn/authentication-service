const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// NOTE: This controller uses models
exports.login = async (req,res) => {
  const { email, password } = req.body;
  // In production: verify against DB
  if(!email || !password) return res.status(400).json({message:'email+password required'});
  // Mock response
  const token = jwt.sign({ email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ token });
};
exports.logout = async (req,res) => {
  res.json({ message: 'Logged out (client-side token discard).' });
};
