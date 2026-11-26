const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const employees = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { employeeId, name, designation, role, email, password, department, shift, workType } = req.body;

    if (!employeeId || !name || !designation || !email) {
      return res.status(400).json({
        message: "Employee ID, name, designation and email are required.",
      });
    }

    const normalizedId = employeeId.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({
      $or: [{ employeeId: normalizedId }, { email: normalizedEmail }],
    });

    if (existing) {
      return res.status(409).json({
        message: "Employee ID or email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password || "1234", 10);

    const employee = await User.create({
      employeeId: normalizedId,
      name: name.trim(),
      designation: designation.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      department: department || "Engineering",
      shift: shift || "09:30 AM - 06:30 PM",
      workType: workType || "Office",
      role: role || "employee",
    });

    const { password: _, ...safeEmployee } = employee.toObject();
    res.status(201).json(safeEmployee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const employee = await User.findOneAndDelete({
      employeeId: req.params.id.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    res.json({ message: "Employee deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;