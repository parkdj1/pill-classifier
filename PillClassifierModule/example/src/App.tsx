import { Text, View, StyleSheet, Alert, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { multiply, PillClassifier, PillClassifierNavigator, PillClassifierViewManager, pillClassifierService } from '@pill-classifier/module';
import { useState } from 'react';

const result = multiply(3, 7);

interface PillMatch {
  id: string;
  name: string;
  confidence: number;
  description?: string;
  imageUrl?: string;
  dosage?: string;
  manufacturer?: string;
  color?: string;
  shape?: string;
  imprint?: string;
}

export default function App() {
  const [showCamera, setShowCamera] = useState(false);
  const [lastResults, setLastResults] = useState<PillMatch[]>([]);

  const handlePillClassifierPress = () => {
    Alert.alert('Pill Classifier', 'Button pressed! Module is working correctly.');
  };

  const handleCameraPress = () => {
    setShowCamera(true);
  };

  const handleNativeModulePress = async () => {
    try {
      console.log('Attempting to call native module...');
      const result = await PillClassifierViewManager.showPillClassifierView();
      console.log('Native module result:', result);
      Alert.alert('Native Module', `Success: ${result.message}`);
    } catch (error) {
      console.error('Native module error:', error);
      Alert.alert('Native Module Error', `Error: ${error}`);
    }
  };

  const handleNativeModuleWithPropsPress = async () => {
    try {
      console.log('Attempting to call native module with props...');

      const initialProperties = {
        userId: 'user123',
        prescriptionList: [
          {
            id: '1',
            name: 'Lisinopril 10mg',
            dosage: '10mg',
            frequency: 'Once daily'
          },
          {
            id: '2',
            name: 'Metformin 500mg',
            dosage: '500mg',
            frequency: 'Twice daily'
          }
        ],
        userPreferences: {
          language: 'en',
          theme: 'light' as const,
          notifications: true
        }
      };

      const result = await PillClassifierViewManager.showPillClassifierViewWithProps(initialProperties);
      console.log('Native module result with props:', result);
      Alert.alert('Native Module with Props', `Success: ${result.message}`);
    } catch (error) {
      console.error('Native module error:', error);
      Alert.alert('Native Module Error', `Error: ${error}`);
    }
  };

  const handleServiceTestPress = async () => {
    try {
      console.log('Testing pill classifier service...');

      // Test health check
      const healthResult = await pillClassifierService.healthCheck();
      console.log('Health check result:', healthResult);

      // Test manual input classification
      const manualInputResult = await pillClassifierService.classifyManualInput({
        pillData: {
          color: 'White',
          shape: 'Round',
          imprint: 'ASPIRIN',
          size: 'Medium',
          dosage: '325mg',
          manufacturer: 'Bayer',
          description: 'White round pill with ASPIRIN imprint'
        },
        userId: 'test-user-123',
        userPreferences: {
          language: 'en',
          theme: 'light',
          notifications: true
        }
      });

      console.log('Manual input result:', manualInputResult);
      Alert.alert('Service Test', `Success! Found ${manualInputResult.matches.length} matches`);
    } catch (error) {
      console.error('Service test error:', error);
      Alert.alert('Service Test Error', `Error: ${error}`);
    }
  };

  const handleResults = (results: PillMatch[]) => {
    setLastResults(results);
    Alert.alert(
      'Classification Results',
      `Found ${results.length} potential matches!\nTop match: ${results[0]?.name || 'Unknown'} (${Math.round((results[0]?.confidence || 0) * 100)}% confidence)`
    );
    setShowCamera(false);
  };

  const handleError = (error: string) => {
    Alert.alert('Error', error);
    setShowCamera(false);
  };

  if (showCamera) {
    return (
      <PillClassifierNavigator
        onResults={handleResults}
        onError={handleError}
      />
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Pill Classifier Module</Text>
      <Text style={styles.result}>Multiply Result: {result}</Text>

      <PillClassifier
        onPress={handlePillClassifierPress}
        title="Test Pill Classifier"
      />

      <TouchableOpacity style={styles.cameraButton} onPress={handleCameraPress}>
        <Text style={styles.cameraButtonText}>Open Pill Classifier</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nativeButton} onPress={handleNativeModulePress}>
        <Text style={styles.nativeButtonText}>
          Open Native Module ({Platform.OS.toUpperCase()})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nativePropsButton} onPress={handleNativeModuleWithPropsPress}>
        <Text style={styles.nativePropsButtonText}>
          Open Native Module with Props ({Platform.OS.toUpperCase()})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.serviceTestButton} onPress={handleServiceTestPress}>
        <Text style={styles.serviceTestButtonText}>
          Test Pill Classifier Service ({Platform.OS.toUpperCase()})
        </Text>
      </TouchableOpacity>

      {lastResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Last Results</Text>
          {lastResults.slice(0, 2).map((result, index) => (
            <View key={result.id} style={styles.resultItem}>
              <Text style={styles.resultName}>{result.name}</Text>
              <Text style={styles.resultConfidence}>
                {Math.round(result.confidence * 100)}% confidence
              </Text>
              {result.dosage && (
                <Text style={styles.resultDetails}>Dosage: {result.dosage}</Text>
              )}
              {result.manufacturer && (
                <Text style={styles.resultDetails}>Manufacturer: {result.manufacturer}</Text>
              )}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    minHeight: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  result: {
    fontSize: 16,
    marginBottom: 30,
    color: '#666',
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
  nativeButton: {
    backgroundColor: '#FF9500',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 12,
  },
  nativeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  nativePropsButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 12,
  },
  nativePropsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  serviceTestButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 12,
  },
  serviceTestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsContainer: {
    marginTop: 30,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  resultItem: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  resultName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  resultConfidence: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 4,
  },
  resultDetails: {
    fontSize: 12,
    color: '#666',
  },
});
