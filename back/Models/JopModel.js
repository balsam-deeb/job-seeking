import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,

    category: {
      type: String,
      enum: ["care",
        "restaurant",
        "shop",
        "delivery",
        "cleaning",
        "babysitting",
        "event_help",
        "security",
        "tutoring",
        "construction",
        "freelance",
        "hair_beauty",
        "elderly_care",
        "gardening",
        "moving",
        "tech_support",
        "cooking",
        "photography"],
      required: true,
    },

    workType: {
      type: String,
      enum: ["daily", "temporary"],
      required: true,
    },

    shift: {
      type: String,
      enum: ["morning", "evening", "full"],
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    salary: Number,

    // Add requirement and responsibility fields
    requirement: {
      type: [String],
      required: true,
    },
    responsibility: {
      type: [String],
      required: true,
    },

    duration: {
      type: String,
      required: true,
    },

    // location: {
    //   type: {
    //     type: String,
    //     enum: ["Point"],
    //     default: "Point",
    //   },
    //   coordinates: {
    //     type: [Number],
    //     // required: true,
    //   },
    // },

    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    applicants: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected", "completed"],
          default: "pending",
        },
        rating: { type: Number, min: 1, max: 5 },
      },
    ],
  },
  { timestamps: true }
);

jobSchema.index({ location: "2dsphere" });

// module.exports = mongoose.model("Job", jobSchema);
export default mongoose.model("Job", jobSchema);
