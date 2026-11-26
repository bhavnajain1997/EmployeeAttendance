import React from "react";
import { createHashRouter, RouterProvider, Navigate } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Employees from "./Employees";
import AttendancePolicies from "./AttendancePolicies";
import AttendanceRecord from "./AttendanceRecord";
import WfhRequests from "./WfhRequests";
import QRCode from "./QRCode";

const ProtectedRoute = ({ children }) => {
  const user =
    localStorage.getItem("vorldx_user") ||
    localStorage.getItem("loggedInUser");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const Body = () => {
  const appRouter = createHashRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/dashboard",
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: "/employees",
      element: (
        <ProtectedRoute>
          <Employees />
        </ProtectedRoute>
      ),
    },
    {
      path: "/attendancepolicies",
      element: (
        <ProtectedRoute>
          <AttendancePolicies />
        </ProtectedRoute>
      ),
    },
    {
      path: "/attendancerecords",
      element: (
        <ProtectedRoute>
          <AttendanceRecord />
        </ProtectedRoute>
      ),
    },
    {
      path: "/wfhrequests",
      element: (
        <ProtectedRoute>
          <WfhRequests />
        </ProtectedRoute>
      ),
    },
    {
      path: "/qrcode",
      element: (
        <ProtectedRoute>
          <QRCode />
        </ProtectedRoute>
      ),
    },
  ]);

  return (
    <div
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 20%, #0f1e46, #070e24, #020617)",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <RouterProvider router={appRouter} />
    </div>
  );
};

export default Body;