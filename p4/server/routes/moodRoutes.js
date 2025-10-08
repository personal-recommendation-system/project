const router = require("express").Router();
const MoodController = require("../controllers/moodController");

router.post("/:userId", MoodController.setMood);

module.exports = router;
