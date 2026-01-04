import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TerritoryLegend = () => {
  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <View style={[styles.colorBox, { backgroundColor: '#FF6B35' }]} />
        <Text style={styles.text}>Yours</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.colorBox, { backgroundColor: '#2E86AB' }]} />
        <Text style={styles.text}>Others</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  colorBox: {
    width: 15,
    height: 15,
    marginRight: 8,
    borderRadius: 3,
  },
  text: {
    color: '#fff',
    fontSize: 12,
  },
});

export default TerritoryLegend;
