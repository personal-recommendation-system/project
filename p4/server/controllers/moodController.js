const MoodService = require("../services/moodService");
const { ok } = require("../utils/responses");

exports.setMood = async (req, res, next) => {
  try {
    const result = await MoodService.setMood(req.params.userId, req.body);
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};
