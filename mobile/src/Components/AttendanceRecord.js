import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const API_URL = 'http://192.168.29.25:5000';

const AttendanceRecord = ({ navigate, user }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const employeeId = user?.employeeId || 'EMP-102';

  useEffect(() => {
    const fetchEmployeeAttendance = async () => {
      try {
        setError('');
        const response = await fetch(`${API_URL}/api/attendance`);

        if (!response.ok) {
          throw new Error('Failed to load attendance history.');
        }

        const data = await response.json();
        const myRecords = Array.isArray(data)
          ? data.filter(
              (item) =>
                (item.employeeId || '').toUpperCase() ===
                employeeId.toUpperCase()
            )
          : [];

        setRecords(myRecords);
      } catch (err) {
        setError('Unable to reach server. Check PC IP address and port 5000.');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeAttendance();
  }, [employeeId]);

  const stats = useMemo(() => {
    let present = 0;
    let late = 0;
    let wfh = 0;
    let absent = 0;

    records.forEach((item) => {
      const st = (item.status || '').toLowerCase();
      if (st === 'present') present++;
      else if (st === 'late') late++;
      else if (st === 'wfh') wfh++;
      else if (st === 'absent' || st === 'leave') absent++;
    });

    const total = records.length;
    const attended = present + late + wfh;
    const percentage = total > 0 ? Math.round((attended / total) * 100) : 0;

    return { present, late, wfh, absent, total, percentage };
  }, [records]);

  const formatTime = (rawTime) => {
    if (!rawTime) return '--';
    const d = new Date(rawTime);
    if (Number.isNaN(d.getTime())) return String(rawTime);
    return d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getLoggedHours = (checkIn, checkOut, status) => {
    if ((status || '').toLowerCase() === 'wfh') return '8h 00m';
    if (!checkIn || !checkOut) return '0h 00m';

    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) return '0h 00m';

    const mins = Math.floor((end - start) / 60000);
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return `${hrs}h ${String(rem).padStart(2, '0')}m`;
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return { date: '--', day: '' };
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return { date: dateStr, day: '' };
    return {
      date: d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      day: d.toLocaleDateString('en-US', { weekday: 'long' }),
    };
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
        <Text
          style={{
            color: '#070e24',
            fontSize: 18,
            fontWeight: 'bold',
            letterSpacing: -0.5,
          }}
        >
          Attendance Logs
        </Text>
        <View style={{ width: 38 }} />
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
              <Text
                style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}
              >
                {employeeId} Summary
              </Text>
            </View>
            <Text style={{ color: '#38bdf8', fontSize: 12, fontWeight: 'bold' }}>
              {stats.percentage}% Attendance
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingTop: 12,
            }}
          >
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Present</Text>
              <Text
                style={{
                  color: '#34d399',
                  fontSize: 18,
                  fontWeight: 'bold',
                  marginTop: 2,
                }}
              >
                {String(stats.present).padStart(2, '0')}
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Late</Text>
              <Text
                style={{
                  color: '#fbbf24',
                  fontSize: 18,
                  fontWeight: 'bold',
                  marginTop: 2,
                }}
              >
                {String(stats.late).padStart(2, '0')}
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>WFH</Text>
              <Text
                style={{
                  color: '#38bdf8',
                  fontSize: 18,
                  fontWeight: 'bold',
                  marginTop: 2,
                }}
              >
                {String(stats.wfh).padStart(2, '0')}
              </Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: '#94a3b8', fontSize: 11 }}>Absent</Text>
              <Text
                style={{
                  color: '#ef4444',
                  fontSize: 18,
                  fontWeight: 'bold',
                  marginTop: 2,
                }}
              >
                {String(stats.absent).padStart(2, '0')}
              </Text>
            </View>
          </View>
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
          Daily Logs History
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#070e24"
            style={{ marginTop: 30 }}
          />
        ) : error ? (
          <Text style={{ color: '#ef4444', textAlign: 'center', marginTop: 20 }}>
            {error}
          </Text>
        ) : records.length === 0 ? (
          <Text style={{ color: '#64748b', textAlign: 'center', marginTop: 20 }}>
            No attendance records found for {employeeId}.
          </Text>
        ) : (
          <View style={{ gap: 12 }}>
            {records.map((item, idx) => {
              const status = item.status || 'Present';
              const isLate = status.toLowerCase() === 'late';
              const isWFH = status.toLowerCase() === 'wfh';
              const isAbsent =
                status.toLowerCase() === 'absent' ||
                status.toLowerCase() === 'leave';

              const statusColor = isLate
                ? '#fbbf24'
                : isWFH
                ? '#38bdf8'
                : isAbsent
                ? '#ef4444'
                : '#34d399';

              const { date, day } = formatDisplayDate(item.date);

              return (
                <View
                  key={item._id || idx}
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
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}
                  >
                    <View>
                      <Text
                        style={{
                          color: '#ffffff',
                          fontSize: 15,
                          fontWeight: 'bold',
                        }}
                      >
                        {date}
                      </Text>
                      <Text
                        style={{ color: '#94a3b8', fontSize: 11, marginTop: 1 }}
                      >
                        {day}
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
                      <Text
                        style={{
                          color: statusColor,
                          fontSize: 11,
                          fontWeight: 'bold',
                        }}
                      >
                        {status}
                      </Text>
                    </View>
                  </View>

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
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <View>
                        <Text style={{ color: '#64748b', fontSize: 10 }}>
                          PUNCH IN
                        </Text>
                        <Text
                          style={{
                            color: '#cbd5e1',
                            fontSize: 12,
                            fontWeight: '600',
                            marginTop: 1,
                          }}
                        >
                          {formatTime(item.checkIn)}
                        </Text>
                      </View>

                      <Text style={{ color: '#334155', fontSize: 12 }}>|</Text>

                      <View>
                        <Text style={{ color: '#64748b', fontSize: 10 }}>
                          PUNCH OUT
                        </Text>
                        <Text
                          style={{
                            color: '#cbd5e1',
                            fontSize: 12,
                            fontWeight: '600',
                            marginTop: 1,
                          }}
                        >
                          {formatTime(item.checkOut)}
                        </Text>
                      </View>
                    </View>

                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={{ color: '#64748b', fontSize: 10 }}>
                        LOGGED HOURS
                      </Text>
                      <Text
                        style={{
                          color: '#38bdf8',
                          fontSize: 13,
                          fontWeight: 'bold',
                          marginTop: 1,
                        }}
                      >
                        {getLoggedHours(item.checkIn, item.checkOut, status)}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AttendanceRecord;