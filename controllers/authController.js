const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// remove sensitive fields
const sanitizeUser = (user) => {
  const obj = user.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

exports.register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const hashedPwd = await bcrypt.hash(password, 10);

    const user = await User.create({ fullName, email, password: hashedPwd });

    res.status(201).json({
      success: true,
      token: genToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    res.json({ success: true, token: genToken(user._id), user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getProfile = async (req, res) => {
  res.json(sanitizeUser(req.user));
};

exports.updateProfile = async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.user._id, req.body, { new: true });
  res.json(sanitizeUser(updated));
};
