# @pill-classifier/module

pill classifier module

## Features

- **Camera Integration**: Take photos of pills using device camera
- **Image Classification**: Upload images to backend for pill identification
- **Manual Input**: Enter pill characteristics manually for classification
- **Results Display**: Show pill matches with confidence scores and details
- **Native Module Integration**: Present as native modal/activity on iOS and Android
- **User Context**: Pass user data and preferences for personalized results
- **API Service**: Comprehensive service class for backend communication
- **Error Handling**: Robust error handling with retry logic
- **TypeScript Support**: Full type safety throughout the module

## Installation

### Installation and Setup

1. **Install the package**:
   ```bash
   npm install @pill-classifier/module
   ```

2. **Link the native modules** (if using React Native CLI):
   ```bash
   npx react-native link @pill-classifier/module
   ```

3. **For iOS** (if using CocoaPods):
   ```bash
   cd ios && pod install
   ```

4. **For Android**: The module should be automatically included in your build.

### API Service Configuration

The module includes a comprehensive service class for backend communication:

```javascript
import { pillClassifierService, PillClassifierService } from '@pill-classifier/module';

// Configure the service (optional)
const customService = new PillClassifierService({
  baseUrl: 'https://your-api-endpoint.com/v1',
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
});

// Set authentication token
pillClassifierService.setAuthToken('your-auth-token');
```

## Usage

### Basic Component Usage

```jsx
import { PillClassifierNavigator } from '@pill-classifier/module';

function App() {
  const handleResults = (results) => {
    console.log('Pill classification results:', results);
  };

  const handleError = (error) => {
    console.error('Error:', error);
  };

  return (
    <PillClassifierNavigator
      onResults={handleResults}
      onError={handleError}
      userId="user123"
      prescriptionList={[
        {
          id: '1',
          name: 'Lisinopril 10mg',
          dosage: '10mg',
          frequency: 'Once daily'
        }
      ]}
      userPreferences={{
        language: 'en',
        theme: 'light',
        notifications: true
      }}
    />
  );
}
```

### API Service Usage

#### Image Classification

```javascript
import { pillClassifierService } from '@pill-classifier/module';

// Upload image for classification
try {
  const response = await pillClassifierService.uploadImage({
    imageUri: 'file://path/to/image.jpg',
    userId: 'user123',
    prescriptionList: [
      {
        id: '1',
        name: 'Lisinopril 10mg',
        dosage: '10mg',
        frequency: 'Once daily'
      }
    ],
    userPreferences: {
      language: 'en',
      theme: 'light',
      notifications: true
    }
  });

  console.log('Classification results:', response.matches);
} catch (error) {
  console.error('Classification error:', error);
}
```

#### Manual Input Classification

```javascript
// Classify pill based on manual input
try {
  const response = await pillClassifierService.classifyManualInput({
    pillData: {
      color: 'White',
      shape: 'Round',
      imprint: 'ASPIRIN',
      size: 'Medium',
      dosage: '325mg',
      manufacturer: 'Bayer',
      description: 'White round pill with ASPIRIN imprint'
    },
    userId: 'user123',
    userPreferences: {
      language: 'en',
      theme: 'light',
      notifications: true
    }
  });

  console.log('Manual classification results:', response.matches);
} catch (error) {
  console.error('Manual classification error:', error);
}
```

#### Health Check

```javascript
// Check API health
try {
  const health = await pillClassifierService.healthCheck();
  console.log('API Status:', health.status);
  console.log('API Version:', health.version);
} catch (error) {
  console.error('Health check failed:', error);
}
```

#### Get Classification History

```javascript
// Get user's classification history
try {
  const history = await pillClassifierService.getClassificationHistory('user123', 10);
  console.log('Classification history:', history.history);
} catch (error) {
  console.error('Failed to get history:', error);
}
```

#### Error Handling

The service provides comprehensive error handling with standardized error codes:

```javascript
try {
  const response = await pillClassifierService.uploadImage(request);
} catch (error) {
  switch (error.code) {
    case 'NETWORK_ERROR':
      console.log('Network connection failed');
      break;
    case 'TIMEOUT_ERROR':
      console.log('Request timed out');
      break;
    case 'UNAUTHORIZED':
      console.log('Authentication required');
      break;
    case 'RATE_LIMITED':
      console.log('Too many requests');
      break;
    case 'SERVER_ERROR':
      console.log('Server error occurred');
      break;
    default:
      console.log('Unknown error:', error.message);
  }
}
```

### React Components

#### Basic PillClassifier Component

