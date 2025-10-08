const router = require("express").Router();
const RecommendationsController = require("../controllers/recommendationsController");
const auth = require("../middlewares/auth");

// ✅ Fetch recommendation history (put before param catch-all)
router.get("/:email/history", auth, RecommendationsController.getHistory);

// GET recommendations for a user
router.get("/:email", auth, RecommendationsController.getRecommendations);
module.exports = router;
