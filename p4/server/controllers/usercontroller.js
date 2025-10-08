const UserService = require("../services/userService");
const { ok } = require("../utils/responses");

exports.signup = async (req, res, next) => {
  try {
    const result = await UserService.signup(req.body);
    res.status(201).json(ok(result));
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const token = await UserService.login(req.body);
    res.json(ok({ token }));
  } catch (err) {
    next(err);
  }
};

exports.savePreferences = async (req, res, next) => {
  try {
    const user = await UserService.savePreferences(req.body);
    res.json(ok(user));
  } catch (err) {
    next(err);
  }
};

exports.getPreferences = async (req, res, next) => {
  try {
    const user = await UserService.getPreferences(req.params.email);
    res.json(ok(user));
  } catch (err) {
    next(err);
  }
};
