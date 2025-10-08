const AdminService = require("../services/adminService");
const { ok } = require("../utils/responses");

exports.updateConfig = async (req, res, next) => {
  try {
    const result = await AdminService.updateConfig(req.body);
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};

exports.reindex = async (req, res, next) => {
  try {
    const result = await AdminService.reindex();
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};
