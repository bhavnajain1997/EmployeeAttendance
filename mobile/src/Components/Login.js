import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

const API_URL = 'http://192.168.29.25:5000';

const Login = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState('login');
  const [empId, setEmpId] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!empId.trim() || !password.trim()) {
      Alert.alert('Required', 'Please enter your Employee ID and Password.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: empId.trim().toUpperCase(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid Employee ID or password.');
      }

      if (onLoginSuccess) {
        onLoginSuccess(data.employee || data.user);
      }
    } catch (error) {
      Alert.alert(
        'Login Failed',
        error.message || 'Unable to connect to backend server.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterDemo = async () => {
    if (!empId.trim() || !name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Required', 'Please fill Employee ID, Name, Demo Email, and Password.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: empId.trim().toUpperCase(),
          name: name.trim(),
          email: email.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      Alert.alert(
        'Demo OTP Sent',
        'Simulated verification initiated. Enter demo OTP 123456 to verify.'
      );
      setOtp('123456');
      setMode('otp');
    } catch (error) {
      Alert.alert('Error', error.message || 'Could not initiate verification.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!empId.trim() || !otp.trim()) {
      Alert.alert('Required', 'Enter Employee ID and Demo OTP (123456).');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: empId.trim().toUpperCase(),
          otp: otp.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid demo OTP.');
      }

      Alert.alert('Verified', 'Account verified! You can now log in.');
      setMode('login');
    } catch (error) {
      Alert.alert('Verification Failed', error.message || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 32,
        backgroundColor: '#090d16',
      }}
    >
      <View
        style={{
          width: '100%',
          maxWidth: 450,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          borderRadius: 16,
          padding: 24,
          gap: 18,
          borderWidth: 1,
          borderColor: 'rgba(56, 189, 248, 0.25)',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 5,
        }}
      >
        <View>
          <Text
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: 22,
              color: '#ffffff',
              letterSpacing: 0.5,
            }}
          >
            VorldX Employee App
          </Text>
          <Text
            style={{
              textAlign: 'center',
              fontSize: 12,
              color: '#38bdf8',
              marginTop: 4,
            }}
          >
            {mode === 'login'
              ? 'Sign in with assigned Employee ID'
              : mode === 'register'
              ? 'First-Time Employee Account Setup'
              : 'Simulated OTP Verification (Demo: 123456)'}
          </Text>
        </View>

        {mode === 'login' && (
          <View style={{ flexDirection: 'column', gap: 14 }}>
            <View style={{ flexDirection: 'column', gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '500', color: '#cbd5e1' }}>
                Employee ID
              </Text>
              <TextInput
                value={empId}
                onChangeText={setEmpId}
                placeholder="e.g. EMP-102"
                placeholderTextColor="#64748b"
                autoCapitalize="characters"
                style={{
                  width: '100%',
                  backgroundColor: '#070e24',
                  borderWidth: 1,
                  borderColor: '#334155',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  color: '#ffffff',
                }}
              />
            </View>

            <View style={{ flexDirection: 'column', gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '500', color: '#cbd5e1' }}>
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter Password"
                placeholderTextColor="#64748b"
                secureTextEntry
                style={{
                  width: '100%',
                  backgroundColor: '#070e24',
                  borderWidth: 1,
                  borderColor: '#334155',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  color: '#ffffff',
                }}
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              disabled={loading}
              onPress={handleLogin}
              style={{
                width: '100%',
                marginTop: 6,
                paddingVertical: 12,
                borderRadius: 8,
                backgroundColor: '#0284c7',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                  Login
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setEmpId('EMP-102');
                setPassword('1234');
              }}
              style={{
                paddingVertical: 8,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#1e293b',
                backgroundColor: '#070e24',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#94a3b8', fontSize: 12 }}>
                Fill Demo Employee (EMP-102 / 1234)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode('register')}>
              <Text
                style={{
                  textAlign: 'center',
                  color: '#38bdf8',
                  fontSize: 13,
                  marginTop: 4,
                }}
              >
                First-time user? Register & Verify with Demo OTP
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {mode === 'register' && (
          <View style={{ flexDirection: 'column', gap: 12 }}>
            <TextInput
              value={empId}
              onChangeText={setEmpId}
              placeholder="Assigned Employee ID (e.g. EMP-105)"
              placeholderTextColor="#64748b"
              autoCapitalize="characters"
              style={{
                backgroundColor: '#070e24',
                borderWidth: 1,
                borderColor: '#334155',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff',
              }}
            />

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full Name (Sample)"
              placeholderTextColor="#64748b"
              style={{
                backgroundColor: '#070e24',
                borderWidth: 1,
                borderColor: '#334155',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff',
              }}
            />

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Demo Email (e.g. demo@vorldx.com)"
              placeholderTextColor="#64748b"
              autoCapitalize="none"
              style={{
                backgroundColor: '#070e24',
                borderWidth: 1,
                borderColor: '#334155',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff',
              }}
            />

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Create Password"
              placeholderTextColor="#64748b"
              secureTextEntry
              style={{
                backgroundColor: '#070e24',
                borderWidth: 1,
                borderColor: '#334155',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff',
              }}
            />

            <TouchableOpacity
              disabled={loading}
              onPress={handleRegisterDemo}
              style={{
                paddingVertical: 12,
                borderRadius: 8,
                backgroundColor: '#10b981',
                alignItems: 'center',
              }}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                  Send Demo OTP
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode('login')}>
              <Text style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {mode === 'otp' && (
          <View style={{ flexDirection: 'column', gap: 14 }}>
            <Text style={{ color: '#cbd5e1', fontSize: 13, textAlign: 'center' }}>
              Enter simulated OTP <Text style={{ color: '#38bdf8', fontWeight: 'bold' }}>123456</Text> for {empId}
            </Text>

            <TextInput
              value={otp}
              onChangeText={setOtp}
              placeholder="Enter 6-digit Demo OTP"
              placeholderTextColor="#64748b"
              keyboardType="number-pad"
              maxLength={6}
              style={{
                backgroundColor: '#070e24',
                borderWidth: 1,
                borderColor: '#38bdf8',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 12,
                fontSize: 18,
                fontWeight: 'bold',
                textAlign: 'center',
                letterSpacing: 6,
                color: '#ffffff',
              }}
            />

            <TouchableOpacity
              disabled={loading}
              onPress={handleVerifyOtp}
              style={{
                paddingVertical: 12,
                borderRadius: 8,
                backgroundColor: '#0284c7',
                alignItems: 'center',
              }}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                  Verify Account
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMode('login')}>
              <Text style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default Login;