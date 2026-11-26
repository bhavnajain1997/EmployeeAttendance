const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { employeeId, name, email, password, department, designation, shift, workType } = req.body;

    if (!employeeId || !name || !email || !password) {
      return res.status(400).json({ message: "Employee ID, name, email, and password are required." });
    }

    const normalizedId = employeeId.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({
      $or: [{ employeeId: normalizedId }, { email: normalizedEmail }],
    });

    if (existing) {
      return res.status(409).json({ message: "Employee ID or email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = await User.create({
      employeeId: normalizedId,
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      department: department || "Engineering",
      designation: designation || "Associate",
      shift: shift || "09:30 AM - 06:30 PM",
      workType: workType || "Office",
      role: "employee",
    });

    res.status(201).json({
      message: "Registration initiated. Use demo OTP 123456 to verify account.",
      demoOtp: "123456",
      employee: {
        employeeId: newEmployee.employeeId,
        name: newEmployee.name,
        email: newEmployee.email,
        designation: newEmployee.designation,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const { employeeId, otp } = req.body;

    if (!employeeId || !otp) {
      return res.status(400).json({ message: "Employee ID and OTP are required." });
    }

    if (String(otp).trim() !== "123456") {
      return res.status(400).json({ message: "Invalid demo OTP. Enter 123456." });
    }

    const employee = await User.findOneAndUpdate(
      { employeeId: employeeId.trim().toUpperCase() },
      { isVerified: true },
      { new: true }
    ).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    res.json({
      message: "Account verified successfully.",
      employee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
      return res.status(400).json({
        message: "Employee ID and password are required.",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee || !employee.password) {
      return res.status(401).json({
        message: "Invalid Employee ID or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, employee.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Employee ID or password.",
      });
    }

    const secret = process.env.JWT_SECRET || "vorldx_attendance_secret_2026";
    const token = jwt.sign(
      {
        id: employee._id,
        employeeId: employee.employeeId,
        role: employee.role,
      },
      secret,
      { expiresIn: "1d" }
    );

    const userPayload = {
      employeeId: employee.employeeId,
      name: employee.name,
      email: employee.email,
      designation: employee.designation,
      department: employee.department,
      shift: employee.shift,
      workType: employee.workType,
      role: employee.role,
    };

    res.json({
      message: "Login successful.",
      token,
      employee: userPayload,
      user: userPayload,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;