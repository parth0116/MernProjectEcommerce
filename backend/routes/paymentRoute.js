const express = require("express");
const router = express.Router();
const {
  processPayment,
  sendStripeApiKey, // fixed case to match controller export
} = require("../controllers/paymentController");
const { isAuthenticatedUser } = require("../middleware/auth");

router.route("/payment/process").post(isAuthenticatedUser, processPayment);

router.route("/stripeApiKey").get(isAuthenticatedUser, sendStripeApiKey);

module.exports = router;
