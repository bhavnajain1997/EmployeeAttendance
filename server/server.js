
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const User = require("./models/User");
const Attendance = require("./models/Attendance");
const WfhRequest = require("./models/WfhRequest");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Employee Attendance Backend is running");
});


// ==================== EMPLOYEE LOGIN ====================

app.post("/api/login", async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
      return res.status(400).json({
        message: "Employee ID and password are required",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee || !employee.password) {
      return res.status(401).json({
        message: "Invalid Employee ID or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      employee.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Employee ID or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is missing in environment settings",
      });
    }

    const token = jwt.sign(
      {
        id: employee._id,
        employeeId: employee.employeeId,
        role: employee.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      employee: {
        employeeId: employee.employeeId,
        name: employee.name,
        email: employee.email,
        designation: employee.designation,
        role: employee.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});s

app.get("/api/employees", async (req, res) => {
  try {
    const employees = await User.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD EMPLOYEE
app.post("/api/employees", async (req, res) => {
  try {
    const { employeeId, name, designation, role, email } = req.body;

    if (!employeeId || !name || !designation || !email) {
      return res.status(400).json({
        message: "Employee ID, name, designation and email are required",
      });
    }

    const normalizedId = employeeId.trim().toUpperCase();
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({
      $or: [
        { employeeId: normalizedId },
        { email: normalizedEmail },
      ],
    });

    if (existing) {
      return res.status(409).json({
        message: "Employee ID or email already exists",
      });
    }

    const employee = await User.create({
      employeeId: normalizedId,
      name: name.trim(),
      designation: designation.trim(),
      email: normalizedEmail,
      role: role || "employee",
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE EMPLOYEE
app.delete("/api/employees/:id", async (req, res) => {
  try {
    const employee = await User.findOneAndDelete({
      employeeId: req.params.id.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== ATTENDANCE ====================

// GET ATTENDANCE RECORDS
app.get("/api/attendance", async (req, res) => {
  try {
    const records = await Attendance.find().sort({
      date: -1,
      createdAt: -1,
    });

    const ids = [...new Set(records.map((r) => r.employeeId))];

    const employees = await User.find({
      employeeId: { $in: ids },
    });

    const employeeMap = new Map(
      employees.map((e) => [e.employeeId, e.name])
    );

    res.json(
      records.map((r) => ({
        ...r.toObject(),
        employeeName:
          employeeMap.get(r.employeeId) || "Unknown Employee",
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SCAN QR AND MARK ATTENDANCE
app.post("/api/attendance/scan", async (req, res) => {
  try {
    const { employeeId, qrData } = req.body;

    if (!employeeId || !qrData) {
      return res.status(400).json({
        message: "Employee ID and QR data are required",
      });
    }

    const timestamp = Number(qrData.timestamp);
    const now = Date.now();

    if (
      qrData.officeId !== "VORLDX_HQ_01" ||
      !qrData.token ||
      !Number.isFinite(timestamp) ||
      timestamp > now ||
      now - timestamp > 10000
    ) {
      return res.status(400).json({
        message: "Invalid or expired QR. Scan the latest QR.",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found. Add the employee first.",
      });
    }

    const date = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    let record = await Attendance.findOne({
      employeeId: employee.employeeId,
      date,
    });

    if (!record) {
      record = await Attendance.create({
        employeeId: employee.employeeId,
        date,
        checkIn: new Date(),
        status: "Present",
      });

      return res.status(201).json({
        message: "Check-in successful!",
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
      message: "Today's attendance is already complete.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// MANUAL ATTENDANCE ENTRY
app.post("/api/attendance", async (req, res) => {
  try {
    const { employeeId, date, checkIn, checkOut, status } = req.body;

    if (!employeeId || !date) {
      return res.status(400).json({
        message: "Employee ID and date are required",
      });
    }

    const employee = await User.findOne({
      employeeId: employeeId.trim().toUpperCase(),
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const record = await Attendance.create({
      employeeId: employee.employeeId,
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

// ==================== WFH REQUESTS ====================

// GET ALL WFH REQUESTS
app.get("/api/wfh", async (req, res) => {
  try {
    const requests = await WfhRequest.find().sort({
      createdAt: -1,
    });

    const ids = [...new Set(requests.map((r) => r.employeeId))];

    const employees = await User.find({
      employeeId: { $in: ids },
    });

    const employeeMap = new Map(
      employees.map((e) => [e.employeeId, e.name])
    );

    res.json(
      requests.map((r) => ({
        ...r.toObject(),
        employeeName:
          employeeMap.get(r.employeeId) || "Unknown Employee",
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET PENDING WFH REQUEST COUNT
app.get("/api/wfh/pending/count", async (req, res) => {
  try {
    const count = await WfhRequest.countDocuments({
      status: "Pending",
    });

    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD WFH REQUEST
app.post("/api/wfh", async (req, res) => {
  try {
    const { employeeId, date, reason } = req.body;

    if (!employeeId || !date || !reason) {
      return res.status(400).json({
        message: "Employee ID, date and reason are required",
      });
    }

    const normalizedId = employeeId.trim().toUpperCase();

    const employee = await User.findOne({
      employeeId: normalizedId,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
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

// APPROVE OR REJECT WFH REQUEST
app.patch("/api/wfh/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected",
      });
    }

    const request = await WfhRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "WFH request not found",
      });
    }

    res.json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


async function startServer() {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start:", error.message);
  }
}

startServer();
