import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './Style';

const Tutorial = ({ onClose }) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.tutorialContainer}>
        <Text style={styles.tutorialText}>****Welcome to Trade Arena****</Text>
        <Text style={styles.tutorialText}>On the bottom "navigation bar" </Text>
        <Text style={styles.tutorialText}>you can Navigate to different sections.</Text>

        <TouchableOpacity onPress={onClose} style={styles.tutorialButton}>
          <Text style={{ color: 'white' }}>Got it!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Tutorial;


