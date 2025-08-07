const mongoose = require("mongoose");
const { payMethod, payStatus, orderStatus } = require("../utils/enums");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    contactInfo: {
      firstname: String,
      lastname: String,
      email: String,
      phone: String,
      postalcode: String,
      city: String,
      country: String,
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
    totalAmount: Number,  // This will be the total collected amount
    shippingCharges: Number,
    paymentMethod: {type: String, enum: [...payMethod], required: true},
    paymentStatus: {type: String, enum: [...payStatus], required: true},
    status: {type: String, enum: [...orderStatus], required: true},
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
