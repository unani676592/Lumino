import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const UserSchema = new mongoose.Schema(
  {
    // ── BASIC INFO ──────────────────────────────
    // Collected from the signup form
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      minlength: 8,
      // null for Google/GitHub users
    },

    // ── AUTH PROVIDER ────────────────────────────
    // Which method the user signed up with
    provider: {
      type: String,
      enum: ["email", "google", "github"],
      default: "email",
    },

    googleId: { type: String }, // only if signed up with Google
    githubId: { type: String }, // only if signed up with GitHub
    avatar: { type: String }, // profile picture URL

    // ── LEARNING PREFERENCES ─────────────────────
    // Collected from signup form track selection
    track: {
      type: String,
      enum: ["UI/UX", "React", "JavaScript", "CSS", "Python", ""],
      default: "",
    },

    // Daily session time — default 7 PM
    sessionTime: {
      type: String,
      default: "19:00",
    },

    // ── ONBOARDING ───────────────────────────────
    // Collected from the 3-step onboarding flow
    // after signup is complete
    level: {
      type: String,
      enum: ["Beginner", "Some Experience", "Intermediate", ""],
      default: "",
    },

    sessionLength: {
      type: String,
      enum: ["20 minutes", "45 minutes", "1 hour", "1.5+ hours", ""],
      default: "",
    },

    onboardingDone: {
      type: Boolean,
      default: false,
      // becomes true after 3-step onboarding is completed
    },

    // ── PROGRESS & GAMIFICATION ──────────────────
    // Updated every time user completes a session

    streak: {
      type: Number,
      default: 0,
      // number of consecutive days user showed up
    },

    lastSessionDate: {
      type: Date,
      // used to calculate if streak continues or resets
    },

    totalXP: {
      type: Number,
      default: 0,
      // total XP earned across all sessions
    },

    weeklyXP: {
      type: Number,
      default: 0,
      // resets every Monday
    },

    sessionsCompleted: {
      type: Number,
      default: 0,
      // total number of sessions finished
    },

    currentWeek: {
      type: Number,
      default: 1,
      // which week of their track they are on
    },

    // ── ACCOUNT ──────────────────────────────────
    plan: {
      type: String,
      enum: ["free", "pro", "team"],
      default: "free",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    // auto adds createdAt and updatedAt fields
  }
);

// ── PRE-SAVE HOOK ────────────────────────────────
// Automatically hash password before saving to MongoDB
// Only runs if password field was changed
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  if (this.password) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

// ── INSTANCE METHOD ──────────────────────────────
// Use this to compare entered password with hashed one
// Usage: await user.matchPassword(enteredPassword)
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", UserSchema);
export default User;
