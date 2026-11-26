const express = require("express");

const router = express.Router();

let attendancePolicy = {
  shiftStart: "09:30",
  shiftEnd: "18:30",
  graceMinutes: 15,
  maxWfhPerMonth: 4,
};

const getPolicy = () => attendancePolicy;

router.get("/", (req, res) => {
  res.json(attendancePolicy);
});

router.put("/", (req, res) => {
  const { shiftStart, shiftEnd, graceMinutes, maxWfhPerMonth } = req.body;
  attendancePolicy = {
    shiftStart: shiftStart || attendancePolicy.shiftStart,
    shiftEnd: shiftEnd || attendancePolicy.shiftEnd,
    graceMinutes: graceMinutes !== undefined ? Number(graceMinutes) : attendancePolicy.graceMinutes,
    maxWfhPerMonth: maxWfhPerMonth !== undefined ? Number(maxWfhPerMonth) : attendancePolicy.maxWfhPerMonth,
  };
  res.json({ message: "Policies updated successfully.", policy: attendancePolicy });
});

module.exports = { router, getPolicy };