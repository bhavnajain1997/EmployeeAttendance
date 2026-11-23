import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const AttendanceRecord = ({ navigate }) => {
  const [selectedMonth, setSelectedMonth] = useState('October 2026');

  // Month Attendance Logs data
  const attendanceLogs = [
    {
      id: 'ATT-1024',
      date: '24 Oct 2026',
      day: 'Saturday',
      inTime: '09:12 AM',
      outTime: '06:05 PM',
      totalHours: '8h 53m',
      status: 'Present',
    },
    {
      id: 'ATT-1023',
      date: '23 Oct 2026',
      day: 'Friday',
      inTime: '09:48 AM',
      outTime: '06:30 PM',
      totalHours: '8h 42m',
      status: 'Late',
    },
    {
      id: 'ATT-1022',
      date: '22 Oct 2026',
      day: 'Thursday',
      inTime: '09:05 AM',
      outTime: '06:10 PM',
      totalHours: '9h 05m',
      status: 'Present',
    },
    {
      id: 'ATT-1021',
      date: '21 Oct 2026',
      day: 'Wednesday',
      inTime: '--',
      outTime: '--',
      totalHours: '8h 00m',
      status: 'WFH',
    },
    {
      id: 'ATT-1020',
      date: '20 Oct 2026',
      day: 'Tuesday',
      inTime: '09:15 AM',
      outTime: '06:20 PM',
      totalHours: '9h 05m',
      status: 'Present',
    },
    {
      id: 'ATT-1019',
      date: '19 Oct 2026',
      day: 'Monday',
      inTime: '--',
      outTime: '--',
      totalHours: '0h 00m',
      status: 'Leave',
    },
    {
      id: 'ATT-1018',
      date: '17 Oct 2026',
      day: 'Saturday',
      inTime: '09:10 AM',
      outTime: '06:00 PM',
      totalHours: '8h 50m',
      status: 'Present',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* 1. Header Bar with Back Button */}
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
        <Text style={{ color: '#070e24', fontSize: 18, fontWeight: 'bold', letterSpacing: -0.5 }}>
          Attendance Logs
        </Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: '#ffffff' }}
        contentContainerStyle={{ padding: 16, paddingBottom: 35 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Month Selector & Summary Bar (Dark Blue Box) */}
        <View
          style={{
            backgroundColor: '#070e24',
            borderRadius: 14,
            padding: 16,
            borderWidth: 1,
            borderColor: '#1e293b',
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: '#1e293b',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <FontAwesome name="calendar" size={16} color="#38bdf8" />
              <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                {selectedMonth}
              </Text>
            </View>
            <Text style={{ color: '#94a3b8', fontSize: 12 }}>22 Working Days</Text>
          </View>

          {/* Quick Mini Stats inside Box */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingTop: 12,
            }}
          >
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Present</Text>
              <Text style={{ color: '#34d399', fontSize: 18, fontWeight: 'bold', marginTop: 2 }}>18</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Late</Text>
              <Text style={{ color: '#fbbf24', fontSize: 18, fontWeight: 'bold', marginTop: 2 }}>01</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>WFH</Text>
              <Text style={{ color: '#38bdf8', fontSize: 18, fontWeight: 'bold', marginTop: 2 }}>02</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Leaves</Text>
              <Text style={{ color: '#ef4444', fontSize: 18, fontWeight: 'bold', marginTop: 2 }}>01</Text>
            </View>
          </View>
        </View>

        {/* 3. Section Heading */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#070e24',
            marginBottom: 12,
            letterSpacing: -0.3,
          }}
        >
          Daily Logs History
        </Text>

        {/* 4. Logs List (Dark Blue Cards) */}
        <View style={{ gap: 12 }}>
          {attendanceLogs.map((item) => {
            const isLate = item.status === 'Late';
            const isWFH = item.status === 'WFH';
            const isLeave = item.status === 'Leave';
            const statusColor = isLate ? '#fbbf24' : isWFH ? '#38bdf8' : isLeave ? '#ef4444' : '#34d399';

            return (
              <View
                key={item.id}
                style={{
                  backgroundColor: '#070e24',
                  borderRadius: 14,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: '#1e293b',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.12,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                {/* Card Top: Date & Status Badge */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                  }}
                >
                  <View>
                    <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                      {item.date}
                    </Text>
                    <Text style={{ color: '#94a3b8', fontSize: 11, marginTop: 1 }}>
                      {item.day}
                    </Text>
                  </View>

                  <View
                    style={{
                      borderWidth: 1,
                      borderColor: statusColor,
                      paddingVertical: 3,
                      paddingHorizontal: 10,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: statusColor, fontSize: 11, fontWeight: 'bold' }}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                {/* Card Bottom: Punch Times & Logged Hours */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 10,
                    borderTopWidth: 1,
                    borderTopColor: '#1e293b',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View>
                      <Text style={{ color: '#64748b', fontSize: 10 }}>PUNCH IN</Text>
                      <Text style={{ color: '#cbd5e1', fontSize: 12, fontWeight: '600', marginTop: 1 }}>
                        {item.inTime}
                      </Text>
                    </View>

                    <Text style={{ color: '#334155', fontSize: 12 }}>|</Text>

                    <View>
                      <Text style={{ color: '#64748b', fontSize: 10 }}>PUNCH OUT</Text>
                      <Text style={{ color: '#cbd5e1', fontSize: 12, fontWeight: '600', marginTop: 1 }}>
                        {item.outTime}
                      </Text>
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ color: '#64748b', fontSize: 10 }}>LOGGED HOURS</Text>
                    <Text style={{ color: '#38bdf8', fontSize: 13, fontWeight: 'bold', marginTop: 1 }}>
                      {item.totalHours}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AttendanceRecord;