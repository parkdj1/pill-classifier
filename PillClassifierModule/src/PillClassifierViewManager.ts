import { NativeModules } from 'react-native';

interface PillClassifierViewManagerInterface {
  showPillClassifierView(): Promise<{
    success: boolean;
    message: string;
  }>;
}

const { PillClassifierViewManager } = NativeModules;

export const PillClassifierViewManagerAPI: PillClassifierViewManagerInterface = {
  showPillClassifierView: () => {
    return PillClassifierViewManager.showPillClassifierView();
  },
};

export default PillClassifierViewManagerAPI;
