const { UserModel } = require('../models/schemas');

const register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password || password.length < 8) {
    return res
      .status(400)
      .json({ message: 'Username and password (min 8 characters) are required.' });
  }

  try {
    const existing = await UserModel.findOne({ username: username.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Username already exists.' });
    }

    const user = new UserModel({ username });
    user.setPassword(password);
    await user.save();

    const token = user.generateJwt();
    return res.status(201).json({ token });
  } catch (err) {
    return res.status(500).json({ message: 'Registration error.' });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    const user = await UserModel.findOne({ username: username.toLowerCase() });
    if (!user || !user.validPassword(password)) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    const token = user.generateJwt();
    return res.status(200).json({ token });
  } catch (err) {
    return res.status(500).json({ message: 'Authentication error.' });
  }
};

module.exports = { register, login };



