import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Pressable,
} from 'react-native';
import { FontAwesome5, FontAwesome } from '@expo/vector-icons';

const Dashboard = ({ navigate }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleNav = (route) => {
    setIsSidebarOpen(false);
    if (navigate) navigate(route);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* 1. Header Bar */}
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
        <Text style={{ color: '#070e24', fontSize: 20, fontWeight: 'bold', letterSpacing: -0.5 }}>
          Dashboard
        </Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: '#ffffff' }}
        contentContainerStyle={{ padding: 16, paddingBottom: 35 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Employee Info Blue Box */}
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
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>Employee ID:</Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>VX-101</Text>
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
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>Name:</Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>Rahul Sharma</Text>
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
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>Designation:</Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>Software Engineer</Text>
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
              <Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: '500' }}>Date:</Text>
            </View>
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '700' }}>{formattedDate}</Text>
          </View>
        </View>

        {/* 3. Punch Action Blue Box */}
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
          <Text style={{ color: '#94a3b8', fontSize: 12, marginTop: 4, marginBottom: 14 }}>
            Punch In / Out using Office QR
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
            onPress={() => handleNav('/qrcode')}
            activeOpacity={0.8}
          >
            <FontAwesome name="qrcode" size={18} color="#ffffff" />
            <Text style={{ color: '#ffffff', fontSize: 14, fontWeight: 'bold' }}>
              Scan QR Code
            </Text>
          </TouchableOpacity>
        </View>

        {/* 4. Section Title */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#070e24',
            marginBottom: 12,
            letterSpacing: -0.3,
          }}
        >
          My Monthly Overview
        </Text>

        {/* 5. 4 Metric Blue Boxes with Icons */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            rowGap: 12,
          }}
        >
          {/* Box 1: Working Days */}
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
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>Working Days</Text>
              <FontAwesome name="calendar-check-o" size={16} color="#94a3b8" />
            </View>
            <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#ffffff' }}>22</Text>
          </View>

          {/* Box 2: Present Days */}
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
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>Present Days</Text>
              <FontAwesome name="check-circle" size={16} color="#34d399" />
            </View>
            <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#34d399' }}>18</Text>
          </View>

          {/* Box 3: Late Arrivals */}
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
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>Late Arrivals</Text>
              <FontAwesome name="clock-o" size={16} color="#fbbf24" />
            </View>
            <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#fbbf24' }}>1</Text>
          </View>

          {/* Box 4: WFH Pending */}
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
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#94a3b8' }}>WFH Pending</Text>
              <FontAwesome name="home" size={16} color="#22d3ee" />
            </View>
            <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#22d3ee' }}>1</Text>
          </View>
        </View>
      </ScrollView>

      {/* 6. Mobile Slide-out Drawer with FontAwesome Icons */}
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
              {/* Drawer Header */}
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
                <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: 'bold' }}>Navigation</Text>
                <TouchableOpacity onPress={() => setIsSidebarOpen(false)}>
                  <FontAwesome name="times" size={20} color="#94a3b8" />
                </TouchableOpacity>
              </View>

              {/* Employee Avatar */}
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
                  <Text style={{ color: '#070e24', fontWeight: 'bold', fontSize: 15 }}>RS</Text>
                </View>
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: '600' }}>
                    Rahul Sharma
                  </Text>
                  <Text style={{ color: '#94a3b8', fontSize: 12 }}>VX-101</Text>
                </View>
              </View>

              {/* Drawer Menu Links */}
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
                  onPress={() => handleNav('/qrcode')}
                >
                  <FontAwesome name="qrcode" size={18} color="#94a3b8" style={{ width: 20 }} />
                  <Text style={{ color: '#94a3b8', fontSize: 15, fontWeight: '500' }}>
                    QR Attendance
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

            {/* Logout */}
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                borderTopWidth: 1,
                borderTopColor: '#1e293b',
                paddingTop: 16,
              }}
              onPress={() => handleNav('/')}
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