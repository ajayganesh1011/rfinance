const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const { getTransactions } = require("../controllers/dashboardController");

router.get("/", protect, getTransactions);

module.exports = router;
