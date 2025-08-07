const Product = require("../models/product");
const { sendResponse, paginateData } = require("../utils/helper");

module.exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res
      .status(201)
      .send(sendResponse(true, product, "Product created successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getProduct = async (req, res) => {
  const { page = 1, limit = 10, category, subCategory } = req.query;

  try {
    let query = {};

    // Clean inputs
    const cleanCategory = category?.trim();
    const cleanSubCategory = subCategory?.trim();

    // Case-insensitive exact match
    if (cleanCategory && cleanSubCategory) {
      query.category = { $regex: new RegExp(`^${cleanCategory}$`, "i") };
      query.subCategory = { $regex: new RegExp(`^${cleanSubCategory}$`, "i") };
    } else if (cleanCategory) {
      query.category = { $regex: new RegExp(`^${cleanCategory}$`, "i") };
    } else if (cleanSubCategory) {
      query.subCategory = { $regex: new RegExp(`^${cleanSubCategory}$`, "i") };
    }

    const product = await paginateData(
      Product,
      page,
      limit,
      query,
      "-updatedAt -__v"
    );

    res
      .status(200)
      .send(sendResponse(true, product, "Product fetched successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getHomeProduct = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const query = {};
    const products = await Product.find().sort({ createdAt: -1 }).limit(4);
    const showCaseProd = await Product.findOne()
      .sort({ createdAt: -1 })
      .limit(1);
    const menProd = await Product.find({
      category: { $in: ["men", "Men"] },
    })
      .sort({ createdAt: -1 })
      .limit(10);
    const womenProd = await Product.find({
      category: { $in: ["women", "Women"] },
    })
      .sort({ createdAt: -1 })
      .limit(10);
    const kidsProd = await Product.find({
      category: { $in: ["kids", "kid"] },
    })
      .sort({ createdAt: -1 })
      .limit(10);

    const clearanceProd = await Product.find({
      category: { $in: ["Clearance", "clearance"] },
      isDiscount: true,
    })
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).send({
      status: true,
      topPicks: products,
      showCaseProd: showCaseProd,
      menProd,
      kidsProd,
      womenProd,
      clearanceProd,
      message: "Home products fetched successfully",
    });
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Product not found"));
    }
    console.log(product.category);
    const relatedProduct = await Product.find({
      _id: { $ne: id },
      category: { $in: product.category },
      "sizes.quantity": { $gt: 0 },
    }).limit(10);

    res
      .status(200)
      .send(
        sendResponse(
          true,
          { product, relatedProduct },
          "Product fetched successfully"
        )
      );
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!product) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Product not found"));
    }
    res
      .status(200)
      .send(sendResponse(true, product, "Product updated successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

module.exports.deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res
        .status(404)
        .send(sendResponse(false, null, "Product not found"));
    }
    res
      .status(200)
      .send(sendResponse(true, product, "Product deleted successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};
