import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const API_URL = 'http://192.168.29.25:5000';
const WfhHistory = ({ navigate, user }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wfhDate, setWfhDate] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const employeeId = user?.employeeId || 'EMP-102';
  const employeeName = user?.name || 'Rohan Verma (Sample)';
  const isEligible = user?.wfhEligible !== false;

  const fetchWfhRequests = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/wfh`);
      if (response.ok) {
        const data = await response.json();
        const myRequests = Array.isArray(data)
          ? data.filter(
              (item) =>
                (item.employeeId || '').toUpperCase() ===
                employeeId.toUpperCase()
            )
          : [];
        setRequests(myRequests);
      }
    } catch (error) {
      Alert.alert('Connection Error', 'Unable to sync WFH requests with server.');
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => {
    fetchWfhRequests();
  }, [fetchWfhRequests]);

  const handleSubmitWfh = async () => {
    if (!wfhDate.trim() || !reason.trim()) {
      Alert.alert('Required', 'Please enter target date (YYYY-MM-DD) and reason.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/api/wfh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId,
          employeeName,
          designation: user?.designation || 'Associate',
          date: wfhDate.trim(),
          reason: reason.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit WFH request.');
      }

      setWfhDate('');
      setReason('');
      setIsModalOpen(false);
      await fetchWfhRequests();
      Alert.alert('Submitted', 'WFH request sent to HR for approval.');
    } catch (error) {
      Alert.alert('Error', error.message || 'Could not submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredList = requests.filter((item) => {
    if (activeFilter === 'ALL') return true;
    return (item.status || '').toUpperCase() === activeFilter;
  });

  const approvedCount = requests.filter(
    (i) => (i.status || '').toLowerCase() === 'approved'
  ).length;
  const pendingCount = requests.filter(
    (i) => (i.status || '').toLowerCase() === 'pending'
  ).length;
  const rejectedCount = requests.filter(
    (i) => (i.status || '').toLowerCase() === 'rejected'
  ).length;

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
        <Text style={{ color: '#070e24', fontSize: 18, fontWeight: 'bold' }}>
          WFH Requests
        </Text>
        <TouchableOpacity
          onPress={() => setIsModalOpen(true)}
          disabled={!isEligible}
          style={{
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 8,
            backgroundColor: isEligible ? '#0284c7' : '#94a3b8',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <FontAwesome name="plus" size={12} color="#ffffff" />
          <Text style={{ color: '#ffffff', fontSize: 12, fontWeight: 'bold' }}>
            Apply
          </Text>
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
            padding: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
            borderWidth: 1,
            borderColor: '#1e293b',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: isEligible ? '#34d399' : '#ef4444',
              }}
            />
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '600' }}>
              Policy: {isEligible ? 'Eligible' : 'Office Only'}
            </Text>
          </View>
          <Text style={{ color: '#38bdf8', fontSize: 12, fontWeight: 'bold' }}>
            {Math.max(0, 4 - approvedCount)}/4 Left this month
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            rowGap: 10,
            marginBottom: 18,
          }}
        >
          <View
            style={{
              backgroundColor: '#070e24',
              width: '48%',
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#1e293b',
            }}
          >
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>
              Applied
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#ffffff',
                marginTop: 2,
              }}
            >
              {requests.length}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: '#070e24',
              width: '48%',
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#1e293b',
            }}
          >
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>
              Approved
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#34d399',
                marginTop: 2,
              }}
            >
              {approvedCount}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: '#070e24',
              width: '48%',
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#1e293b',
            }}
          >
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>
              Pending
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#fbbf24',
                marginTop: 2,
              }}
            >
              {pendingCount}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: '#070e24',
              width: '48%',
              padding: 12,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#1e293b',
            }}
          >
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>
              Rejected
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#ef4444',
                marginTop: 2,
              }}
            >
              {rejectedCount}
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, marginBottom: 16 }}
        >
          {['ALL', 'APPROVED', 'PENDING', 'REJECTED'].map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={{
                  paddingVertical: 7,
                  paddingHorizontal: 14,
                  borderRadius: 8,
                  backgroundColor: isSelected ? '#070e24' : '#f1f5f9',
                  borderWidth: 1,
                  borderColor: isSelected ? '#070e24' : '#cbd5e1',
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '700',
                    color: isSelected ? '#ffffff' : '#64748b',
                  }}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {loading ? (
          <ActivityIndicator size="large" color="#070e24" style={{ marginTop: 24 }} />
        ) : filteredList.length === 0 ? (
          <Text style={{ color: '#64748b', textAlign: 'center', marginTop: 24 }}>
            No WFH requests found. Tap Apply to submit a new request.
          </Text>
        ) : (
          <View style={{ gap: 12 }}>
            {filteredList.map((item, idx) => {
              const status = item.status || 'Pending';
              const isApp = status === 'Approved';
              const isRej = status === 'Rejected';
              const badgeColor = isApp
                ? '#34d399'
                : isRej
                ? '#ef4444'
                : '#fbbf24';

              return (
                <View
                  key={item._id || idx}
                  style={{
                    backgroundColor: '#070e24',
                    borderRadius: 16,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: '#1e293b',
                    elevation: 3,
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: '#38bdf8',
                        fontSize: 12,
                        fontWeight: 'bold',
                      }}
                    >
                      {item.employeeId}
                    </Text>
                    <View
                      style={{
                        borderWidth: 1,
                        borderColor: badgeColor,
                        paddingVertical: 2,
                        paddingHorizontal: 8,
                        borderRadius: 6,
                      }}
                    >
                      <Text
                        style={{
                          color: badgeColor,
                          fontSize: 11,
                          fontWeight: '700',
                        }}
                      >
                        {status}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={{
                      color: '#ffffff',
                      fontSize: 15,
                      fontWeight: 'bold',
                    }}
                  >
                    Target Date: {item.date}
                  </Text>

                  <Text
                    style={{
                      color: '#cbd5e1',
                      fontSize: 12,
                      marginTop: 8,
                      lineHeight: 18,
                    }}
                  >
                    <Text style={{ fontWeight: 'bold', color: '#94a3b8' }}>
                      Reason:{' '}
                    </Text>
                    {item.reason}
                  </Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Modal
        visible={isModalOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalOpen(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.6)',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: '#070e24',
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: '#1e293b',
              gap: 14,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#ffffff', fontSize: 17, fontWeight: 'bold' }}>
                Apply for WFH
              </Text>
              <TouchableOpacity onPress={() => setIsModalOpen(false)}>
                <FontAwesome name="times" size={18} color="#94a3b8" />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ color: '#cbd5e1', fontSize: 12 }}>
                WFH Date (YYYY-MM-DD)
              </Text>
              <TextInput
                value={wfhDate}
                onChangeText={setWfhDate}
                placeholder="e.g. 2026-11-28"
                placeholderTextColor="#64748b"
                style={{
                  backgroundColor: '#0f172a',
                  borderWidth: 1,
                  borderColor: '#334155',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  color: '#ffffff',
                }}
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ color: '#cbd5e1', fontSize: 12 }}>Reason</Text>
              <TextInput
                value={reason}
                onChangeText={setReason}
                placeholder="Enter reason for WFH request..."
                placeholderTextColor="#64748b"
                multiline
                numberOfLines={3}
                style={{
                  backgroundColor: '#0f172a',
                  borderWidth: 1,
                  borderColor: '#334155',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  color: '#ffffff',
                  textAlignVertical: 'top',
                }}
              />
            </View>

            <TouchableOpacity
              disabled={submitting}
              onPress={handleSubmitWfh}
              style={{
                backgroundColor: '#10b981',
                paddingVertical: 12,
                borderRadius: 8,
                alignItems: 'center',
                marginTop: 4,
              }}
            >
              {submitting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>
                  Submit WFH Request
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default WfhHistory;