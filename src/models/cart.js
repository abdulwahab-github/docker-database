const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: String,
        price: Number,
        image: String,
        quantity: Number,
        size: String,
        color: String,
        discount: {
          type: Number, 
          default: 0,
        },
      },
    ],
  },
  { timestamps: true }
);

/// ✅ Total price based on cart items (final paid price)
cartSchema.virtual("totalAmount").get(function () {
  if (!this.products || this.products.length === 0) return 0;

  return this.products.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
});

/// ✅ Optional: Original total without discount
cartSchema.virtual("originalTotal").get(function () {
  return this.products.reduce((total, item) => {
    const originalPrice = item.discount > 0 ? item.discount : item.price;
    return total + originalPrice * item.quantity;
  }, 0);
});

// Enable virtuals to be included in toJSON output
cartSchema.set('toJSON', { virtuals: true });

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart;
