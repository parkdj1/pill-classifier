import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import type { ManualInputData } from './services/PillClassifierService';

interface ManualInputProps {
    onSubmit: (data: ManualInputData) => void;
    onBack: () => void;
    isProcessing: boolean;
    error: string | null;
}

export const ManualInput: React.FC<ManualInputProps> = ({
    onSubmit,
    onBack,
    isProcessing,
    error,
}) => {
    const [characteristics, setCharacteristics] = useState<ManualInputData>({
        color: '',
        shape: '',
        imprint: '',
        size: '',
        dosage: '',
        manufacturer: '',
        description: '',
    });

    const handleInputChange = (field: keyof ManualInputData, value: string) => {
        setCharacteristics(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = () => {
        // Validate required fields
        const requiredFields = ['color', 'shape', 'imprint'];
        const missingFields = requiredFields.filter(field => !characteristics[field as keyof ManualInputData]);

        if (missingFields.length > 0) {
            Alert.alert(
                'Missing Information',
                `Please fill in the following required fields: ${missingFields.join(', ')}`,
                [{ text: 'OK' }]
            );
            return;
        }

        onSubmit(characteristics);
    };

    const isFormValid = characteristics.color && characteristics.shape && characteristics.imprint;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manual Input</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.description}>
                    Enter the pill characteristics to help identify the medication
                </Text>

                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>Error: {error}</Text>
                    </View>
                )}

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Color *</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.color}
                            onChangeText={(value) => handleInputChange('color', value)}
                            placeholder="e.g., White, Blue, Red"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Shape *</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.shape}
                            onChangeText={(value) => handleInputChange('shape', value)}
                            placeholder="e.g., Round, Oval, Rectangle"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Imprint/Markings *</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.imprint}
                            onChangeText={(value) => handleInputChange('imprint', value)}
                            placeholder="e.g., ABC 123, Logo, Numbers"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Size</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.size}
                            onChangeText={(value) => handleInputChange('size', value)}
                            placeholder="e.g., Small, Medium, Large"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Dosage</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.dosage}
                            onChangeText={(value) => handleInputChange('dosage', value)}
                            placeholder="e.g., 500mg, 10mg"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Manufacturer</Text>
                        <TextInput
                            style={styles.input}
                            value={characteristics.manufacturer}
                            onChangeText={(value) => handleInputChange('manufacturer', value)}
                            placeholder="e.g., Pfizer, Johnson & Johnson"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Additional Description</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            value={characteristics.description}
                            onChangeText={(value) => handleInputChange('description', value)}
                            placeholder="Any other identifying features..."
                            placeholderTextColor="#999"
                            multiline
                            numberOfLines={3}
                        />
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.submitButton,
                        (!isFormValid || isProcessing) && styles.submitButtonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={!isFormValid || isProcessing}
                >
                    {isProcessing ? (
                        <View style={styles.processingContainer}>
                            <ActivityIndicator size="small" color="#fff" />
                            <Text style={styles.submitButtonText}>Processing...</Text>
                        </View>
                    ) : (
                        <Text style={[
                            styles.submitButtonText,
                            (!isFormValid || isProcessing) && styles.submitButtonTextDisabled,
                        ]}>
                            Search Pills
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
        backgroundColor: '#fff',
    },
    backButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    backButtonText: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '500',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    placeholder: {
        width: 60,
    },
    content: {
        flex: 1,
        padding: 16,
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
        lineHeight: 20,
    },
    form: {
        gap: 20,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 16,
        color: '#333',
        backgroundColor: '#f8f9fa',
    },
    textArea: {
        height: 80,
        paddingTop: 12,
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
        backgroundColor: '#fff',
    },
    submitButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    submitButtonDisabled: {
        backgroundColor: '#e9ecef',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    submitButtonTextDisabled: {
        color: '#999',
    },
    errorContainer: {
        backgroundColor: '#ffebee',
        borderRadius: 8,
        padding: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#ef5350',
    },
    errorText: {
        color: '#d32f2f',
        fontSize: 14,
        fontWeight: '500',
    },
    processingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
});
