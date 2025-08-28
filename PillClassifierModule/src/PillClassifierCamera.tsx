import React from 'react';
import { View, StyleSheet } from 'react-native';
import { PillClassifierNavigator } from './PillClassifierNavigator';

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

interface PillClassifierCameraProps {
  onResults?: (results: PillMatch[]) => void;
  onError?: (error: string) => void;
}

export const PillClassifierCamera: React.FC<PillClassifierCameraProps> = ({
  onResults,
  onError
}) => {
  return (
    <View style={styles.container}>
      <PillClassifierNavigator
        onResults={onResults}
        onError={onError}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
