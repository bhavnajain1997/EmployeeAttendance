const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Attendance = require("../models/Attendance");
const WfhRequest = require("../models/WfhRequest");

const getDateOffset = (daysOffset) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};

const seedInitialData = async () => {
  try {
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      return;
    }

    const hashedPassword = await bcrypt.hash("1234", 10);

    const sampleEmployees = [
      {
        employeeId: "EMP-101",
        name: "Aarav Sharma (Sample HR)",
        designation: "HR Operations Lead",
        department: "Human Resources",
        shift: "09:30 AM - 06:30 PM",
        workType: "Office",
        joiningDate: "2026-01-10",
        wfhEligible: true,
        isVerified: true,
        email: "aarav.demo@vorldx.com",
        password: hashedPassword,
        role: "admin",
      },
      {
        employeeId: "EMP-102",
        name: "Priya Verma (Sample)",
        designation: "Full Stack Developer",
        department: "Engineering",
        shift: "09:30 AM - 06:30 PM",
        workType: "Hybrid",
        joiningDate: "2026-02-01",
        wfhEligible: true,
        isVerified: true,
        email: "priya.demo@vorldx.com",
        password: hashedPassword,
        role: "employee",
      },
      {
        employeeId: "EMP-103",
        name: "Rohan Mehta (Sample)",
        designation: "UI/UX Designer",
        department: "Design",
        shift: "09:30 AM - 06:30 PM",
        workType: "Hybrid",
        joiningDate: "2026-02-15",
        wfhEligible: true,
        isVerified: true,
        email: "rohan.demo@vorldx.com",
        password: hashedPassword,
        role: "employee",
      },
      {
        employeeId: "EMP-104",
        name: "Sneha Kapoor (Sample)",
        designation: "QA Analyst",
        department: "Quality Assurance",
        shift: "09:30 AM - 06:30 PM",
        workType: "Office",
        joiningDate: "2026-03-05",
        wfhEligible: false,
        isVerified: true,
        email: "sneha.demo@vorldx.com",
        password: hashedPassword,
        role: "employee",
      },
    ];

    await User.insertMany(sampleEmployees);

    const today = getDateOffset(0);
    const yesterday = getDateOffset(-1);
    const twoDaysAgo = getDateOffset(-2);

    const sampleAttendance = [
      {
        employeeId: "EMP-101",
        employeeName: "Aarav Sharma (Sample HR)",
        date: twoDaysAgo,
        checkIn: new Date(`${twoDaysAgo}T09:20:00+05:30`),
        checkOut: new Date(`${twoDaysAgo}T18:35:00+05:30`),
        status: "Present",
      },
      {
        employeeId: "EMP-102",
        employeeName: "Priya Verma (Sample)",
        date: twoDaysAgo,
        checkIn: new Date(`${twoDaysAgo}T09:55:00+05:30`),
        checkOut: new Date(`${twoDaysAgo}T18:50:00+05:30`),
        status: "Late",
      },
      {
        employeeId: "EMP-103",
        employeeName: "Rohan Mehta (Sample)",
        date: yesterday,
        checkIn: null,
        checkOut: null,
        status: "WFH",
      },
      {
        employeeId: "EMP-104",
        employeeName: "Sneha Kapoor (Sample)",
        date: yesterday,
        checkIn: new Date(`${yesterday}T09:25:00+05:30`),
        checkOut: new Date(`${yesterday}T18:30:00+05:30`),
        status: "Present",
      },
      {
        employeeId: "EMP-101",
        employeeName: "Aarav Sharma (Sample HR)",
        date: today,
        checkIn: new Date(`${today}T09:18:00+05:30`),
        checkOut: null,
        status: "Present",
      },
      {
        employeeId: "EMP-102",
        employeeName: "Priya Verma (Sample)",
        date: today,
        checkIn: new Date(`${today}T10:05:00+05:30`),
        checkOut: null,
        status: "Late",
      },
    ];

    await Attendance.insertMany(sampleAttendance);

    const sampleWfhRequests = [
      {
        employeeId: "EMP-103",
        date: yesterday,
        reason: "Home broadband maintenance and remote sprint work.",
        status: "Approved",
      },
      {
        employeeId: "EMP-102",
        date: getDateOffset(1),
        reason: "Focused backend API integration work from home.",
        status: "Pending",
      },
    ];

    await WfhRequest.insertMany(sampleWfhRequests);

    console.log("Initial sample data seeded.");
  } catch (error) {
    console.error("Seed error:", error.message);
  }
};

module.exports = seedInitialData;