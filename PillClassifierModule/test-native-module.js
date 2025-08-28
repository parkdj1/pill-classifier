#!/usr/bin/env node

/**
 * Test script to verify native module configuration
 * Run this in a React Native environment to check if the native modules are properly set up
 */

const { NativeModules, Platform } = require('react-native');

console.log('=== PillClassifierModule Native Module Test ===');
console.log('Platform:', Platform.OS);
console.log('Available native modules:', Object.keys(NativeModules));

// Check if our module is available
if (NativeModules.PillClassifierViewManager) {
    console.log('✅ PillClassifierViewManager is available');

    // Test the method
    if (typeof NativeModules.PillClassifierViewManager.showPillClassifierView === 'function') {
        console.log('✅ showPillClassifierView method is available');
    } else {
        console.log('❌ showPillClassifierView method is not available');
    }
} else {
    console.log('❌ PillClassifierViewManager is not available');
}

// Check for other related modules
const relatedModules = [
    'PillClassifierModule',
    'PillClassifierViewManager',
    'PillClassifierRootView'
];

relatedModules.forEach(moduleName => {
    if (NativeModules[moduleName]) {
        console.log(`✅ ${moduleName} is available`);
    } else {
        console.log(`❌ ${moduleName} is not available`);
    }
});

console.log('=== Test Complete ===');
