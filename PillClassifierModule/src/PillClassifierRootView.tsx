import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { PillClassifierNavigator } from './PillClassifierNavigator';

interface InitialProperties {
  userId?: string;
  prescriptionList?: Array<{
    id: string;
    name: string;
    dosage: string;
    frequency: string;
  }>;
  userPreferences?: {
    language?: string;
    theme?: 'light' | 'dark';
    notifications?: boolean;
  };
  [key: string]: any;
}

interface PillClassifierRootViewProps {
  onClose?: () => void;
  // Props passed from native modules
  userId?: string;
  prescriptionList?: Array<{
    id: string;
    name: string;
    dosage: string;
    frequency: string;
  }>;
  userPreferences?: {
    language?: string;
    theme?: 'light' | 'dark';
    notifications?: boolean;
  };
  // For direct prop access
  initialProperties?: InitialProperties;
}

export const PillClassifierRootView: React.FC<PillClassifierRootViewProps> = (props) => {
  // Extract properties from props or initialProperties
  const {
    userId,
    prescriptionList,
    userPreferences,
    initialProperties,
    ...otherProps
  } = props;

  // Merge props with initialProperties, giving priority to direct props
  const finalProps = {
    userId: userId || initialProperties?.userId,
    prescriptionList: prescriptionList || initialProperties?.prescriptionList,
    userPreferences: userPreferences || initialProperties?.userPreferences,
    ...otherProps
  };

  const handleResults = (results: any[]) => {
    console.log('Pill classification results:', results);
    console.log('User context:', {
      userId: finalProps.userId,
      prescriptionList: finalProps.prescriptionList,
      userPreferences: finalProps.userPreferences
    });
    // You can add logic here to handle results when called from native
  };

  const handleError = (error: string) => {
    console.error('Pill classification error:', error);
    console.log('User context:', {
      userId: finalProps.userId,
      prescriptionList: finalProps.prescriptionList,
      userPreferences: finalProps.userPreferences
    });
    // You can add logic here to handle errors when called from native
  };

  return (
    <SafeAreaView style={styles.container}>
      <PillClassifierNavigator
        onResults={handleResults}
        onError={handleError}
        // Pass user context to the navigator
        userId={finalProps.userId}
        prescriptionList={finalProps.prescriptionList}
        userPreferences={finalProps.userPreferences}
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
