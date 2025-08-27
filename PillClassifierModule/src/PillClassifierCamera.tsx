import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { CameraView } from './CameraView';
import { Results } from './Results';

interface PillClassifierCameraProps {
  onResults?: (results: Array<{ confidence: number; label: string; description?: string }>) => void;
  onError?: (error: string) => void;
}

export const PillClassifierCamera: React.FC<PillClassifierCameraProps> = ({
  onResults,
  onError
}) => {
  const [photoPath, setPhotoPath] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<Array<{ confidence: number; label: string; description?: string }>>([]);

  const handlePhotoTaken = (path: string) => {
    setPhotoPath(path);
    setResults([]);
  };

  const handleRetake = () => {
    setPhotoPath(null);
    setResults([]);
    setIsProcessing(false);
  };

  const handleProcess = async () => {
    if (!photoPath) return;

    setIsProcessing(true);
    
    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock results - replace with actual pill classification logic
      const mockResults = [
        {
          confidence: 0.85,
          label: 'Aspirin 325mg',
          description: 'Common pain reliever and blood thinner'
        },
        {
          confidence: 0.12,
          label: 'Ibuprofen 200mg',
          description: 'Anti-inflammatory medication'
        }
      ];
      
      setResults(mockResults);
      onResults?.(mockResults);
    } catch (error) {
      console.error('Error processing image:', error);
      onError?.('Failed to process image');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleError = (error: string) => {
    onError?.(error);
  };

  if (photoPath) {
    return (
      <Results
        photoPath={photoPath}
        onRetake={handleRetake}
        onProcess={handleProcess}
        isProcessing={isProcessing}
        results={results}
      />
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        onPhotoTaken={handlePhotoTaken}
        onError={handleError}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
