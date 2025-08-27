import { Text, View, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { multiply, PillClassifier, PillClassifierCamera } from '@pill-classifier/module';
import { useState } from 'react';

const result = multiply(3, 7);

export default function App() {
  const [showCamera, setShowCamera] = useState(false);

  const handlePillClassifierPress = () => {
    Alert.alert('Pill Classifier', 'Button pressed! Module is working correctly.');
  };

  const handleCameraPress = () => {
    setShowCamera(true);
  };

  const handleResults = (results: Array<{ confidence: number; label: string; description?: string }>) => {
    Alert.alert(
      'Classification Results',
      `Found: ${results[0]?.label} (${Math.round(results[0]?.confidence * 100)}% confidence)`
    );
    setShowCamera(false);
  };

  const handleError = (error: string) => {
    Alert.alert('Error', error);
    setShowCamera(false);
  };

  if (showCamera) {
    return (
      <PillClassifierCamera
        onResults={handleResults}
        onError={handleError}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pill Classifier Module</Text>
      <Text style={styles.result}>Multiply Result: {result}</Text>
      
      <PillClassifier
        onPress={handlePillClassifierPress}
        title="Test Pill Classifier"
      />
      
      <TouchableOpacity style={styles.cameraButton} onPress={handleCameraPress}>
        <Text style={styles.cameraButtonText}>Open Camera</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  result: {
    fontSize: 16,
    marginBottom: 30,
  },
  cameraButton: {
    backgroundColor: '#34C759',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
  },
  cameraButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
