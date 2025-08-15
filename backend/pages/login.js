const User = require('../models/user');

module.exports = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    return res.status(200).json({ message: 'Login successful.' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.' });
  }
};
