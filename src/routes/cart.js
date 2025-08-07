const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cart");
const { verifyToken } = require("../middleware/tokenVerify");

// Get user's cart
router.get("/", verifyToken, cartController.getCart);

// Add item to cart
router.post("/", verifyToken, cartController.addToCart);


// Remove item from cart
router.delete("/:productId", verifyToken, cartController.removeFromCart);

// Clear cart
router.delete("/", verifyToken, cartController.clearCart);

module.exports = router;
