import mongoose from "mongoose";

const answerSchema = new mongoose.Schema({
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["text", "radio", "checkbox", "number"],
    required: true,
  },
  answer: {
    text: String,
    number: Number,
    selectedOptions: [String],
    selectedOption: String,
  },
});

const surveyResponseSchema = new mongoose.Schema(
  {
    survey: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Survey",
      required: true,
    },
    seeker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    answers: [answerSchema],
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Ensure one response per seeker per survey
surveyResponseSchema.index({ survey: 1, seeker: 1 }, { unique: true });

export default mongoose.model("SurveyResponse", surveyResponseSchema); 