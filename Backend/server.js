// Ye file server.js hai jo backend ka main entry point hai. Ye server ko start karta hai, environment variables load karta hai, aur database se connect karta hai.

// dotenv package ko require kar rahe hain taake environment variables ko load kar sakein, jaise API keys aur database URLs.
require("dotenv").config();

// app ko import kar rahe hain jo src/app.js se aata hai, yeh express application setup karta hai.
const app = require("./src/app");

// database connection function ko import kar rahe hain jo database se connect karta hai.
const connectToDB = require("./src/config/database");

// database se connect karne ke liye function call kar rahe hain.
connectToDB();

// port number ko environment variable se le rahe hain, agar nahi mila to default 3000 use karenge.
const PORT = process.env.PORT || 3000;

// express app ko specified port pe listen karwa rahe hain, jab server start ho jaye to callback function chalega.
app.listen(PORT, () => {
  // console pe message print kar rahe hain ke server kis port pe run ho raha hai.
  console.log(`Server is running on port ${PORT}`);
});
