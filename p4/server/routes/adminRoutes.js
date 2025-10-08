const router = require("express").Router();
const AdminController = require("../controllers/adminController");
const auth = require("../middlewares/auth");
const authorizeRoles = require("../middlewares/roleCheck");

// Only admins can update algorithm config
router.put(
  "/algorithm/config",
  auth,
  authorizeRoles("admin"),
  AdminController.updateConfig
);

// Only admins can trigger content reindex
router.post(
  "/content/reindex",
  auth,
  authorizeRoles("admin"),
  AdminController.reindex
);

module.exports = router;
