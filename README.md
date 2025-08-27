# Pill Classifier Module

This is a self-contained cross-platform module designed to be integrated into an existing native mobile application. Built using a hybrid "Add-to-App" architecture, it allows users to identify pills by taking a photo or entering characteristics manually, without requiring a full rewrite of the host application.

## Features

**Camera-Based Identification**: Leverages the device's camera to capture an image of a pill for real-time identification.

**Manual Input**: Provides a user interface for entering physical characteristics of a pill (e.g., color, shape, imprint) to find matches.

**Search & Results**: Displays a list of potential pill matches with key details and a confidence score.

**Seamless Integration**: Designed to be launched from and communicate with the host native iOS (Swift) or Android (Kotlin/Java) application.

## Tech Stack

* Cross-Platform: React Native
* Native Modules:
  * iOS: Swift
  * Android: Kotlin
* Camera Library: react-native-vision-camera
* Backend Communication: Standard Fetch API

## Project Structure

```
PillClassifierModule/ 
├── android/            # Native Android files for the module 
├── ios/                # Native iOS files for the module 
├── src/                # React Native source code 
│   ├── components/ 
│   │   ├── CameraView.js 
│   │   ├── ManualInput.js 
│   │   └── ResultsScreen.js 
│   ├── services/ 
│   │   └── ApiService.js  # Handles backend calls 
│   └── App.js          # Main entry point for the React Native module 
├── index.js            # React Native entry file ├── package.json └── README.md 
```

## Installation & Setup

This guide assumes you have an existing native iOS or Android project and a working React Native development environment.

### Prerequisites

* Node.js (v18+) and npm
* React Native CLI
* Xcode (for iOS development)
* Android Studio (for Android development)

### Native App Integration (iOS)

1. Install the module:
  In your native project's root directory, run:
  ```
  npm install ./PillClassifierModule
  cd ios && pod install
  ```

2. Add a Native Module (Swift):
  Create a new Swift file in Xcode to act as a bridge. This file will expose a method to the React Native side to launch the module.

3. Configure Permissions:
  In your `Info.plist` file, add the required camera permissions:
  ```
  <key>NSCameraUsageDescription</key>
  <string>We need access to your camera to identify pills.</string>
  <key>NSMicrophoneUsageDescription</key>
  <string>We need microphone access for video recording, if enabled.</string>
  ```

### Native App Integration (Android)

1. Install the module:
  In your native project's root directory, run `npm install ./PillClassifierModule`

2. Add a Native Module (Kotlin/Java):
  Create a new Kotlin or Java file that extends `ReactContextBaseJavaModule` to expose a method for launching the React Native module from your native code.

3. Configure Permissions:
  In your `AndroidManifest.xml` file, add the required permissions:
  ```
  <uses-permission android:name="android.permission.CAMERA" />
  <uses-permission android:name="android.permission.RECORD_AUDIO" /> 
  ```

4. Launch the React Native Module:
  Create a new Activity or Fragment in your native app that will host the React Native view. Use a ReactRootView and pass the module name as the entry component.

### Usage

From your native application's code, you can now call the exposed native module method to launch the React Native view.

iOS (Swift example):  
```
import React
// Assume you have an exposed method called 'showPillClassifierView'
let rootView = RCTRootView(bundleURL: bundleURL, moduleName: "PillClassifierModule", initialProperties: nil, launchOptions: nil) let reactViewController = UIViewController() reactViewController.view = rootView self.present(reactViewController, animated: true, completion: nil) 
```

Android (Kotlin example):
```
val intent = Intent(this, MyReactNativeActivity::class.java)
startActivity(intent) 
```


