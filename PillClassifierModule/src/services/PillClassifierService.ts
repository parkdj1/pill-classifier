import { Platform } from 'react-native';

// API Response Interfaces
export interface PillClassificationResponse {
    success: boolean;
    matches: PillMatch[];
    processingTime?: number;
    imageUrl?: string;
    message?: string;
}

export interface PillMatch {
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

export interface ManualInputData {
    color: string;
    shape: string;
    imprint: string;
    size: string;
    dosage: string;
    manufacturer: string;
    description: string;
    additionalNotes?: string;
}

export interface UploadImageRequest {
    imageUri: string;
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

export interface ManualInputRequest {
    pillData: ManualInputData;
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

export interface ApiError {
    code: string;
    message: string;
    details?: any;
}

// Configuration
interface ServiceConfig {
    baseUrl: string;
    timeout: number;
    retryAttempts: number;
    retryDelay: number;
}

class PillClassifierService {
    private config: ServiceConfig;
    private authToken?: string;

    constructor(config?: Partial<ServiceConfig>) {
        this.config = {
            baseUrl: config?.baseUrl || 'https://api.pillclassifier.com/v1',
            timeout: config?.timeout || 30000, // 30 seconds
            retryAttempts: config?.retryAttempts || 3,
            retryDelay: config?.retryDelay || 1000, // 1 second
        };
    }

    // Set authentication token
    setAuthToken(token: string): void {
        this.authToken = token;
    }

    // Clear authentication token
    clearAuthToken(): void {
        this.authToken = undefined;
    }

    // Upload image for pill classification
    async uploadImage(request: UploadImageRequest): Promise<PillClassificationResponse> {
        return this.makeApiCall<PillClassificationResponse>(
            'POST',
            '/classify/image',
            this.createFormData(request),
            { 'Content-Type': 'multipart/form-data' }
        );
    }

    // Send manual input data for pill classification
    async classifyManualInput(request: ManualInputRequest): Promise<PillClassificationResponse> {
        return this.makeApiCall<PillClassificationResponse>(
            'POST',
            '/classify/manual',
            JSON.stringify(request),
            { 'Content-Type': 'application/json' }
        );
    }

    // Health check endpoint
    async healthCheck(): Promise<{ status: string; version: string }> {
        return this.makeApiCall<{ status: string; version: string }>(
            'GET',
            '/health',
            null
        );
    }

    // Get user's classification history
    async getClassificationHistory(userId: string, limit: number = 10): Promise<{
        history: Array<{
            id: string;
            timestamp: string;
            matches: PillMatch[];
            imageUrl?: string;
            manualInput?: ManualInputData;
        }>;
    }> {
        return this.makeApiCall<{
            history: Array<{
                id: string;
                timestamp: string;
                matches: PillMatch[];
                imageUrl?: string;
                manualInput?: ManualInputData;
            }>;
        }>(
            'GET',
            `/history/${userId}?limit=${limit}`,
            null
        );
    }

    // Private method to create FormData for image upload
    private createFormData(request: UploadImageRequest): FormData {
        const formData = new FormData();

        // Add image file
        formData.append('image', {
            uri: request.imageUri,
            type: 'image/jpeg',
            name: 'pill_image.jpg',
        } as any);

        // Add user context
        if (request.userId) {
            formData.append('userId', request.userId);
        }

        if (request.prescriptionList) {
            formData.append('prescriptionList', JSON.stringify(request.prescriptionList));
        }

        if (request.userPreferences) {
            formData.append('userPreferences', JSON.stringify(request.userPreferences));
        }

        return formData;
    }

    // Private method to make API calls with retry logic and error handling
    private async makeApiCall<T>(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE',
        endpoint: string,
        body: string | FormData | null,
        additionalHeaders?: Record<string, string>
    ): Promise<T> {
        let lastError: ApiError | null = null;

        for (let attempt = 1; attempt <= this.config.retryAttempts; attempt++) {
            try {
                const response = await this.performRequest<T>(
                    method,
                    endpoint,
                    body,
                    additionalHeaders
                );
                return response;
            } catch (error) {
                lastError = this.parseError(error);

                // Don't retry on client errors (4xx)
                if (lastError.code.startsWith('4')) {
                    throw lastError;
                }

                // Don't retry on the last attempt
                if (attempt === this.config.retryAttempts) {
                    throw lastError;
                }

                // Wait before retrying
                await this.delay(this.config.retryDelay * attempt);
            }
        }

        throw lastError || this.createError('UNKNOWN_ERROR', 'An unknown error occurred');
    }

