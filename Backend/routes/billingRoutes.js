const express = require("express");
const router = express.Router();
const { getDueBillingCards, getAfterJobCards } = require("../controllers/billingController");

router.get("/due-cards", getDueBillingCards);
router.get("/after-job", getAfterJobCards);

module.exports = router;
