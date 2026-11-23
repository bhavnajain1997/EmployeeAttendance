import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import QRCodeSVG from 'react-native-qrcode-svg';
import { FontAwesome5, FontAwesome } from '@expo/vector-icons';

const QRCode = ({ navigate }) => {
  const [qrToken, setQrToken] = useState('');
  const [countdown, setCountdown] = useState(30);

  // Dynamic token generation logic preserved
  const generateNewToken = () => {
    const payload = {
      officeId: 'VORLDX_HQ_01',
      token: 'VX_ATTN_' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      timestamp: Date.now(),
    };
    setQrToken(JSON.stringify(payload));
    setCountdown(30);
  };

  useEffect(() => {
    generateNewToken();
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          generateNewToken();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* 1. Header with Back Button */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 14,
          backgroundColor: '#ffffff',
          borderBottomWidth: 1,
          borderBottomColor: '#e2e8f0',
        }}
      >
        <TouchableOpacity
          onPress={() => navigate && navigate('/dashboard')}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: '#070e24',
          }}
          activeOpacity={0.7}
        >
          <FontAwesome name="arrow-left" size={16} color="#ffffff" />
        </TouchableOpacity>
        <Text style={{ color: '#070e24', fontSize: 20, fontWeight: 'bold', letterSpacing: -0.5 }}>
          QR Attendance
        </Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: '#ffffff' }}
        contentContainerStyle={{
          padding: 16,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '85%',
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Main Dark Blue Box */}
        <View
          style={{
            width: '100%',
            maxWidth: 380,
            backgroundColor: '#070e24',
            borderRadius: 24,
            padding: 24,
            borderWidth: 1,
            borderColor: '#1e293b',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          {/* QR Icon Badge */}
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              backgroundColor: '#0c1b42',
              borderWidth: 1,
              borderColor: '#38bdf8',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <FontAwesome name="qrcode" size={24} color="#38bdf8" />
          </View>

          <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#ffffff', letterSpacing: -0.5 }}>
            VorldX Office Kiosk
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: '#94a3b8',
              textAlign: 'center',
              marginTop: 6,
              marginBottom: 20,
              lineHeight: 18,
            }}
          >
            Scan this dynamic screen with VorldX Employee App to punch attendance.
          </Text>

          {/* White Card holding the QR */}
          <View
            style={{
              backgroundColor: '#ffffff',
              padding: 16,
              borderRadius: 18,
              borderWidth: 3,
              borderColor: '#38bdf8',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
              marginBottom: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {qrToken ? (
              <QRCodeSVG
                value={qrToken}
                size={200}
                backgroundColor="#ffffff"
                color="#000000"
              />
            ) : (
              <View style={{ width: 200, height: 200, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ color: '#64748b', fontSize: 12 }}>Generating Token...</Text>
              </View>
            )}
          </View>

          {/* Live Refresh Counter */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#38bdf8',
              }}
            />
            <Text style={{ color: '#cbd5e1', fontSize: 13, fontWeight: '500' }}>
              Token refreshes in:{' '}
              <Text style={{ color: '#38bdf8', fontWeight: 'bold', fontSize: 14 }}>
                {countdown}s
              </Text>
            </Text>
          </View>

          {/* Force Refresh Button */}
          <TouchableOpacity
            onPress={generateNewToken}
            style={{
              width: '100%',
              backgroundColor: '#38bdf8',
              paddingVertical: 13,
              borderRadius: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
            activeOpacity={0.8}
          >
            <FontAwesome name="refresh" size={14} color="#070e24" />
            <Text style={{ color: '#070e24', fontSize: 14, fontWeight: 'bold' }}>
              Force Rotate Token
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QRCode;