```js
import { PillClassifier } from '@pill-classifier/module';

// Basic usage
<PillClassifier />

// With custom props
<PillClassifier 
  onPress={() => console.log('Button pressed!')}
  title="Custom Title"
/>
```

#### Complete Pill Classification Flow

```js
import { PillClassifierNavigator } from '@pill-classifier/module';

// Complete flow with camera, results, and manual input
<PillClassifierNavigator
  onResults={(results) => console.log('Classification results:', results)}
  onError={(error) => console.error('Error:', error)}
/>
```

#### Native Module (iOS & Android)

```js
import { PillClassifierViewManager } from '@pill-classifier/module';

// Show pill classifier as a native modal/activity
try {
  const result = await PillClassifierViewManager.showPillClassifierView();
  console.log('Native module result:', result);
  // result: { success: true, message: "Pill Classifier view presented successfully" }
} catch (error) {
  console.error('Native module error:', error);
}

// Show pill classifier with initial properties (user context)
try {
  const initialProperties = {
    userId: 'user123',
    prescriptionList: [
      {
        id: '1',
        name: 'Lisinopril 10mg',
        dosage: '10mg',
        frequency: 'Once daily'
      }
    ],
    userPreferences: {
      language: 'en',
      theme: 'light',
      notifications: true
    }
  };

  const result = await PillClassifierViewManager.showPillClassifierViewWithProps(initialProperties);
  console.log('Native module result:', result);
} catch (error) {
  console.error('Native module error:', error);
}
```

#### Individual Components

```js
import { CameraView, Results, ManualInput } from '@pill-classifier/module';

// Camera view
<CameraView
  onPhotoTaken={(photoPath) => console.log('Photo taken:', photoPath)}
  onError={(error) => console.error('Camera error:', error)}
/>

// Results view with pill matches
<Results
  photoPath="/path/to/photo.jpg"
  onRetake={() => console.log('Retake photo')}
  onProcess={() => console.log('Process photo')}
  onManualInput={() => console.log('Open manual input')}
  isProcessing={false}
  results={[
    {
      id: '1',
      name: 'Aspirin 325mg',
      confidence: 0.85,
      description: 'Common pain reliever and blood thinner',
      dosage: '325mg',
      manufacturer: 'Bayer',
      color: 'White',
      shape: 'Round',
      imprint: 'BAYER CROSS'
    }
  ]}
/>

// Manual input form
<ManualInput
  onSubmit={(characteristics) => console.log('Manual input:', characteristics)}
  onBack={() => console.log('Go back')}
/>
```

### Component Props

#### PillClassifier
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onPress` | `() => void` | `undefined` | Callback function when button is pressed |
| `title` | `string` | `'Pill Classifier'` | Text to display on the button |

#### PillClassifierNavigator
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onResults` | `(results: PillMatch[]) => void` | `undefined` | Callback when classification results are ready |
| `onError` | `(error: string) => void` | `undefined` | Callback when an error occurs |

#### PillClassifierViewManager (iOS & Android)
| Method | Returns | Description |
|--------|---------|-------------|
| `showPillClassifierView()` | `Promise<{success: boolean, message: string}>` | Shows pill classifier as a native modal/activity |
| `showPillClassifierViewWithProps(initialProperties)` | `Promise<{success: boolean, message: string}>` | Shows pill classifier with user context and initial properties |

#### InitialProperties Interface
```typescript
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
```

