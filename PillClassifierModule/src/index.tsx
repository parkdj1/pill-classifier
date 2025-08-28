import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NitroModules } from 'react-native-nitro-modules';
import type { PillClassifierModule } from './PillClassifierModule.nitro';

// Export camera components
export { CameraView } from './CameraView';
export { Results } from './Results';
export { PillClassifierCamera } from './PillClassifierCamera';
export { ManualInput } from './ManualInput';
export { PillClassifierNavigator } from './PillClassifierNavigator';
export { PillClassifierRootView } from './PillClassifierRootView';

// Export native module entry point
export { default as PillClassifierRootViewEntry } from './PillClassifierRootViewEntry';

// Export native module interface
export { default as PillClassifierViewManager } from './PillClassifierViewManager';

// Export service and types
export { pillClassifierService } from './services/PillClassifierService';
export { default as PillClassifierService } from './services/PillClassifierService';
export type {
  PillClassificationResponse,
  PillMatch,
  ManualInputData,
  UploadImageRequest,
  ManualInputRequest,
  ApiError,
} from './services/PillClassifierService';

// Export types
export type { Screen } from './PillClassifierNavigator';
export type { InitialProperties } from './PillClassifierViewManager';

const PillClassifierModuleHybridObject =
  NitroModules.createHybridObject<PillClassifierModule>('PillClassifierModule');

export function multiply(a: number, b: number): number {
  return PillClassifierModuleHybridObject.multiply(a, b);
}

interface PillClassifierProps {
  onPress?: () => void;
  title?: string;
}

export const PillClassifier: React.FC<PillClassifierProps> = ({
  onPress,
  title = 'Pill Classifier'
}) => {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      console.log('PillClassifier button pressed');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PillClassifier;
