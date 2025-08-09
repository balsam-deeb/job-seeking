import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["seeker", "employer", "admin"],
      default: "seeker",
    },

    phone: { type: String }, // يُستخدم أكثر مع employer

    // فقط للباحث عن عمل (seeker)
    jobProfile: {
      jobCategories: [
        {
          type: String,
          enum: [
            "care",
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
            "photography",
          ],
        },
      ],
      notes: { type: String },
    },

    // يستخدم مع employer لتفعيل الحساب من قبل الآدمن
    approved: {
      type: Boolean,
      default: false,
    },

    // الموقع الجغرافي (مهم للفلترة حسب القرب)
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [0, 0],
      },
    },

    points: {
      type: Number,
      default: 0,
    },
    profileImage: {
      type: String, // رابط الصورة
      default: "https://via.placeholder.com/150",
    },
  },
  { timestamps: true }
);

userSchema.index({ location: "2dsphere" });


userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

// Add default points for new users (only seekers)
userSchema.pre('save', async function(next) {
  if (this.isNew && this.role === 'seeker') {
    this.points = 5; // Default points for new seeker accounts
  }
  next()
})

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema)
// module.exports = mongoose.model("User", userSchema);
