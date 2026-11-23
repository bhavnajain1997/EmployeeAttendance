import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const WfhHistory = ({ navigate }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');

  // Realistic UI Data (State ready for instant display)
  const historyList = [
    {
      id: 'WFH-8091',
      appliedOn: '24 Oct 2026',
      wfhDate: '28 Oct 2026',
      reason: 'Server maintenance and home fiber setup upgrade.',
      status: 'Pending',
      managerNote: 'Under review by Tech Lead',
    },
    {
      id: 'WFH-8042',
      appliedOn: '18 Oct 2026',
      wfhDate: '20 Oct 2026',
      reason: 'Doctor appointment scheduled post lunch.',
      status: 'Approved',
      managerNote: 'Approved. Ensure attendance on daily standup.',
    },
    {
      id: 'WFH-7910',
      appliedOn: '02 Oct 2026',
      wfhDate: '06 Oct 2026',
      reason: 'Personal work and transit delay.',
      status: 'Rejected',
      managerNote: 'Critical client demo scheduled in office.',
    },
    {
      id: 'WFH-7622',
      appliedOn: '15 Sep 2026',
      wfhDate: '18 Sep 2026',
      reason: 'Severe weather alert and waterlogging in area.',
      status: 'Approved',
      managerNote: 'Stay safe. Log active hours on portal.',
    },
  ];

  // Filtering
  const filteredList = historyList.filter((item) => {
    if (activeFilter === 'ALL') return true;
    return item.status.toUpperCase() === activeFilter;
  });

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
        <Text style={{ color: '#070e24', fontSize: 18, fontWeight: 'bold' }}>
          WFH Requests
        </Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: '#ffffff' }}
        contentContainerStyle={{ padding: 16, paddingBottom: 35 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Top Policy Status Box */}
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
                backgroundColor: '#34d399',
              }}
            />
            <Text style={{ color: '#ffffff', fontSize: 13, fontWeight: '600' }}>
              Policy: Eligible
            </Text>
          </View>
          <Text style={{ color: '#38bdf8', fontSize: 12, fontWeight: 'bold' }}>
            2/4 Left this month
          </Text>
        </View>

        {/* 3. Metric 4-Box Summary Grid */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            rowGap: 10,
            marginBottom: 18,
          }}
        >
          {/* Total */}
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
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>Applied</Text>
            <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#ffffff', marginTop: 2 }}>
              {historyList.length}
            </Text>
          </View>

          {/* Approved */}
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
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>Approved</Text>
            <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#34d399', marginTop: 2 }}>
              {historyList.filter((i) => i.status === 'Approved').length}
            </Text>
          </View>

          {/* Pending */}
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
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>Review</Text>
            <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#fbbf24', marginTop: 2 }}>
              {historyList.filter((i) => i.status === 'Pending').length}
            </Text>
          </View>

          {/* Rejected */}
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
            <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: '500' }}>Rejected</Text>
            <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#ef4444', marginTop: 2 }}>
              {historyList.filter((i) => i.status === 'Rejected').length}
            </Text>
          </View>
        </View>

        {/* 4. Filter Buttons */}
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

        {/* 5. Request Records List (Dark Blue Boxes) */}
        <View style={{ gap: 12 }}>
          {filteredList.map((item) => {
            const isApp = item.status === 'Approved';
            const isRej = item.status === 'Rejected';
            const badgeColor = isApp ? '#34d399' : isRej ? '#ef4444' : '#fbbf24';

            return (
              <View
                key={item.id}
                style={{
                  backgroundColor: '#070e24',
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: '#1e293b',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                {/* Top Row: ID & Status */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ color: '#38bdf8', fontSize: 12, fontWeight: 'bold' }}>
                    {item.id}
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
                    <Text style={{ color: badgeColor, fontSize: 11, fontWeight: '700' }}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                {/* Dates */}
                <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: 'bold' }}>
                  Target Date: {item.wfhDate}
                </Text>
                <Text style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>
                  Applied: {item.appliedOn}
                </Text>

                {/* Reason */}
                <Text
                  style={{
                    color: '#cbd5e1',
                    fontSize: 12,
                    marginTop: 8,
                    lineHeight: 18,
                  }}
                >
                  <Text style={{ fontWeight: 'bold', color: '#94a3b8' }}>Reason: </Text>
                  {item.reason}
                </Text>

                {/* Manager Remark */}
                <View
                  style={{
                    marginTop: 10,
                    backgroundColor: '#0c1533',
                    padding: 8,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: '#1e293b',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <FontAwesome name="commenting-o" size={12} color="#94a3b8" />
                  <Text style={{ color: '#94a3b8', fontSize: 11, flex: 1 }}>
                    <Text style={{ fontWeight: 'bold', color: '#e2e8f0' }}>Note: </Text>
                    {item.managerNote}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WfhHistory;