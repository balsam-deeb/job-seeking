import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["text", "radio", "checkbox", "number"],
    required: true,
  },
  options: {
    type: [String],
    default: [],
  },
  required: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    required: true,
  },
});

const surveySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    questions: [questionSchema],
    isActive: {
      type: Boolean,
      default: true,
    },
    expiresAt: {
      type: Date,
    },
    targetSeekers: {
      type: [String], // jobCategories
      default: [],
    },
    price: {
      type: Number,
      required: true,
    },
    fillDuration: {
      type: Number, // in minutes
      required: true,
    },
  },
  { timestamps: true }
);

// Index for better query performance
surveySchema.index({ employer: 1, isActive: 1 });
surveySchema.index({ targetSeekers: 1 });

export default mongoose.model("Survey", surveySchema); 