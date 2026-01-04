import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

const LeaderboardScreen = () => {
  const [activeTab, setActiveTab] = useState('Global'); // Global, Vadodara, Friends
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Determine query based on tab
    let q;
    if (activeTab === 'Vadodara') {
       q = query(collection(db, "users"), orderBy("vadodaraScore", "desc"), limit(20));
    } else {
       q = query(collection(db, "users"), orderBy("totalTerritoryKm2", "desc"), limit(20));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userList = [];
      snapshot.forEach((doc) => {
        userList.push({ id: doc.id, ...doc.data() });
      });
      setUsers(userList);
    });

    return () => unsubscribe();
  }, [activeTab]);

  const renderItem = ({ item, index }) => (
    <View style={styles.row}>
      <Text style={styles.rank}>
        {index + 1}
        {index === 0 && activeTab === 'Vadodara' && " 👑"}
      </Text>
      <Text style={styles.username}>{item.username}</Text>
      <Text style={styles.score}>
        {activeTab === 'Vadodara' ? item.vadodaraScore : item.totalTerritoryKm2.toFixed(3)}
        {activeTab === 'Vadodara' ? ' pts' : ' km²'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Leaderboard</Text>

      <View style={styles.tabs}>
        {['Global', 'Vadodara', 'Friends'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tableHeader}>
        <Text style={styles.rankHeader}>Rank</Text>
        <Text style={styles.userHeader}>Runner</Text>
        <Text style={styles.scoreHeader}>Score</Text>
      </View>

      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#FF6B35'
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#FF6B35',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabText: {
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  tableHeader: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  rankHeader: { width: 60, fontWeight: 'bold', color: '#666' },
  userHeader: { flex: 1, fontWeight: 'bold', color: '#666' },
  scoreHeader: { width: 100, fontWeight: 'bold', color: '#666', textAlign: 'right' },
  row: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  rank: { width: 60, fontSize: 16, fontWeight: 'bold' },
  username: { flex: 1, fontSize: 16 },
  score: { width: 100, textAlign: 'right', fontWeight: 'bold', color: '#2E86AB' },
});

export default LeaderboardScreen;
