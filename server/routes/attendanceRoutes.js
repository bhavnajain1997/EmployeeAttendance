const express = require("express");
const User = require("../models/User");
const Attendance = require("../models/Attendance");
const { getPolicy } = require("./policyRoutes");

const router = express.Router();

const getISTDate = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const determineAttendanceStatus = (checkInDate) => {
  const policy = getPolicy();
  const istTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(checkInDate);

  const [inHour, inMin] = istTime.split(":").map(Number);
  const [shiftHour, shiftMin] = policy.shiftStart.split(":").map(Number);

  const checkInMinutes = inHour * 60 + inMin;
  const cutoffMinutes = shiftHour * 60 + shiftMin + Number(policy.graceMinutes || 0);

  return checkInMinutes > cutoffMinutes ? "Late" : "Present";
};

router.get("/", async (req, res) => {
  try {
    const records = await Attendance.find().sort({
      date: -1,
      createdAt: -1,
    });

    const ids = [...new Set(records.map((r) => r.employeeId))];

    const employees = await User.find({
      employeeId: { $in: ids },
    });

    const employeeMap = new Map(employees.map((e) => [e.employeeId, e.name]));

    res.json(
      records.map((r) => ({
        ...r.toObject(),
        employeeName: employeeMap.get(r.employeeId) || r.employeeName || "Unknown Employee",
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/scan", async (req, res) => {
  try {
    const { employeeId, qrData } = req.body;

    if (!employeeId || !qrData) {
      return res.status(400).json({
        message: "Employee ID and QR data are required.",
      });
    }

    const parsedQr = typeof qrData === "string" ? JSON.parse(qrData) : qrData;
    const timestamp = Number(parsedQr.timestamp);
    const now = Date.now();
    const validOffices = ["OFFICE-HQ-01", "OFFICE-HQ-01"];

    if (
      !validOffices.includes(parsedQr.officeId) ||
      !parsedQr.token ||
      !Number.isFinite(timestamp) ||
      timestamp > now + 5000 ||
      now - timestamp > 35000
    ) {
      return res.status(400).json({
        message: "Invalid or expired QR code. Please scan the latest QR.",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found. Please register first.",
      });
    }

    const date = getISTDate();

    let record = await Attendance.findOne({
      employeeId: employee.employeeId,
      date,
    });

    if (!record) {
      const checkInTime = new Date();
      const computedStatus = determineAttendanceStatus(checkInTime);

      record = await Attendance.create({
        employeeId: employee.employeeId,
        employeeName: employee.name,
        date,
        checkIn: checkInTime,
        status: computedStatus,
      });

      return res.status(201).json({
        message: `Check-in successful (${computedStatus})!`,
        employeeName: employee.name,
        attendance: record,
      });
    }

    if (!record.checkOut) {
      record.checkOut = new Date();
      await record.save();

      return res.json({
        message: "Check-out successful!",
        employeeName: employee.name,
        attendance: record,
      });
    }

    return res.status(409).json({
      message: "Today's attendance is already completed.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Present", "Late", "WFH", "Half Day", "Absent"];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Please provide a valid attendance status.",
      });
    }

    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Attendance record not found." });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { employeeId, date, checkIn, checkOut, status } = req.body;

    if (!employeeId || !date) {
      return res.status(400).json({
        message: "Employee ID and date are required.",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found.",
      });
    }

    const record = await Attendance.create({
      employeeId: employee.employeeId,
      employeeName: employee.name,
      date,
      checkIn: checkIn || null,
      checkOut: checkOut || null,
      status: status || "Present",
    });

    res.status(201).json({
      ...record.toObject(),
      employeeName: employee.name,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;