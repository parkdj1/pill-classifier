import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import type { PillMatch } from './services/PillClassifierService';

interface ResultsProps {
  photoPath: string | null;
  results: PillMatch[];
  isProcessing: boolean;
  error: string | null;
  onProcess: () => void;
  onManualInput: () => void;
  onBackToCamera: () => void;
}

export const Results: React.FC<ResultsProps> = ({
  photoPath,
  results,
  isProcessing,
  error,
  onProcess,
  onManualInput,
  onBackToCamera
}) => {
  const renderPillMatch = ({ item }: { item: PillMatch }) => (
    <View style={styles.pillMatchCard}>
      <View style={styles.pillMatchHeader}>
        <View style={styles.pillImageContainer}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.pillImage} />
          ) : (
            <View style={[styles.pillPlaceholder, { backgroundColor: item.color || '#ddd' }]}>
              <Text style={styles.pillPlaceholderText}>{item.name.charAt(0)}</Text>
            </View>
          )}
        </View>
        <View style={styles.pillInfo}>
          <Text style={styles.pillName}>{item.name}</Text>
          <Text style={styles.pillDosage}>{item.dosage}</Text>
          {item.manufacturer && (
            <Text style={styles.pillManufacturer}>{item.manufacturer}</Text>
          )}
        </View>
        <View style={styles.confidenceContainer}>
          <Text style={styles.confidenceText}>
            {Math.round(item.confidence * 100)}%
          </Text>
          <View style={[styles.confidenceBar, { width: `${item.confidence * 100}%` }]} />
        </View>
      </View>

      {item.description && (
        <Text style={styles.pillDescription}>{item.description}</Text>
      )}

      <View style={styles.pillCharacteristics}>
        {item.color && (
          <View style={styles.characteristic}>
            <Text style={styles.characteristicLabel}>Color:</Text>
            <Text style={styles.characteristicValue}>{item.color}</Text>
          </View>
        )}
        {item.shape && (
          <View style={styles.characteristic}>
            <Text style={styles.characteristicLabel}>Shape:</Text>
            <Text style={styles.characteristicValue}>{item.shape}</Text>
          </View>
        )}
        {item.imprint && (
          <View style={styles.characteristic}>
            <Text style={styles.characteristicLabel}>Imprint:</Text>
            <Text style={styles.characteristicValue}>{item.imprint}</Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {photoPath && <Image source={{ uri: `file://${photoPath}` }} style={styles.image} />}
      </View>

      <View style={styles.content}>
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={onProcess}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : isProcessing ? (
          <View style={styles.processingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.processingText}>Analyzing pill image...</Text>
          </View>
        ) : results.length > 0 ? (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Pill Matches</Text>
            <Text style={styles.resultsSubtitle}>
              Found {results.length} potential match{results.length !== 1 ? 'es' : ''}
            </Text>

            <FlatList
              data={results}
              renderItem={renderPillMatch}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.resultsList}
            />
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              Photo captured successfully!
            </Text>
            <Text style={styles.placeholderSubtext}>
              Tap "Analyze" to identify the pill
            </Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.retakeButton} onPress={onBackToCamera}>
          <Text style={styles.retakeButtonText}>Retake Photo</Text>
        </TouchableOpacity>

        {!isProcessing && results.length === 0 && onProcess && (
          <TouchableOpacity style={styles.processButton} onPress={onProcess}>
            <Text style={styles.processButtonText}>Analyze</Text>
          </TouchableOpacity>
        )}

        {!isProcessing && onManualInput && (
          <TouchableOpacity style={styles.manualButton} onPress={onManualInput}>
            <Text style={styles.manualButtonText}>Manual Input</Text>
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
    height: 200,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  resultsList: {
    paddingBottom: 16,
  },
  pillMatchCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  pillMatchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pillImageContainer: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  pillImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    resizeMode: 'cover',
  },
  pillPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillPlaceholderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  pillInfo: {
    flex: 1,
  },
  pillName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  pillDosage: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 2,
  },
  pillManufacturer: {
    fontSize: 12,
    color: '#666',
  },
  confidenceContainer: {
    alignItems: 'flex-end',
  },
  confidenceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  confidenceBar: {
    height: 4,
    backgroundColor: '#007AFF',
    borderRadius: 2,
    minWidth: 20,
  },
  pillDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  pillCharacteristics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  characteristic: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  characteristicLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 4,
  },
  characteristicValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  retakeButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    alignItems: 'center',
  },
  retakeButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  processButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  processButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  manualButton: {
    flex: 1,
    backgroundColor: '#34C759',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  manualButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 15,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
