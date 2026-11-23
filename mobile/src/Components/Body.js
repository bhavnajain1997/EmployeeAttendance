
import React, { useState } from "react";
import { View, SafeAreaView } from "react-native";

import Login from "./Login";
import Dashboard from "./Dashboard";
import AttendanceRecord from "./AttendanceRecord";
import WfhRequests from "./WfhRequests";
import QRCode from "./QRCode";
import QRScan from "./QRScan";

const Body = () => {
  const [currentRoute, setCurrentRoute] = useState("/qrscan");

  const navigate = (path) => {
    setCurrentRoute(path);
  };

  const renderScreen = () => {
    switch (currentRoute) {
      case "/":
        return (
          <Login
            onLoginSuccess={() => navigate("/")}
          />
        );

      case "/dashboard":
        return <Dashboard navigate={navigate} />;

      case "/attendancerecord":
        return <AttendanceRecord navigate={navigate} />;

      case "/wfhrequests":
        return <WfhRequests navigate={navigate} />;

      case "/qrcode":
      case "qrcode":
        return <QRCode navigate={navigate} />;

      case "/qrscan":
        return <QRScan navigate={navigate} />;

      default:
        return (
          <Login
            onLoginSuccess={() => navigate("/dashboard")}
          />
        );
    }
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#070e24" }}
    >
      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
};

export default Body;
