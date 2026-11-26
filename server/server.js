require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const seedInitialData = require("./config/seed");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const wfhRoutes = require("./routes/wfhRoutes");
const qrRoutes = require("./routes/qrRoutes");

const { router: policyRoutes } = require("./routes/policyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VorldX Employee Attendance Backend is running");
});

app.use("/api", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/wfh", wfhRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/qr", qrRoutes);

async function startServer() {
  try {
    await connectDB();
    await seedInitialData();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start:", error.message);
  }
}

startServer();