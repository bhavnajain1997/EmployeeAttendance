
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";


const API_URL = "http://192.168.29.25:5000";

const QRScan = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [employeeId, setEmployeeId] = useState("");
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Employee ID enter karke QR scan karo");

  const handleBarcodeScanned = async ({ data }) => {
    if (scanned || loading) return;

    setScanned(true);

    try {
      const qrData = JSON.parse(data);
      const timestamp = Number(qrData.timestamp);

      if (
        qrData.officeId !== "VORLDX_HQ_01" ||
        !qrData.token ||
        !Number.isFinite(timestamp) ||
        Date.now() - timestamp > 10000 ||
        timestamp > Date.now()
      ) {
        setMessage("QR expire ho gaya. Latest QR scan karo.");
        return;
      }

      if (!employeeId.trim()) {
        setMessage("Pehle Employee ID enter karo.");
        return;
      }

      setLoading(true);
      setMessage("Attendance save ho rahi hai...");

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
        throw new Error(result.message || "Attendance save nahi hui.");
      }

      setMessage(
        `${result.message}\nEmployee: ${result.employeeName}`
      );
    } catch (error) {
      setMessage(
        error.message === "Network request failed"
          ? "Backend connect nahi ho raha. IP aur Wi-Fi check karo."
          : error.message || "QR scan failed."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Camera loading...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          QR scan ke liye camera permission chahiye.
        </Text>
        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VorldX QR Scanner</Text>

      <Text style={styles.label}>Employee ID</Text>
      <TextInput
        style={styles.input}
        value={employeeId}
        onChangeText={setEmployeeId}
        placeholder="Example: EMP-101"
        placeholderTextColor="#888"
        autoCapitalize="characters"
      />

      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={
          scanned || loading ? undefined : handleBarcodeScanned
        }
      />

      <Text style={styles.text}>{message}</Text>

      {scanned && (
        <Button
          title="Scan Again"
          onPress={() => {
            setScanned(false);
            setMessage("Latest office QR scan karo");
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#070e24",
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 18,
  },
  label: {
    color: "white",
    alignSelf: "stretch",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    color: "#111",
    padding: 12,
    borderRadius: 8,
    marginBottom: 18,
  },
  camera: {
    width: 280,
    height: 300,
    overflow: "hidden",
    borderRadius: 16,
  },
  text: {
    color: "white",
    marginVertical: 16,
    textAlign: "center",
  },
});

export default QRScan;
