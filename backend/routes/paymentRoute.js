const express = require("express");
const router = express.Router();
const {
  processPayment,
  sendstripeApiKey,
} = require("../controllers/paymentController");
const { isAuthenticatedUser } = require("../middleware/auth");

router.route("/payment/process").post(isAuthenticatedUser, processPayment);

router.route("/stripeApiKey").get(isAuthenticatedUser, sendstripeApiKey);

module.exports = router;
