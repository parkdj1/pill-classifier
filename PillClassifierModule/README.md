# @pill-classifier/module

pill classifier module

## Installation

```sh
npm install @pill-classifier/module react-native-nitro-modules react-native-vision-camera react-native-reanimated

> `react-native-nitro-modules` is required as this library relies on [Nitro Modules](https://nitro.margelo.com/).
> `react-native-vision-camera` is required for camera functionality.
> `react-native-reanimated` is required for camera frame processing.
```

## Usage

### Native Module Functions

```js
import { multiply } from '@pill-classifier/module';

const result = multiply(3, 7);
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

#### Camera Components

```js
import { PillClassifierCamera, CameraView, Results } from '@pill-classifier/module';

// Complete camera flow with automatic results handling
<PillClassifierCamera
  onResults={(results) => console.log('Classification results:', results)}
  onError={(error) => console.error('Camera error:', error)}
/>

// Individual camera view
<CameraView
  onPhotoTaken={(photoPath) => console.log('Photo taken:', photoPath)}
  onError={(error) => console.error('Camera error:', error)}
/>

// Results view
<Results
  photoPath="/path/to/photo.jpg"
  onRetake={() => console.log('Retake photo')}
  onProcess={() => console.log('Process photo')}
  isProcessing={false}
  results={[
    {
      confidence: 0.85,
      label: 'Aspirin 325mg',
      description: 'Common pain reliever and blood thinner'
    }
  ]}
/>
```

### Component Props

#### PillClassifier
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onPress` | `() => void` | `undefined` | Callback function when button is pressed |
| `title` | `string` | `'Pill Classifier'` | Text to display on the button |

#### PillClassifierCamera
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onResults` | `(results: Array<{confidence: number, label: string, description?: string}>) => void` | `undefined` | Callback when classification results are ready |
| `onError` | `(error: string) => void` | `undefined` | Callback when an error occurs |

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
| `isProcessing` | `boolean` | `false` | Whether the image is being processed |
| `results` | `Array<{confidence: number, label: string, description?: string}>` | `[]` | Classification results |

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

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
