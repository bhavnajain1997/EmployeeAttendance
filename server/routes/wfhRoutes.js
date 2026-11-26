const express = require("express");
const User = require("../models/User");
const Attendance = require("../models/Attendance");
const WfhRequest = require("../models/WfhRequest");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const requests = await WfhRequest.find().sort({
      createdAt: -1,
    });

    const ids = [...new Set(requests.map((r) => r.employeeId))];

    const employees = await User.find({
      employeeId: { $in: ids },
    });

    const employeeMap = new Map(employees.map((e) => [e.employeeId, e.name]));

    res.json(
      requests.map((r) => ({
        ...r.toObject(),
        employeeName: employeeMap.get(r.employeeId) || "Unknown Employee",
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/pending/count", async (req, res) => {
  try {
    const count = await WfhRequest.countDocuments({
      status: "Pending",
    });

    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { employeeId, date, reason } = req.body;

    if (!employeeId || !date || !reason) {
      return res.status(400).json({
        message: "Employee ID, date and reason are required.",
      });
    }

    const normalizedId = employeeId.trim().toUpperCase();

    const employee = await User.findOne({
      employeeId: normalizedId,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found.",
      });
    }

    const request = await WfhRequest.create({
      employeeId: normalizedId,
      date,
      reason,
      status: "Pending",
    });

    res.status(201).json({
      ...request.toObject(),
      employeeName: employee.name,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected.",
      });
    }

    const request = await WfhRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "WFH request not found.",
      });
    }

    if (status === "Approved") {
      const employee = await User.findOne({ employeeId: request.employeeId });
      await Attendance.findOneAndUpdate(
        { employeeId: request.employeeId, date: request.date },
        {
          employeeName: employee ? employee.name : "Employee",
          status: "WFH",
        },
        { upsert: true, new: true }
      );
    }

    res.json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;