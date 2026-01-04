import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LiveStats = ({ distanceKm, pace, duration }) => {
  return (
    <View style={styles.container}>
      <View style={styles.statBox}>
        <Text style={styles.label}>Distance</Text>
        <Text style={styles.value}>{distanceKm.toFixed(2)} km</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.label}>Pace</Text>
        <Text style={styles.value}>{pace}</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.label}>Time</Text>
        <Text style={styles.value}>{duration}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 10,
    margin: 10,
  },
  statBox: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#666',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
});

export default LiveStats;