    // Private method to perform the actual HTTP request
    private async performRequest<T>(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE',
        endpoint: string,
        body: string | FormData | null,
        additionalHeaders?: Record<string, string>
    ): Promise<T> {
        const url = `${this.config.baseUrl}${endpoint}`;

        const headers: Record<string, string> = {
            'Accept': 'application/json',
            'User-Agent': `PillClassifierModule/${Platform.OS}/1.0.0`,
            ...additionalHeaders,
        };

        // Add authorization header if token is available
        if (this.authToken) {
            headers['Authorization'] = `Bearer ${this.authToken}`;
        }

        const requestOptions: RequestInit = {
            method,
            headers,
            body,
        };

        // Create a timeout promise
        const timeoutPromise = new Promise<never>((_, reject) => {
            setTimeout(() => {
                reject(new Error('Request timeout'));
            }, this.config.timeout);
        });

        // Race between the request and timeout
        const response = await Promise.race([
            fetch(url, requestOptions),
            timeoutPromise,
        ]);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        } else {
            throw new Error('Invalid response format: expected JSON');
        }
    }

    // Private method to parse errors
    private parseError(error: any): ApiError {
        if (error instanceof Error) {
            // Network errors
            if (error.message.includes('Network request failed')) {
                return this.createError('NETWORK_ERROR', 'Network connection failed');
            }

            if (error.message.includes('Request timeout')) {
                return this.createError('TIMEOUT_ERROR', 'Request timed out');
            }

            // HTTP errors
            if (error.message.includes('HTTP')) {
                const statusMatch = error.message.match(/HTTP (\d+)/);
                const status = statusMatch ? statusMatch[1] : '500';

                switch (status) {
                    case '400':
                        return this.createError('BAD_REQUEST', 'Invalid request data');
                    case '401':
                        return this.createError('UNAUTHORIZED', 'Authentication required');
                    case '403':
                        return this.createError('FORBIDDEN', 'Access denied');
                    case '404':
                        return this.createError('NOT_FOUND', 'Resource not found');
                    case '429':
                        return this.createError('RATE_LIMITED', 'Too many requests');
                    case '500':
                        return this.createError('SERVER_ERROR', 'Internal server error');
                    case '502':
                    case '503':
                    case '504':
                        return this.createError('SERVICE_UNAVAILABLE', 'Service temporarily unavailable');
                    default:
                        return this.createError('HTTP_ERROR', `HTTP error: ${status}`);
                }
            }

            // Generic error
            return this.createError('UNKNOWN_ERROR', error.message);
        }

        return this.createError('UNKNOWN_ERROR', 'An unknown error occurred');
    }

    // Private method to create standardized errors
    private createError(code: string, message: string, details?: any): ApiError {
        return {
            code,
            message,
            details,
        };
    }

    // Private method to delay execution
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Utility method to validate image before upload
    validateImage(imageUri: string): { isValid: boolean; error?: string } {
        if (!imageUri) {
            return { isValid: false, error: 'Image URI is required' };
        }

        // Check if it's a valid file URI
        if (!imageUri.startsWith('file://') && !imageUri.startsWith('content://')) {
            return { isValid: false, error: 'Invalid image URI format' };
        }

        return { isValid: true };
    }

    // Utility method to validate manual input data
    validateManualInput(data: ManualInputData): { isValid: boolean; errors: string[] } {
        const errors: string[] = [];

        if (!data.color?.trim()) {
            errors.push('Color is required');
        }

        if (!data.shape?.trim()) {
            errors.push('Shape is required');
        }

        if (!data.imprint?.trim()) {
            errors.push('Imprint is required');
        }

        if (!data.dosage?.trim()) {
            errors.push('Dosage is required');
        }

        return {
            isValid: errors.length === 0,
            errors,
        };
    }
}

// Export singleton instance
export const pillClassifierService = new PillClassifierService();

// Export the class for custom instances
export default PillClassifierService;
