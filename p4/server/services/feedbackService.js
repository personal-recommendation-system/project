const Feedback = require("../models/Feedback");

exports.saveFeedback = async ({ userId, contentId, rating }) => {
  return await Feedback.create({ userId, contentId, rating });
};
