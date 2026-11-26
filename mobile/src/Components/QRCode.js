import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import QRCodeSVG from 'react-native-qrcode-svg';
import { FontAwesome } from '@expo/vector-icons';

const API_URL = 'http://192.168.29.25:5000';
const QRCode = ({ navigate }) => {
  const [qrToken, setQrToken] = useState('');
  const [countdown, setCountdown] = useState(30);

  const fetchLiveQr = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/qr/current`);
      if (response.ok) {
        const data = await response.json();
        setQrToken(
          JSON.stringify({
            officeId: data.officeId || 'VORLDX-HQ-01',
            token: data.token,
            timestamp: Date.now(),
          })
        );
        setCountdown(data.expiresIn || 30);
        return;
      }
    } catch (error) {}

    setQrToken(
      JSON.stringify({
        officeId: 'VORLDX-HQ-01',
        token: 'VX_ATTN_' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        timestamp: Date.now(),
      })
    );
    setCountdown(30);
  }, []);

  useEffect(() => {
    fetchLiveQr();
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchLiveQr();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchLiveQr]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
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
          Office QR Kiosk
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
            elevation: 5,
          }}
        >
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

          <View
            style={{
              backgroundColor: '#ffffff',
              padding: 16,
              borderRadius: 18,
              borderWidth: 3,
              borderColor: '#38bdf8',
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

          <TouchableOpacity
            onPress={fetchLiveQr}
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
              Sync Token
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QRCode;