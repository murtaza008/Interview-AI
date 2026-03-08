// Ye file database.js hai jo MongoDB database se connection establish karta hai using mongoose library.

// mongoose library ko import kar rahe hain jo MongoDB ke saath interaction karne ke liye use hoti hai.
const mongoose = require("mongoose");

// async function define kar rahe hain jo database se connect karega.
async function connectToDB() {
  // try block mein connection attempt kar rahe hain taake errors handle kar sakein.
  try {
    // mongoose.connect method ko call kar rahe hain, process.env.MONGO_URI se database URI le kar.
    await mongoose.connect(process.env.MONGO_URI);

    // agar connection successful ho gaya to console pe message print kar rahe hain.
    console.log("Connected to Database");
  } catch (err) {
    // agar koi error aaya to catch block mein error ko console pe log kar rahe hain.
    console.log(err);
  }
}

// connectToDB function ko export kar rahe hain taake server.js mein use kar sakein.
module.exports = connectToDB;
