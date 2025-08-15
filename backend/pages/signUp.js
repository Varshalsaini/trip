const User = require('../models/user');

module.exports = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered.' });
    }
    const newUser = new User({ email, password });
    await newUser.save();
    return res.status(201).json({ message: 'Signup successful.' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.' });
  }
};
