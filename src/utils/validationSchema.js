const Joi = require("joi");

module.exports.validateUser = Joi.object({
  firstname: Joi.string().required(),
  lastname: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports.validateLogin = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports.validateProduct = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  skuNumber: Joi.string().required(),
  reviewsCount: Joi.number().required(),
  rating: Joi.number().required(),
  category: Joi.array().required(),
  subCategory: Joi.array().required(),
  isDiscount: Joi.boolean().default(false).optional(),
  discountPrice: Joi.number().default(0).optional(),
  price: Joi.number().required(),
  colorVariants: Joi.array().required(),
  sizes: Joi.array().required(),
});
