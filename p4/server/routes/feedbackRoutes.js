const router = require("express").Router();
const FeedbackController = require("../controllers/feedbackController");

router.post("/", FeedbackController.saveFeedback);

module.exports = router;
