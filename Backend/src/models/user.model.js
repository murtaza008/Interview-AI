// Ye file user.model.js hai jo user ka MongoDB schema define karta hai, including username, email, aur password fields.

// mongoose library ko import kar rahe hain.
const mongoose = require("mongoose");

// user ka schema define kar rahe hain, username unique aur required, email unique aur required, password required.
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username already taken"],
    required: true,
  },

  email: {
    type: String,
    unique: [true, "Account already exists with this email address"],
    required: true,
  },

  password: {
    type: String,
    required: true,
  },
});

// mongoose model create kar rahe hain "users" collection ke liye.
const userModel = mongoose.model("users", userSchema);

// userModel ko export kar rahe hain.
module.exports = userModel;
