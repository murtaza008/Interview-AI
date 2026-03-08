// Ye file auth.controller.js hai jo user authentication ke liye controllers define karta hai, jaise register, login, logout, aur current user details.

// userModel ko import kar rahe hain jo user schema ko represent karta hai.
const userModel = require("../models/user.model");

// bcrypt ko import kar rahe hain jo passwords ko hash karne ke liye use hota hai.
const bcrypt = require("bcryptjs");

// jwt ko import kar rahe hain jo JSON Web Tokens banane ke liye use hota hai.
const jwt = require("jsonwebtoken");

// tokenBlacklistModel ko import kar rahe hain jo blacklisted tokens ko store karta hai.
const tokenBlacklistModel = require("../models/blacklist.model");

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
// registerUserController function define kar rahe hain jo naya user register karta hai.
async function registerUserController(req, res) {
  // request body se username, email, aur password extract kar rahe hain.
  const { username, email, password } = req.body;

  // agar koi field missing hai to error response bhej rahe hain.
  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Please provide username, email and password",
    });
  }

  // check kar rahe hain ke user already exist karta hai ya nahi username ya email se.
  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  // agar user already hai to error response.
  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "Account already exists with this email address or username",
    });
  }

  // password ko hash kar rahe hain bcrypt se.
  const hash = await bcrypt.hash(password, 10);

  // naya user create kar rahe hain database mein.
  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  // JWT token generate kar rahe hain user ke liye.
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  // token ko cookie mein set kar rahe hain.
  res.cookie("token", token);

  // success response bhej rahe hain.
  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
// loginUserController function define kar rahe hain jo user ko login karta hai.
async function loginUserController(req, res) {
  // request body se email aur password le rahe hain.
  const { email, password } = req.body;

  // email se user ko database se find kar rahe hain.
  const user = await userModel.findOne({ email });

  // agar user nahi mila to error.
  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  // password ko verify kar rahe hain bcrypt se.
  const isPasswordValid = await bcrypt.compare(password, user.password);

  // agar password galat hai to error.
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  // JWT token generate kar rahe hain.
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  // token ko cookie mein set kar rahe hain.
  res.cookie("token", token);

  // success response.
  res.status(200).json({
    message: "User loggedIn successfully.",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
// logoutUserController function define kar rahe hain jo user ko logout karta hai.
async function logoutUserController(req, res) {
  // cookie se token le rahe hain.
  const token = req.cookies.token;

  // agar token hai to blacklist mein add kar rahe hain.
  if (token) {
    await tokenBlacklistModel.create({ token });
  }

  // cookie se token clear kar rahe hain.
  res.clearCookie("token");

  // success response.
  res.status(200).json({
    message: "User logged out successfully",
  });
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
// getMeController function define kar rahe hain jo current user ki details return karta hai.
async function getMeController(req, res) {
  // req.user.id se user ko find kar rahe hain (middleware se set hota hai).
  const user = await userModel.findById(req.user.id);

  // user details ko response mein bhej rahe hain.
  res.status(200).json({
    message: "User details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

// sab controllers ko export kar rahe hain.
module.exports = {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
};
