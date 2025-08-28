import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { CameraView } from './CameraView';
import { Results } from './Results';
import { ManualInput } from './ManualInput';

export type Screen = 'camera' | 'results' | 'manual';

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

interface PillCharacteristics {
    color: string;
    shape: string;
    imprint: string;
    size: string;
    dosage: string;
    manufacturer: string;
    description: string;
}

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
    const [isProcessing, setIsProcessing] = useState(false);
    const [results, setResults] = useState<PillMatch[]>([]);

    const handlePhotoTaken = (path: string) => {
        setPhotoPath(path);
        setResults([]);
        setCurrentScreen('results');
    };

    const handleRetake = () => {
        setPhotoPath(null);
        setResults([]);
        setIsProcessing(false);
        setCurrentScreen('camera');
    };

    const handleProcess = async () => {
        if (!photoPath) return;

        setIsProcessing(true);

        try {
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Mock results - replace with actual pill classification logic
            const mockResults: PillMatch[] = [
                {
                    id: '1',
                    name: 'Aspirin 325mg',
                    confidence: 0.85,
                    description: 'Common pain reliever and blood thinner used to treat pain, fever, and inflammation.',
                    dosage: '325mg',
                    manufacturer: 'Bayer',
                    color: 'White',
                    shape: 'Round',
                    imprint: 'BAYER CROSS'
                },
                {
                    id: '2',
                    name: 'Ibuprofen 200mg',
                    confidence: 0.72,
                    description: 'Nonsteroidal anti-inflammatory drug used to reduce fever and treat pain or inflammation.',
                    dosage: '200mg',
                    manufacturer: 'Advil',
                    color: 'White',
                    shape: 'Oval',
                    imprint: 'ADVIL'
                },
                {
                    id: '3',
                    name: 'Acetaminophen 500mg',
                    confidence: 0.68,
                    description: 'Pain reliever and fever reducer commonly used for headaches and minor aches.',
                    dosage: '500mg',
                    manufacturer: 'Tylenol',
                    color: 'White',
                    shape: 'Round',
                    imprint: 'TYLENOL'
                }
            ];

            // Add user context to results if available
            if (userId) {
                console.log(`Processing pill for user: ${userId}`);
            }

            if (prescriptionList && prescriptionList.length > 0) {
                console.log(`User has ${prescriptionList.length} existing prescriptions`);
                // You could cross-reference with existing prescriptions here
            }

            if (userPreferences) {
                console.log(`User preferences:`, userPreferences);
                // You could apply user preferences here (theme, language, etc.)
            }

            setResults(mockResults);
            onResults?.(mockResults);
        } catch (error) {
            console.error('Error processing image:', error);
            onError?.('Failed to process image');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleManualInput = () => {
        setCurrentScreen('manual');
    };

    const handleManualSubmit = async (characteristics: PillCharacteristics) => {
        setIsProcessing(true);

        try {
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock results based on manual input
            const mockResults: PillMatch[] = [
                {
                    id: '1',
                    name: `${characteristics.dosage || 'Generic'} ${characteristics.shape} Pill`,
                    confidence: 0.78,
                    description: `Based on your input: ${characteristics.color} ${characteristics.shape} pill with "${characteristics.imprint}" imprint.`,
                    dosage: characteristics.dosage,
                    manufacturer: characteristics.manufacturer,
                    color: characteristics.color,
                    shape: characteristics.shape,
                    imprint: characteristics.imprint
                },
                {
                    id: '2',
                    name: 'Similar Medication',
                    confidence: 0.65,
                    description: 'This may be a similar medication with matching characteristics.',
                    dosage: characteristics.dosage,
                    manufacturer: characteristics.manufacturer,
                    color: characteristics.color,
                    shape: characteristics.shape,
                    imprint: characteristics.imprint
                }
            ];

            setResults(mockResults);
            setPhotoPath('manual-input'); // Placeholder for manual input
            setCurrentScreen('results');
            onResults?.(mockResults);
        } catch (error) {
            console.error('Error processing manual input:', error);
            onError?.('Failed to process manual input');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleBackFromManual = () => {
        if (photoPath && photoPath !== 'manual-input') {
            setCurrentScreen('results');
        } else {
            setCurrentScreen('camera');
        }
    };

    const handleError = (error: string) => {
        onError?.(error);
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'camera':
                return (
                    <CameraView
                        onPhotoTaken={handlePhotoTaken}
                        onError={handleError}
                    />
                );

            case 'results':
                return (
                    <Results
                        photoPath={photoPath!}
                        onRetake={handleRetake}
                        onProcess={handleProcess}
                        onManualInput={handleManualInput}
                        isProcessing={isProcessing}
                        results={results}
                    />
                );

            case 'manual':
                return (
                    <ManualInput
                        onSubmit={handleManualSubmit}
                        onBack={handleBackFromManual}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <View style={styles.container}>
            {renderScreen()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
