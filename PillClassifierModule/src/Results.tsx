import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface ResultsProps {
  photoPath: string;
  onRetake: () => void;
  onProcess?: () => void;
  isProcessing?: boolean;
  results?: {
    confidence: number;
    label: string;
    description?: string;
  }[];
}

export const Results: React.FC<ResultsProps> = ({
  photoPath,
  onRetake,
  onProcess,
  isProcessing = false,
  results = []
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: `file://${photoPath}` }} style={styles.image} />
      </View>
      
      <View style={styles.content}>
        {isProcessing ? (
          <View style={styles.processingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.processingText}>Processing image...</Text>
          </View>
        ) : results.length > 0 ? (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Classification Results</Text>
            {results.map((result, index) => (
              <View key={index} style={styles.resultItem}>
                <Text style={styles.resultLabel}>{result.label}</Text>
                <Text style={styles.resultConfidence}>
                  {Math.round(result.confidence * 100)}% confidence
                </Text>
                {result.description && (
                  <Text style={styles.resultDescription}>{result.description}</Text>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              Photo captured successfully!
            </Text>
            <Text style={styles.placeholderSubtext}>
              Tap "Process" to analyze the pill
            </Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.retakeButton} onPress={onRetake}>
          <Text style={styles.retakeButtonText}>Retake Photo</Text>
        </TouchableOpacity>
        
        {!isProcessing && results.length === 0 && onProcess && (
          <TouchableOpacity style={styles.processButton} onPress={onProcess}>
            <Text style={styles.processButtonText}>Process</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    flex: 1,
    padding: 16,
  },
  image: {
    flex: 1,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  processingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  resultsContainer: {
    flex: 1,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  resultItem: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  resultLabel: {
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
  resultDescription: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  retakeButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    alignItems: 'center',
  },
  retakeButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  processButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  processButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
