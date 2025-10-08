const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const Stripe = require("stripe");
const dotenv = require("dotenv");

dotenv.config({ path: "backend/config/config.env" });

// Initialize Stripe with your secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create a new payment intent
exports.processPayment = catchAsyncErrors(async (req, res, next) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: req.body.amount,
    currency: "inr",
    metadata: { company: "Ecommerce" },
  });

  res.status(200).json({
    success: true,
    client_secret: paymentIntent.client_secret,
  });
});

//  Send publishable key to frontend
exports.sendstripeApiKey = catchAsyncErrors(async (req, res, next) => {
  res.status(200).json({
    stripeApiKey: process.env.STRIPE_PUBLISHABLE_KEY,
  });
});
