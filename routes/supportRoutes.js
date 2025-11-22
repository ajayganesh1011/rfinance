const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const { submitTicket, getFAQs } = require("../controllers/supportController");

router.post("/ticket", protect, submitTicket);
router.get("/faqs", getFAQs);

module.exports = router;