#### CameraView
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onPhotoTaken` | `(photoPath: string) => void` | **Required** | Callback when photo is captured |
| `onError` | `(error: string) => void` | `undefined` | Callback when an error occurs |

#### Results
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `photoPath` | `string` | **Required** | Path to the captured photo |
| `onRetake` | `() => void` | **Required** | Callback to retake photo |
| `onProcess` | `() => void` | `undefined` | Callback to process the photo |
| `onManualInput` | `() => void` | `undefined` | Callback to open manual input |
| `isProcessing` | `boolean` | `false` | Whether the image is being processed |
| `results` | `PillMatch[]` | `[]` | Classification results |

#### ManualInput
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `(characteristics: PillCharacteristics) => void` | **Required** | Callback when form is submitted |
| `onBack` | `() => void` | **Required** | Callback to go back |

### Data Types

#### PillMatch
```typescript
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
```

#### PillCharacteristics
```typescript
interface PillCharacteristics {
  color: string;
  shape: string;
  imprint: string;
  size: string;
  dosage: string;
  manufacturer: string;
  description: string;
}
```

## API Types

### PillClassificationResponse
```typescript
interface PillClassificationResponse {
  success: boolean;
  matches: PillMatch[];
  processingTime?: number;
  imageUrl?: string;
  message?: string;
}
```

### PillMatch
```typescript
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
  genericName?: string;
  activeIngredients?: string[];
  warnings?: string[];
  interactions?: string[];
  sideEffects?: string[];
}
```

### ManualInputData
```typescript
interface ManualInputData {
  color: string;
  shape: string;
  imprint: string;
  size: string;
  dosage: string;
  manufacturer: string;
  description: string;
  additionalNotes?: string;
}
```

### ApiError
```typescript
interface ApiError {
  code: string;
  message: string;
  details?: any;
}
```

### Error Codes
- `NETWORK_ERROR`: Network connection failed
- `TIMEOUT_ERROR`: Request timed out
- `BAD_REQUEST`: Invalid request data
- `UNAUTHORIZED`: Authentication required
- `FORBIDDEN`: Access denied
- `NOT_FOUND`: Resource not found
- `RATE_LIMITED`: Too many requests
- `SERVER_ERROR`: Internal server error
- `SERVICE_UNAVAILABLE`: Service temporarily unavailable
- `UNKNOWN_ERROR`: Unknown error occurred

## Features

### Camera Functionality
- High-performance camera capture using `react-native-vision-camera`
- Automatic permission handling
- Photo capture with quality optimization
- Error handling for camera issues

### Results Display
- Beautiful pill match cards with images and confidence scores
- Detailed pill information (dosage, manufacturer, characteristics)
- Visual confidence indicators
- Support for multiple matches

### Manual Input
- Comprehensive form for entering pill characteristics
- Required field validation (color, shape, imprint)
- Optional fields for additional details
- Keyboard-aware interface

### Navigation
- Seamless flow between camera, results, and manual input
- State management for photo and results
- Back navigation with proper state restoration

### Native Platform Integration
- **iOS**: Native Swift module with modal presentation
- **Android**: Native Kotlin module with Activity presentation
- **Cross-platform**: Unified TypeScript API for both platforms
- **Promise-based API**: Async operations with proper error handling

## Example

Check out the `example/` directory for a complete working example.

To run the example:

```sh
# iOS
npm run example ios

# Android
npm run example android
```

## Permissions

The camera functionality requires camera permissions. The library will automatically request permissions when the camera is first accessed.

### iOS
Add the following to your `Info.plist`:
```xml
<key>NSCameraUsageDescription</key>
<string>This app needs camera access to classify pills</string>
```

### Android
Add the following to your `AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.CAMERA" />
```

## Native Module Setup

The library includes native modules for both iOS and Android that can present the pill classifier as a native view.

### Installation and Setup

1. **Install the package**:
   ```bash
   npm install @pill-classifier/module
   ```

2. **Link the native modules** (if using React Native CLI):
   ```bash
   npx react-native link @pill-classifier/module
   ```

3. **For iOS** (if using CocoaPods):
   ```bash
   cd ios && pod install
   ```

4. **For Android**: The module should be automatically included in your build.

### iOS Implementation
The native module is implemented in Swift and uses:
- `@objc` macros for React Native integration
- `RCT_EXTERN` macros for method exposure
- `RCTRootView` for React Native component rendering
- Promise-based API for async operations

### Android Implementation
The native module is implemented in Kotlin and uses:
- `ReactContextBaseJavaModule` for React Native integration
- `@ReactMethod` annotations for method exposure
- `ReactRootView` for React Native component rendering
- `Activity` for native presentation
- Promise-based API for async operations

### JavaScript Bundle Configuration

The module includes a dedicated entry point for native modules:

```javascript
// Import the native module interface
import { PillClassifierViewManager } from '@pill-classifier/module';

// Use the native module
try {
  const result = await PillClassifierViewManager.showPillClassifierView();
  console.log('Success:', result.message);
} catch (error) {
  console.error('Error:', error);
}
```

### Troubleshooting

If you encounter issues with the native modules:

1. **Check module availability**:
   ```javascript
   import { NativeModules } from 'react-native';
   console.log('Available modules:', Object.keys(NativeModules));
   ```

2. **Verify platform support**:
   ```javascript
   import { Platform } from 'react-native';
   console.log('Platform:', Platform.OS);
   ```

3. **Check build configuration**:
   - Ensure the module is properly linked
   - Verify that the native code is included in your build
   - Check that the JavaScript bundle is accessible

### Usage in Apps
```swift
// iOS - The module is automatically registered with React Native
// No additional setup required
```

```kotlin
// Android - The module is automatically registered with React Native
// No additional setup required
```

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
