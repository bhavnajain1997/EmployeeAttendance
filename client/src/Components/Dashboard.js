
import React, { useEffect, useState, useMemo } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import SideBar from "./Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const API_URL = "http://localhost:5000";
const LATE_AFTER_MINUTES = 9 * 60 + 30;

const getToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const getRecordDate = (record) => {
  const rawDate = record.date || record.createdAt;
  if (!rawDate) return "";

  if (typeof rawDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    return rawDate;
  }

  return new Date(rawDate).toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });
};

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setApiError("");

        const [employeesResponse, attendanceResponse] = await Promise.all([
          fetch(`${API_URL}/api/employees`),
          fetch(`${API_URL}/api/attendance`),
        ]);

        if (!employeesResponse.ok || !attendanceResponse.ok) {
          throw new Error("Failed to load dashboard data.");
        }

        const employeesData = await employeesResponse.json();
        const attendanceData = await attendanceResponse.json();

        setEmployees(Array.isArray(employeesData) ? employeesData : []);
        setAttendance(Array.isArray(attendanceData) ? attendanceData : []);
      } catch (error) {
        setApiError(
          "Unable to connect to the backend. Please check whether the server is running on port 5000."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);

    return () => clearInterval(interval);
  }, []);

  const today = getToday();

  const todayAttendance = attendance.filter(
    (record) => getRecordDate(record) === today
  );

  const presentToday = todayAttendance.filter((record) => {
    const status = (record.status || "").toLowerCase();
    return status === "present" || status === "late";
  }).length;

  const lateArrivals = todayAttendance.filter((record) => {
    if (!record.checkIn) return false;

    let hours;
    let minutes;

    if (/^\d{1,2}:\d{2}$/.test(record.checkIn)) {
      [hours, minutes] = record.checkIn.split(":").map(Number);
    } else {
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(new Date(record.checkIn));

      [hours, minutes] = time.split(":").map(Number);
    }

    return hours * 60 + minutes > LATE_AFTER_MINUTES;
  }).length;

  // Build the bar graph from actual attendance records.
  const attendanceChartData = useMemo(() => {
    const grouped = {};

    attendance.forEach((record) => {
      const date = getRecordDate(record);
      if (!date) return;

      if (!grouped[date]) {
        grouped[date] = {
          date: date.slice(5),
          present: 0,
          late: 0,
          absent: 0,
        };
      }

      const status = (record.status || "").toLowerCase();

      if (status === "late") {
        grouped[date].late++;
      } else if (status === "present") {
        grouped[date].present++;
      } else if (status === "absent") {
        grouped[date].absent++;
      }
    });

    return Object.entries(grouped)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .slice(-7)
      .map(([, value]) => value);
  }, [attendance]);

  const cardGradientStyle = {
    backgroundImage:
      "radial-gradient(circle at 50% 20%, #0f1e46, #070e24, #020617)",
  };

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  // Read the logged-in user's details if the login page saved them.
  const loggedInUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "null");
    } catch {
      return null;
    }
  }, []);

  const cards = [
    {
      title: "Total Employees",
      value: employees.length,
      color: "text-white",
    },
    {
      title: "Present Today",
      value: presentToday,
      color: "text-emerald-400",
    },
    {
      title: "Late Arrivals",
      value: lateArrivals,
      color: "text-amber-400",
    },
    {
      title: "Attendance Records",
      value: attendance.length,
      color: "text-cyan-400",
    },
  ];

  return (
    <div className="min-h-screen bg-white flex w-full font-sans">
      <SideBar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main className="flex-1 min-w-0 p-6 lg:p-8 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Dashboard
          </h1>
        </div>

        {/* Employee information */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-slate-700 text-sm">
          <div>
            <span className="font-semibold text-slate-900">
              Employee ID:
            </span>{" "}
            {loggedInUser?.employeeId ||
              loggedInUser?.empId ||
              "Not available"}
          </div>

          <div>
            <span className="font-semibold text-slate-900">Name:</span>{" "}
            {loggedInUser?.name ||
              loggedInUser?.employeeName ||
              "Not available"}
          </div>

          <div>
            <span className="font-semibold text-slate-900">
              Designation:
            </span>{" "}
            {loggedInUser?.designation || "Not available"}
          </div>

          <div>
            <span className="font-semibold text-slate-900">Date:</span>{" "}
            {formatDate(new Date())}
          </div>
        </div>

        {apiError && (
          <p className="text-sm text-red-600">{apiError}</p>
        )}

        {/* Dashboard cards - original colors preserved */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {cards.map((card) => (
            <div
              key={card.title}
              style={cardGradientStyle}
              className="text-white p-5 rounded-2xl shadow-md flex flex-col justify-between min-h-[130px] border border-slate-800"
            >
              <h2 className="text-sm font-medium text-slate-300">
                {card.title}
              </h2>

              <p className={`text-3xl font-bold tracking-tight ${card.color}`}>
                {loading ? "..." : card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Bar graph on the left and calendar on the right */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 mt-4">
          <div className="bg-white rounded-xl shadow p-5 min-w-0">
            <h2 className="text-lg font-semibold mb-4">
              Attendance Overview
            </h2>

            {attendanceChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={attendanceChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="present"
                    name="Present"
                    fill="#22c55e"
                  />
                  <Bar
                    dataKey="late"
                    name="Late"
                    fill="#f59e0b"
                  />
                  <Bar
                    dataKey="absent"
                    name="Absent"
                    fill="#ef4444"
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 py-10 text-center">
                {loading
                  ? "Loading attendance data..."
                  : "No attendance records available yet."}
              </p>
            )}
            
          </div>
           <div className="bg-white rounded-xl shadow p-5 min-w-0 flex justify-end" >
            

            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
            />

          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
