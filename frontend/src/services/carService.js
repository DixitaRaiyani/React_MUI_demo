import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || '/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for adding auth tokens (if needed in future)
api.interceptors.request.use(
    (config) => {
        // Add auth token if available
        // const token = localStorage.getItem('authToken');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling errors globally
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('API Error:', error.response?.data || error.message);

        // Handle specific error codes
        if (error.response?.status === 404) {
            console.error('Resource not found');
        } else if (error.response?.status === 500) {
            console.error('Server error occurred');
        }

        return Promise.reject(error);
    }
);

class CarService {
    /**
     * Get all cars with pagination, search, and filtering
     */
    async getCars(params = {}) {
        const {
            page = 1,
            limit = 50,
            search = '',
            sortBy = 'id',
            sortOrder = 'ASC',
            filters = {}
        } = params;

        // Build query parameters
        const queryParams = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            sortBy,
            sortOrder,
        });

        // Add search parameter
        if (search && search.trim()) {
            queryParams.append('search', search.trim());
        }

        // Add filter parameters
        Object.entries(filters).forEach(([column, filterConfig]) => {
            if (filterConfig && filterConfig.value !== null && filterConfig.value !== undefined && filterConfig.value !== '') {
                queryParams.append(`filter_${column}`, filterConfig.value);
                queryParams.append(`filterType_${column}`, filterConfig.type || 'contains');
            }
        });

        try {
            const response = await api.get(`/cars?${queryParams.toString()}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Get a single car by ID
     */
    async getCarById(id) {
        try {
            const response = await api.get(`/cars/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Create a new car
     */
    async createCar(carData) {
        try {
            const response = await api.post('/cars', carData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Update a car
     */
    async updateCar(id, carData) {
        try {
            const response = await api.put(`/cars/${id}`, carData);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Delete a car
     */
    async deleteCar(id) {
        try {
            const response = await api.delete(`/cars/${id}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Search cars
     */
    async searchCars(query, limit = 20) {
        try {
            const response = await api.get(`/cars/search?q=${encodeURIComponent(query)}&limit=${limit}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Get filter options for a specific column
     */
    async getFilterOptions(column) {
        try {
            const response = await api.get(`/cars/filters/${column}`);
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Get statistics about car data
     */
    async getStatistics() {
        try {
            const response = await api.get('/cars/stats');
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Test API connection
     */
    async testConnection() {
        try {
            const response = await api.get('/health');
            return response.data;
        } catch (error) {
            throw this.handleError(error);
        }
    }

    /**
     * Handle API errors consistently
     */
    handleError(error) {
        const errorMessage = error.response?.data?.message || error.message || 'An unexpected error occurred';
        const errorCode = error.response?.status || 500;

        return {
            message: errorMessage,
            code: errorCode,
            details: error.response?.data || null
        };
    }
}

// Create and export service instance
const carService = new CarService();
export default carService;

// Export specific methods for easier importing
export const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
    searchCars,
    getFilterOptions,
    getStatistics,
    testConnection
} = carService;
