// Ye file file.middleware.js hai jo file upload ke liye multer middleware setup karta hai.

// multer library ko import kar rahe hain jo file uploads ko handle karta hai.
const multer = require("multer");

// multer ka instance bana rahe hain, storage ko memory mein set kar rahe hain, aur file size limit 3MB set kar rahe hain.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 3 * 1024 * 1024, // 3MB
  },
});

// upload middleware ko export kar rahe hain taake routes mein use kar sakein.
module.exports = upload;
