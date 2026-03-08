// Ye file auth.routes.js hai jo authentication related API routes define karta hai, jaise register, login, logout, aur get-me.

// express se Router ko import kar rahe hain.
const { Router } = require("express");

// auth controller aur auth middleware ko import kar rahe hain.
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// authRouter ka instance bana rahe hain.
const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
// register route define kar rahe hain, POST method se, registerUserController use kar rahe hain.
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */
// login route define kar rahe hain.
authRouter.post("/login", authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
// logout route define kar rahe hain.
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
// get-me route define kar rahe hain, authMiddleware use kar rahe hain authentication ke liye.
authRouter.get(
  "/get-me",
  authMiddleware.authUser,
  authController.getMeController,
);

// authRouter ko export kar rahe hain.
module.exports = authRouter;
