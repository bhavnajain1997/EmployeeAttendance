import React, { useState } from "react";
import { View, SafeAreaView } from "react-native";

import Login from "./Login";
import Dashboard from "./Dashboard";
import AttendanceRecord from "./AttendanceRecord";
import WfhRequests from "./WfhRequests";
import QRCode from "./QRCode";
import QRScan from "./QRScan";

const Body = () => {
  const [currentRoute, setCurrentRoute] = useState("/");
  const [currentUser, setCurrentUser] = useState(null);

  const navigate = (path) => {
    setCurrentRoute(path);
  };

  const handleLoginSuccess = (employeeData) => {
    if (employeeData) {
      setCurrentUser(employeeData);
    }
    setCurrentRoute("/dashboard");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRoute("/");
  };

  const renderScreen = () => {
    switch (currentRoute) {
      case "/":
      case "/login":
        return <Login onLoginSuccess={handleLoginSuccess} />;

      case "/dashboard":
        return (
          <Dashboard
            navigate={navigate}
            user={currentUser}
            onLogout={handleLogout}
          />
        );

      case "/attendancerecord":
        return (
          <AttendanceRecord
            navigate={navigate}
            user={currentUser}
          />
        );

      case "/wfhrequests":
        return (
          <WfhRequests
            navigate={navigate}
            user={currentUser}
          />
        );

      case "/qrcode":
      case "qrcode":
        return (
          <QRCode
            navigate={navigate}
            user={currentUser}
          />
        );

      case "/qrscan":
        return (
          <QRScan
            navigate={navigate}
            user={currentUser}
          />
        );

      default:
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#070e24" }}>
      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </SafeAreaView>
  );
};

export default Body;