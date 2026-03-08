// Ye file interview.routes.js hai jo interview related API routes define karta hai, jaise report generate karna, fetch karna, aur resume PDF banana.

// express library ko import kar rahe hain.
const express = require("express");

// authMiddleware ko import kar rahe hain authentication ke liye.
const authMiddleware = require("../middlewares/auth.middleware");

// interviewController ko import kar rahe hain jo interview operations handle karta hai.
const interviewController = require("../controllers/interview.controller");

// upload middleware ko import kar rahe hain file uploads ke liye.
const upload = require("../middlewares/file.middleware");

// interviewRouter ka instance bana rahe hain.
const interviewRouter = express.Router();

/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
// interview report generate karne ka route, auth middleware, upload middleware, aur controller use kar rahe hain.
interviewRouter.post(
  "/",
  authMiddleware.authUser,
  upload.single("resume"),
  interviewController.generateInterViewReportController,
);

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId.
 * @access private
 */
// specific interview report fetch karne ka route.
interviewRouter.get(
  "/report/:interviewId",
  authMiddleware.authUser,
  interviewController.getInterviewReportByIdController,
);

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
// user ke sab interview reports fetch karne ka route.
interviewRouter.get(
  "/",
  authMiddleware.authUser,
  interviewController.getAllInterviewReportsController,
);

/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
// resume PDF generate karne ka route.
interviewRouter.post(
  "/resume/pdf/:interviewReportId",
  authMiddleware.authUser,
  interviewController.generateResumePdfController,
);

// interviewRouter ko export kar rahe hain.
module.exports = interviewRouter;
