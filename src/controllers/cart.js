const Cart = require("../models/cart");
const { sendResponse } = require("../utils/helper");

// Get user's cart
module.exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate(
      "products.product"
    );
    if (!cart) {
      return res
        .status(200)
        .send(sendResponse(true, { products: [] }, "Cart is empty"));
    }
    res
      .status(200)
      .send(sendResponse(true, cart, "Cart retrieved successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

// Add item to cart
module.exports.addToCart = async (req, res) => {
  const userId = req.user?._id;
  try {
    const cartArr = Array.isArray(req.body.cart) ? req.body.cart : [req.body.cart];

    if (cartArr.length === 0) {
      return res.status(400).send(sendResponse(false, null, "Cart is empty"));
    }

    let userCart = await Cart.findOne({ userId });

    if (!userCart) {
      // Filter out 0 qty at creation
      const initialProducts = cartArr.filter((item) => item.quantity > 0);
      if (initialProducts.length === 0) {
        return res.status(400).send(sendResponse(false, null, "Cart is empty"));
      }
      userCart = new Cart({ userId, products: initialProducts });
    } else {
      for (let item of cartArr) {
        const existingIndex = userCart.products.findIndex(
          (p) =>
            p.product.toString() === item.product.toString() &&
            p.size === item.size &&
            p.color === item.color
        );

        if (item.quantity === 0) {
          // ❌ Remove from cart
          if (existingIndex > -1) {
            userCart.products.splice(existingIndex, 1);
          }
        } else {
          if (existingIndex > -1) {
            // ✅ Update existing
            userCart.products[existingIndex].quantity = item.quantity;
            userCart.products[existingIndex].price = item.price;
            userCart.products[existingIndex].image = item.image;
          } else {
            // ✅ Add new
            userCart.products.push({
              product: item.product,
              name: item.name,
              quantity: item.quantity,
              price: item.price,
              image: item.image,
              size: item.size,
              color: item.color,
              discount: item.discount,
            });
          }
        }
      }
    }

    await userCart.save();
    const populatedCart = await userCart.populate("products.product");

    res
      .status(200)
      .send(sendResponse(true, populatedCart, "Cart updated successfully"));
  } catch (error) {
    console.log(error);
    res.status(500).send(sendResponse(false, null, error.message));
  }
};


// Remove item from cart
module.exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).send(sendResponse(false, null, "Cart not found"));
    }

    cart.products = cart.products.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();
    const populatedCart = await cart.populate("products.product");
    res
      .status(200)
      .send(sendResponse(true, populatedCart, "Product removed from cart"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

// Clear cart
module.exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { $set: { products: [] } },
      { new: true }
    );

    if (!cart) {
      return res.status(404).send(sendResponse(false, null, "Cart not found"));
    }

    res.status(200).send(sendResponse(true, cart, "Cart cleared successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};
