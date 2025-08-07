const mongoose = require("mongoose");
const { enumSizes } = require("../utils/enums");

const productSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    skuNumber: String,
    reviewsCount: Number,
    rating: Number,

    category: [String],
    subCategory: [String],
    isDiscount: { type: Boolean, default: false },
    discountPrice: { type: Number, default: 0 },
    price: { type: Number, default: 0 },

    colorVariants: [
      {
        color: { type: String, required: true },
        images: [String], // Array of image URLs for this color
      },
    ],
    sizes: [
      {
        size: {
          type: String,
          enum: [...enumSizes], // allowed sizes
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true,


    toJSON: { virtuals: true }, 
  }
);


productSchema.virtual("discountPercentage").get(function () {
  if (!this.price || this.price === 0) return 0;
  const discountPercent = ((this.price - this.discountPrice) / this.price) * 100;
  return Math.round(discountPercent); 
});


module.exports = mongoose.model("Product", productSchema);
