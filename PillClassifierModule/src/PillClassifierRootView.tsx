import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { PillClassifierNavigator } from './PillClassifierNavigator';

interface PillClassifierRootViewProps {
  onClose?: () => void;
}

export const PillClassifierRootView: React.FC<PillClassifierRootViewProps> = () => {
  const handleResults = (results: any[]) => {
    console.log('Pill classification results:', results);
    // You can add logic here to handle results when called from native
  };

  const handleError = (error: string) => {
    console.error('Pill classification error:', error);
    // You can add logic here to handle errors when called from native
  };

  return (
    <SafeAreaView style={styles.container}>
      <PillClassifierNavigator
        onResults={handleResults}
        onError={handleError}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default PillClassifierRootView;
