import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const RunControls = ({ isRunning, onStart, onPause, onResume, onEnd }) => {
  if (!isRunning) {
    return (
      <TouchableOpacity style={styles.startButton} onPress={onStart}>
        <Text style={styles.buttonText}>START RUN</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.row}>
      <TouchableOpacity style={[styles.button, styles.pauseButton]} onPress={onPause}>
        <Text style={styles.buttonText}>PAUSE</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.endButton]} onPress={onEnd}>
        <Text style={styles.buttonText}>END</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  startButton: {
    backgroundColor: '#FF6B35',
    padding: 20,
    borderRadius: 50,
    alignItems: 'center',
    width: 200,
    alignSelf: 'center',
    marginBottom: 30,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingBottom: 30,
  },
  button: {
    padding: 15,
    borderRadius: 30,
    width: 120,
    alignItems: 'center',
  },
  pauseButton: {
    backgroundColor: '#FECB2E',
  },
  endButton: {
    backgroundColor: '#FF3535',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default RunControls;
