const authService = require('../services/authService');
const { sendSuccess } = require('../utils/response');

exports.register = async (req, res, next) => {
  try {
    const result = await authService.register(req.validatedBody);
    return sendSuccess(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    }, 'Registration successful', 201);
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.validatedBody);
    return sendSuccess(res, {
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return sendSuccess(res, null, 'Refresh token required');
    }
    const tokens = await authService.refreshToken(refreshToken);
    return sendSuccess(res, tokens, 'Token refreshed');
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    return sendSuccess(res, null, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, { user: req.user }, 'User profile retrieved');
  } catch (error) {
    next(error);
  }
};
