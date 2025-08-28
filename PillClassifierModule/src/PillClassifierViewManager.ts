import { NativeModules, Platform } from 'react-native';

interface PillClassifierViewManagerInterface {
  showPillClassifierView(): Promise<{
    success: boolean;
    message: string;
  }>;
}

const { PillClassifierViewManager } = NativeModules;

// Check if the native module is available
if (!PillClassifierViewManager) {
  console.warn('PillClassifierViewManager native module is not available');
}

// Platform-specific implementation
const PillClassifierViewManagerAPI: PillClassifierViewManagerInterface = {
  showPillClassifierView: () => {
    if (!PillClassifierViewManager) {
      return Promise.reject(new Error('PillClassifierViewManager native module is not available'));
    }

    if (Platform.OS === 'ios') {
      return PillClassifierViewManager.showPillClassifierView();
    } else if (Platform.OS === 'android') {
      return PillClassifierViewManager.showPillClassifierView();
    } else {
      return Promise.reject(new Error('Platform not supported'));
    }
  },
};

export { PillClassifierViewManagerAPI as PillClassifierViewManager };
export default PillClassifierViewManagerAPI;
