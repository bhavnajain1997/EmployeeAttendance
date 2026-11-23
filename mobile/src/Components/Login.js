import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

const Login = ({ onLoginSuccess }) => {
  const [empId, setEmpId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!empId.trim() || !password.trim()) {
      Alert.alert('Required', 'Please enter your Employee ID and Password');
      return;
    }
    if (onLoginSuccess) {
      onLoginSuccess({ empId, password });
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
        backgroundColor: '#090d16'
      }}
    >
      <View
        style={{
          width: '100%',
          maxWidth: 450,
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          borderRadius: 12,
          padding: 24,
          gap: 24,
          borderWidth: 1,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 5
        }}
      >
        <View>
          <Text
            style={{
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: 22,
              color: '#ffffff',
              letterSpacing: 0.5
            }}
          >
            Employee Attendance System
          </Text>
        </View>

        <View style={{ flexDirection: 'column', gap: 16 }}>
          {/* Employee ID */}
          <View style={{ flexDirection: 'column', gap: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: '#ffffff' }}>
              EmployeeID
            </Text>
            <TextInput
              value={empId}
              onChangeText={setEmpId}
              placeholder="Enter Your Employee ID"
              placeholderTextColor="#d1d5db"
              autoCapitalize="none"
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: '#ffffff',
                borderRadius: 4,
                paddingHorizontal: 10,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff'
              }}
            />
          </View>

          {/* Password */}
          <View style={{ flexDirection: 'column', gap: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: '500', color: '#ffffff' }}>
              Password
            </Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter Your Password"
              placeholderTextColor="#d1d5db"
              secureTextEntry
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: '#ffffff',
                borderRadius: 4,
                paddingHorizontal: 10,
                paddingVertical: 10,
                fontSize: 14,
                color: '#ffffff'
              }}
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLogin}
            style={{
              width: '100%',
              marginTop: 8,
              paddingVertical: 10,
              borderRadius: 4,
              borderWidth: 1,
              borderColor: '#ffffff',
              backgroundColor: 'transparent',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: '500' }}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Login;