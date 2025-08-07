const express = require("express");
const { validate } = require("../utils/validate");
const { validateProduct } = require("../utils/validationSchema");
const productController = require("../controllers/product");

const router = express.Router();



router.post("/",validate(validateProduct),  productController.createProduct);
router.get("/",productController.getProduct);
router.get("/home-products",productController.getHomeProduct);

router.get("/:id",productController.getProductById);
router.put("/:id",productController.updateProduct);
router.delete("/:id",productController.deleteProduct);

module.exports = router;

