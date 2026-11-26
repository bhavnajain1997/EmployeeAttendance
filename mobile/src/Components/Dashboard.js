import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const API_URL = 'http://192.168.29.25:5000';

const getTodayIST = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const Dashboard = ({ navigate, user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [todayStatus, setTodayStatus] = useState('Not Checked In');
  const [stats, setStats] = useState({
    totalLogs: 0,
    presentDays: 0,
    lateArrivals: 0,
    wfhPending: 0,
  });

  const employeeId = user?.employeeId || 'EMP-102';
  const employeeName = user?.name || 'Rohan Verma (Sample)';
  const designation = user?.designation || 'Software Engineer';
  const initials = employeeName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const fetchEmployeeStats = useCallback(async () => {
    try {
      const [attRes, wfhRes] = await Promise.all([
        fetch(`${API_URL}/api/attendance`),
        fetch(`${API_URL}/api/wfh`),
      ]);

      const attData = attRes.ok ? await attRes.json() : [];
      const wfhData = wfhRes.ok ? await wfhRes.json() : [];

      const myAtt = Array.isArray(attData)
        ? attData.filter(
            (r) => (r.employeeId || '').toUpperCase() === employeeId.toUpperCase()
          )
        : [];

      const myWfh = Array.isArray(wfhData)
        ? wfhData.filter(
            (w) => (w.employeeId || '').toUpperCase() === employeeId.toUpperCase()
          )
        : [];

      const today = getTodayIST();
      const todayRec = myAtt.find((r) => r.date === today);

      if (todayRec) {
        if (todayRec.checkOut) {
          setTodayStatus(`Checked Out (${todayRec.status})`);
        } else {
          setTodayStatus(`Checked In (${todayRec.status})`);
        }
      } else {
        setTodayStatus('Not Checked In');
      }

      const presentCount = myAtt.filter((r) =>
        ['present', 'late', 'wfh'].includes((r.status || '').toLowerCase())
      ).length;

      const lateCount = myAtt.filter(
        (r) => (r.status || '').toLowerCase() === 'late'
      ).length;

      const pendingWfhCount = myWfh.filter(
        (w) => (w.status || '').toLowerCase() === 'pending'
      ).length;

      setStats({
        totalLogs: myAtt.length,
        presentDays: presentCount,
        lateArrivals: lateCount,
        wfhPending: pendingWfhCount,
      });
    } catch (error) {
      setTodayStatus('Offline Mode');
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => {
    fetchEmployeeStats();
  }, [fetchEmployeeStats]);

  const handleNav = (route) => {
    setIsSidebarOpen(false);
    if (navigate) navigate(route);
  };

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
          onPress={() => setIsSidebarOpen(true)}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: '#070e24',
          }}
          activeOpacity={0.7}
        >
          <FontAwesome name="bars" size={18} color="#ffffff" />
        </TouchableOpacity>
        <Text
          style={{
            color: '#070e24',
            fontSize: 20,
            fontWeight: 'bold',
            letterSpacing: -0.5,
          }}
        >
          Dashboard
        </Text>
        <TouchableOpacity
          onPress={fetchEmployeeStats}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: '#f1f5f9',
          }}
          activeOpacity={0.7}
        >
          <FontAwesome name="refresh" size={16} color="#070e24" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: '#ffffff' }}
        contentContainerStyle={{ padding: 16, paddingBottom: 35 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            backgroundColor: '#070e24',
            borderRadius: 14,
            padding: 16,
            borderWidth: 1,
            borderColor: '#1e293b',
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.15,
            shadowRadius: 5,
            elevation: 3,
            gap: 8,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 4,
              borderBottomWidth: 1,
              borderBottomColor: '#1e293b',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FontAwesome name="id-badge" size={14} color="#94a3b8" />
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>
                Employee ID:
              </Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>
              {employeeId}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 4,
              borderBottomWidth: 1,
              borderBottomColor: '#1e293b',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FontAwesome name="user" size={14} color="#94a3b8" />
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>
                Name:
              </Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>
              {employeeName}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 4,
              borderBottomWidth: 1,
              borderBottomColor: '#1e293b',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FontAwesome name="briefcase" size={14} color="#94a3b8" />
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>
                Designation:
              </Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>
              {designation}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 4,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FontAwesome name="calendar-o" size={14} color="#94a3b8" />
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>
                Date:
              </Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>
              {formattedDate}
            </Text>
          </View>
        </View>

        <View
          style={{
            backgroundColor: '#070e24',
            borderRadius: 16,
            padding: 18,
            borderWidth: 1,
            borderColor: '#1e293b',
            alignItems: 'center',
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 4,
          }}
        >
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>
            Today's Attendance
          </Text>
          <Text
            style={{
              color: '#38bdf8',
              fontSize: 12,
              fontWeight: '600',
              marginTop: 4,
              marginBottom: 14,
            }}
          >
            Status: {todayStatus}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#10b981',
              width: '100%',
              paddingVertical: 13,
              borderRadius: 10,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 10,
            }}
            onPress={() => handleNav('/qrscan')}
            activeOpacity={0.8}
          >
            <FontAwesome name="qrcode" size={18} color="#ffffff" />
            <Text style={{ color: '#ffffff', fontSize: 14, fontWeight: 'bold' }}>
              Scan Office QR Code
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#070e24',
            marginBottom: 12,
            letterSpacing: -0.3,
          }}
        >
          My Attendance Overview
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#070e24" style={{ marginVertical: 20 }} />
        ) : (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 12,
            }}
          >
            <View
              style={{
                backgroundColor: '#070e24',
                width: '48%',
                minHeight: 110,
                borderRadius: 16,
                padding: 16,
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#1e293b',
                elevation: 3,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>
                  Total Logs
                </Text>
                <FontAwesome name="calendar-check-o" size={16} color="#94a3b8" />
              </View>
              <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#ffffff' }}>
                {stats.totalLogs}
              </Text>
            </View>

            <View
              style={{
                backgroundColor: '#070e24',
                width: '48%',
                minHeight: 110,
                borderRadius: 16,
                padding: 16,
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#1e293b',
                elevation: 3,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>
                  Present Days
                </Text>
                <FontAwesome name="check-circle" size={16} color="#34d399" />
              </View>
              <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#34d399' }}>
                {stats.presentDays}
              </Text>
            </View>

            <View
              style={{
                backgroundColor: '#070e24',
                width: '48%',
                minHeight: 110,
                borderRadius: 16,
                padding: 16,
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#1e293b',
                elevation: 3,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>
                  Late Arrivals
                </Text>
                <FontAwesome name="clock-o" size={16} color="#fbbf24" />
              </View>
              <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#fbbf24' }}>
                {stats.lateArrivals}
              </Text>
            </View>

            <View
              style={{
                backgroundColor: '#070e24',
                width: '48%',
                minHeight: 110,
                borderRadius: 16,
                padding: 16,
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#1e293b',
                elevation: 3,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>
                  WFH Pending
                </Text>
                <FontAwesome name="home" size={16} color="#22d3ee" />
              </View>
              <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#22d3ee' }}>
                {stats.wfhPending}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={isSidebarOpen}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setIsSidebarOpen(false)}
      >
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <Pressable
            style={{ flex: 1 }}
            onPress={() => setIsSidebarOpen(false)}
          />

          <View
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '78%',
              backgroundColor: '#070e24',
              padding: 20,
              borderRightWidth: 1,
              borderRightColor: '#1e293b',
              justifyContent: 'space-between',
            }}
          >
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#1e293b',
                }}
              >
                <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: 'bold' }}>
                  VorldX Menu
                </Text>
                <TouchableOpacity onPress={() => setIsSidebarOpen(false)}>
                  <FontAwesome name="times" size={20} color="#94a3b8" />
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 18,
                  paddingBottom: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#1e293b',
                }}
              >
                <View
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 21,
                    backgroundColor: '#38bdf8',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: '#070e24', fontWeight: 'bold', fontSize: 15 }}>
                    {initials || 'VX'}
                  </Text>
                </View>
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: '600' }}>
                    {employeeName}
                  </Text>
                  <Text style={{ color: '#94a3b8', fontSize: 12 }}>{employeeId}</Text>
                </View>
              </View>

              <View style={{ gap: 8 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                    backgroundColor: '#1e293b',
                  }}
                  onPress={() => handleNav('/dashboard')}
                >
                  <FontAwesome name="th-large" size={16} color="#38bdf8" style={{ width: 20 }} />
                  <Text style={{ color: '#38bdf8', fontSize: 15, fontWeight: '600' }}>
                    Dashboard
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                  }}
                  onPress={() => handleNav('/qrscan')}
                >
                  <FontAwesome name="qrcode" size={18} color="#94a3b8" style={{ width: 20 }} />
                  <Text style={{ color: '#94a3b8', fontSize: 15, fontWeight: '500' }}>
                    Scan QR Attendance
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                  }}
                  onPress={() => handleNav('/wfhrequests')}
                >
                  <FontAwesome name="laptop" size={16} color="#94a3b8" style={{ width: 20 }} />
                  <Text style={{ color: '#94a3b8', fontSize: 15, fontWeight: '500' }}>
                    WFH Requests
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                  }}
                  onPress={() => handleNav('/attendancerecord')}
                >
                  <FontAwesome name="calendar" size={16} color="#94a3b8" style={{ width: 20 }} />
                  <Text style={{ color: '#94a3b8', fontSize: 15, fontWeight: '500' }}>
                    Attendance Records
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                borderTopWidth: 1,
                borderTopColor: '#1e293b',
                paddingTop: 16,
              }}
              onPress={() => {
                setIsSidebarOpen(false);
                if (onLogout) onLogout();
                else handleNav('/');
              }}
            >
              <FontAwesome name="sign-out" size={18} color="#ef4444" style={{ width: 20 }} />
              <Text style={{ color: '#ef4444', fontSize: 15, fontWeight: '600' }}>
                Logout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Dashboard;