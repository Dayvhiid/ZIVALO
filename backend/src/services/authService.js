const jwt = require('jsonwebtoken');
const User = require('../models/User');
const MedicalProfile = require('../models/MedicalProfile');
const SafetySetting = require('../models/SafetySetting');
const { ConflictError, UnauthorizedError } = require('../utils/errors');

const generateTokens = (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

const register = async (userData) => {
  const existingUser = await User.findOne({
    $or: [{ email: userData.email }, { phone: userData.phone }],
  });

  if (existingUser) {
    const field = existingUser.email === userData.email ? 'email' : 'phone';
    throw new ConflictError(`User with this ${field} already exists`);
  }

  const user = await User.create({
    fullName: userData.fullName,
    email: userData.email,
    phone: userData.phone,
    passwordHash: userData.password,
  });

  await MedicalProfile.create({ userId: user._id });
  await SafetySetting.create({ userId: user._id });

  const tokens = generateTokens(user._id);
  return { user, ...tokens };
};

const login = async (credentials) => {
  const { email, phone, password } = credentials;

  if (!email && !phone) {
    throw new UnauthorizedError('Email or phone is required');
  }

  const query = email ? { email } : { phone };
  const user = await User.findOne(query).select('+passwordHash');

  if (!user) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const tokens = generateTokens(user._id);
  return { user, ...tokens };
};

const refreshToken = async (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) {
      throw new UnauthorizedError('User not found');
    }
    return generateTokens(user._id);
  } catch (error) {
    if (error.isOperational) throw error;
    throw new UnauthorizedError('Invalid refresh token');
  }
};

module.exports = { register, login, refreshToken, generateTokens };
