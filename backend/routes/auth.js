const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

router.post("/signup", authController.signup);
router.post("/login", authController.login);

// Forgot Password
router.post("/password/forgot", authController.forgotPassword);

// Reset Password
router.put("/password/reset/:token", authController.resetPassword);

router.get("/logout", authController.logout);

router.get("/me", authController.protect, authController.getUserProfile);

router.put(
  "/password/update",
  authController.protect,
  authController.updatePassword
);

router.put(
  "/me/update",
  authController.protect,
  authController.updateProfile
);

module.exports = router;