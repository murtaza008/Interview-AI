// Ye file blacklist.model.js hai jo blacklisted JWT tokens ka MongoDB schema define karta hai.

// mongoose library ko import kar rahe hain jo database models banane ke liye use hoti hai.
const mongoose = require("mongoose");

// blacklist token ka schema define kar rahe hain, token field string type aur required hai.
const blacklistTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required to be added in blacklist"],
    },
  },
  {
    timestamps: true,
  },
);

// mongoose model create kar rahe hain "blacklistTokens" collection ke liye.
const tokenBlacklistModel = mongoose.model(
  "blacklistTokens",
  blacklistTokenSchema,
);

// model ko export kar rahe hain taake doosri files mein use kar sakein.
module.exports = tokenBlacklistModel;
