const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    designation: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      default: "Engineering",
      trim: true,
    },
    shift: {
      type: String,
      default: "09:30 AM - 06:30 PM",
      trim: true,
    },
    workType: {
      type: String,
      enum: ["Office", "Hybrid", "Remote"],
      default: "Office",
    },
    joiningDate: {
      type: String,
      default: "2026-01-15",
    },
    wfhEligible: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["employee", "admin", "HR"],
      default: "employee",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);