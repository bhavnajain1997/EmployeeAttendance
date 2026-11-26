import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { FontAwesome } from "@expo/vector-icons";

const API_URL = "http://192.168.29.25:5000";

const QRScan = ({ navigate, user }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [employeeId, setEmployeeId] = useState(user?.employeeId || "");
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Point camera at the Office QR Display");

  useEffect(() => {
    if (user?.employeeId) {
      setEmployeeId(user.employeeId);
    }
  }, [user]);

  const processQrAttendance = async (qrData) => {
    const timestamp = Number(qrData.timestamp);
    const now = Date.now();
    const validOffices = ["VORLDX-HQ-01", "VORLDX_HQ_01"];

    if (
      !validOffices.includes(qrData.officeId) ||
      !qrData.token ||
      !Number.isFinite(timestamp) ||
      now - timestamp > 35000 ||
      timestamp > now + 10000
    ) {
      setMessage("QR code expired or invalid. Please scan the latest Office QR.");
      return;
    }

    if (!employeeId.trim()) {
      setMessage("Please enter your Employee ID first.");
      return;
    }

    setLoading(true);
    setMessage("Verifying QR and saving attendance...");

    try {
      const response = await fetch(`${API_URL}/api/attendance/scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId: employeeId.trim().toUpperCase(),
          qrData,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not save attendance.");
      }

      setMessage(`${result.message}\nEmployee: ${result.employeeName}`);
    } catch (error) {
      setMessage(
        error.message === "Network request failed"
          ? "Cannot connect to backend. Check PC IP (192.168.29.25) and Wi-Fi."
          : error.message || "QR scan failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBarcodeScanned = async ({ data }) => {
    if (scanned || loading) return;
    setScanned(true);

    try {
      const qrData = JSON.parse(data);
      await processQrAttendance(qrData);
    } catch (error) {
      setMessage("Invalid QR format. Scan the VorldX Office QR screen.");
    }
  };

  const handleQuickDemoSync = async () => {
    if (loading) return;
    if (!employeeId.trim()) {
      setMessage("Please enter your Employee ID first.");
      return;
    }

    setScanned(true);
    setLoading(true);
    setMessage("Syncing with active Office QR...");

    try {
      const res = await fetch(`${API_URL}/api/qr/current`);
      if (!res.ok) {
        throw new Error("Unable to fetch active QR from server.");
      }
      const activeQr = await res.json();
      await processQrAttendance({
        officeId: activeQr.officeId || "VORLDX-HQ-01",
        token: activeQr.token,
        timestamp: Date.now(),
      });
    } catch (error) {
      setLoading(false);
      setMessage(error.message || "Server connection failed.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigate && navigate("/dashboard")}
          style={styles.backBtn}
        >
          <FontAwesome name="arrow-left" size={16} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>VorldX QR Scanner</Text>
        <View style={{ width: 34 }} />
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>Employee ID</Text>
        <TextInput
          style={styles.input}
          value={employeeId}
          onChangeText={setEmployeeId}
          placeholder="Example: EMP-102"
          placeholderTextColor="#64748b"
          autoCapitalize="characters"
        />

        <View style={styles.cameraWrapper}>
          {!permission ? (
            <ActivityIndicator size="large" color="#38bdf8" />
          ) : !permission.granted ? (
            <View style={styles.permissionBox}>
              <Text style={styles.permissionText}>
                Camera permission is needed to scan the Office QR code.
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={requestPermission}
              >
                <Text style={styles.btnText}>Allow Camera</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <CameraView
              style={styles.camera}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
              onBarcodeScanned={
                scanned || loading ? undefined : handleBarcodeScanned
              }
            />
          )}
        </View>

        <Text style={styles.messageText}>{message}</Text>

        {scanned && !loading && (
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => {
              setScanned(false);
              setMessage("Point camera at the latest Office QR");
            }}
          >
            <Text style={styles.secondaryBtnText}>Scan Again</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.demoBtn}
          disabled={loading}
          onPress={handleQuickDemoSync}
        >
          <Text style={styles.btnText}>
            {loading ? "Processing..." : "Demo Punch (Sync Active Office QR)"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#070e24",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  backBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#1e293b",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  label: {
    color: "#cbd5e1",
    fontSize: 13,
    fontWeight: "600",
    alignSelf: "stretch",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    padding: 12,
    borderRadius: 10,
    fontWeight: "bold",
    marginBottom: 18,
  },
  cameraWrapper: {
    width: 280,
    height: 280,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#38bdf8",
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  camera: {
    width: "100%",
    height: "100%",
  },
  permissionBox: {
    padding: 20,
    alignItems: "center",
    gap: 12,
  },
  permissionText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 13,
  },
  messageText: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "600",
    marginVertical: 16,
    textAlign: "center",
  },
  primaryBtn: {
    backgroundColor: "#0284c7",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  secondaryBtn: {
    width: "100%",
    backgroundColor: "#1e293b",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryBtnText: {
    color: "#38bdf8",
    fontWeight: "bold",
    fontSize: 14,
  },
  demoBtn: {
    width: "100%",
    backgroundColor: "#10b981",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default QRScan;