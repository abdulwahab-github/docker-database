const express = require("express");
const router = express.Router();

const userController = require("../controllers/user");
const { validate } = require("../utils/validate");
const { validateUser, validateLogin } = require("../utils/validationSchema");

router.post("/register", validate(validateUser), userController.register);
router.post("/login" , validate(validateLogin), userController.login);
router.post("/forget-password", userController.forgetPassword);
router.post("/reset-password", userController.resetPassword);

module.exports = router;

