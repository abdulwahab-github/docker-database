const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    category: String,
    subCategory: [
      {
        title: { type: String },
        subCategoryType: { type: String },
        _id: false,
      },
    ],
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
