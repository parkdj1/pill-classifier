import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { CameraView } from './CameraView';
import { Results } from './Results';
import { ManualInput } from './ManualInput';
import { pillClassifierService } from './services/PillClassifierService';
import type { PillMatch, ManualInputData, ApiError } from './services/PillClassifierService';

export type Screen = 'camera' | 'results' | 'manual';

interface PillClassifierNavigatorProps {
    onResults?: (results: PillMatch[]) => void;
    onError?: (error: string) => void;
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
}

export const PillClassifierNavigator: React.FC<PillClassifierNavigatorProps> = ({
    onResults,
    onError,
    userId,
    prescriptionList,
    userPreferences
}) => {
    const [currentScreen, setCurrentScreen] = useState<Screen>('camera');
    const [photoPath, setPhotoPath] = useState<string | null>(null);
    const [results, setResults] = useState<PillMatch[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePhotoTaken = (path: string) => {
        setPhotoPath(path);
        setCurrentScreen('results');
    };

    const handleManualInput = () => {
        setCurrentScreen('manual');
    };

    const handleBackToCamera = () => {
        setPhotoPath(null);
        setResults([]);
        setError(null);
        setCurrentScreen('camera');
    };

    const handleProcess = async () => {
        if (!photoPath) return;

        setIsProcessing(true);
        setError(null);

        try {
            // Validate image before upload
            const validation = pillClassifierService.validateImage(photoPath);
            if (!validation.isValid) {
                throw new Error(validation.error || 'Invalid image');
            }

            // Upload image for classification
            const response = await pillClassifierService.uploadImage({
                imageUri: photoPath,
                userId,
                prescriptionList,
                userPreferences,
            });

            if (response.success && response.matches) {
                setResults(response.matches);
                onResults?.(response.matches);
            } else {
                throw new Error(response.message || 'No matches found');
            }
        } catch (error) {
            console.error('Error processing image:', error);

            let errorMessage = 'Failed to process image';
            if (error instanceof Error) {
                errorMessage = error.message;
            } else if (typeof error === 'object' && error !== null && 'message' in error) {
                errorMessage = (error as ApiError).message;
            }

            setError(errorMessage);
            onError?.(errorMessage);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleManualSubmit = async (data: ManualInputData) => {
        setIsProcessing(true);
        setError(null);

        try {
            // Validate manual input data
            const validation = pillClassifierService.validateManualInput(data);
            if (!validation.isValid) {
                throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
            }

            // Send manual input for classification
            const response = await pillClassifierService.classifyManualInput({
                pillData: data,
                userId,
                prescriptionList,
                userPreferences,
            });

            if (response.success && response.matches) {
                setResults(response.matches);
                setCurrentScreen('results');
                onResults?.(response.matches);
            } else {
                throw new Error(response.message || 'No matches found');
            }
        } catch (error) {
            console.error('Error processing manual input:', error);

            let errorMessage = 'Failed to process manual input';
            if (error instanceof Error) {
                errorMessage = error.message;
            } else if (typeof error === 'object' && error !== null && 'message' in error) {
                errorMessage = (error as ApiError).message;
            }

            setError(errorMessage);
            onError?.(errorMessage);
        } finally {
            setIsProcessing(false);
        }
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'camera':
                return (
                    <CameraView
                        onPhotoTaken={handlePhotoTaken}
                        onError={(error) => {
                            setError(error);
                            onError?.(error);
                        }}
                    />
                );
            case 'results':
                return (
                    <Results
                        photoPath={photoPath}
                        results={results}
                        isProcessing={isProcessing}
                        error={error}
                        onProcess={handleProcess}
                        onManualInput={handleManualInput}
                        onBackToCamera={handleBackToCamera}
                    />
                );
            case 'manual':
                return (
                    <ManualInput
                        onSubmit={handleManualSubmit}
                        onBack={() => setCurrentScreen('camera')}
                        isProcessing={isProcessing}
                        error={error}
                    />
                );
            default:
                return null;
        }
    };

    return <View style={styles.container}>{renderScreen()}</View>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
