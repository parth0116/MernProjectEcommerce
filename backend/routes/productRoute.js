const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductDetails,
  createProduct,
  updateProduct,
  deleteProducts,
  getAdminProducts,
} = require("../controllers/productController");

const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

// ----------------------
// Public Routes
// ----------------------
router.get("/products", getAllProducts);
router.get("/product/:id", getProductDetails);

// ----------------------
// Admin Routes
// ----------------------
router.post(
  "/admin/product/new",
  isAuthenticatedUser,
  authorizeRoles("admin"),
  createProduct
);

router.get(
  "/admin/products",
  isAuthenticatedUser,
  authorizeRoles("admin"),
  getAdminProducts
);

router
  .route("/admin/product/:id")
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateProduct)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteProducts);

module.exports = router;
