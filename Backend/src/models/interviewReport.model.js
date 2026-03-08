// Ye file interviewReport.model.js hai jo interview report ka MongoDB schema define karta hai, including sub-schemas for technical questions, behavioral questions, skill gaps, aur preparation plan.

// mongoose library ko import kar rahe hain.
const mongoose = require("mongoose");

// technical question ka sub-schema define kar rahe hain, question, intention, aur answer fields ke saath.
const technicalQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  },
);

// behavioral question ka sub-schema define kar rahe hain, similar to technical.
const behavioralQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  },
);

// skill gap ka sub-schema define kar rahe hain, skill aur severity fields ke saath.
const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  {
    _id: false,
  },
);

// preparation plan ka sub-schema define kar rahe hain, day, focus, aur tasks fields ke saath.
const preparationPlanSchema = new mongoose.Schema({
  day: {
    type: Number,
    required: [true, "Day is required"],
  },
  focus: {
    type: String,
    required: [true, "Focus is required"],
  },
  tasks: [
    {
      type: String,
      required: [true, "Task is required"],
    },
  ],
});

// main interview report schema define kar rahe hain, sab fields include kar ke.
const interviewReportSchema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    resume: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
    },
  },
  {
    timestamps: true,
  },
);

// mongoose model create kar rahe hain "InterviewReport" collection ke liye.
const interviewReportModel = mongoose.model(
  "InterviewReport",
  interviewReportSchema,
);

// model ko export kar rahe hain.
module.exports = interviewReportModel;
