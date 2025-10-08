const FeedbackService = require("../services/feedbackService");
const { ok } = require("../utils/responses");

exports.saveFeedback = async (req, res, next) => {
  try {
    const result = await FeedbackService.saveFeedback(req.body);
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};
