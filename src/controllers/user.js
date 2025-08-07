const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { sendResponse, transporter } = require("../utils/helper");

exports.register = async (req, res) => {
  try {
    const alreadyUser = await User.findOne({ email: req.body.email });
    if (alreadyUser) {
      return res.status(400).send(sendResponse(false, null, "User already exists"));
    }
    const user = await User.create(req.body);
    res
      .status(201)
      .send(sendResponse(true, user, "User registered successfully"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      res
        .status(401)
        .send(sendResponse(false, null, "Invalid email or password"));
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log(user.password , "isMatch");
      console.log(password , "password");
      
      return res
        .status(401)
        .send(sendResponse(false, null, "Invalid email or password"));
    }
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
    return res.status(200).send(sendResponse(true, { user,token }, "Login successful"));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

exports.forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).send(sendResponse(false, null, "User not found"));
    }

    // Generate a 6-digit reset code
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetPasswordToken = resetCode;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const mailOptions = {
      from: process.env.SMTP_EMAIL,
      to: user.email,
      subject: "Your Password Reset Code",
      html: `<p>You are receiving this because you (or someone else) have requested the reset of the password for your account.</p>
             <p>Your reset code is: <strong>${resetCode}</strong></p>
             <p>This code will expire in one hour.</p>
             <p>If you did not request this, please ignore this email and your password will remain unchanged.</p>`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).send(sendResponse(true, null, "Password reset code sent to your email."));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;
    const user = await User.findOne({
      email,
      resetPasswordToken: code,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).send(sendResponse(false, null, "Password reset code is invalid or has expired."));
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.status(200).send(sendResponse(true, null, "Password has been reset successfully."));
  } catch (error) {
    res.status(500).send(sendResponse(false, null, error.message));
  }
};
