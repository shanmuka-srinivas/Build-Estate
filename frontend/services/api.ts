import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            if (typeof window !== 'undefined' && !window.location.pathname.includes('/admin/login')) {
                window.location.href = '/admin/login';
            }
        }
        return Promise.reject(error);
    }
);

// ============== Authentication ==============

export const authAPI = {
    login: async (username: string, password: string) => {
        const params = new URLSearchParams();
        params.append('username', username);
        params.append('password', password);

        const response = await api.post('/api/auth/login', params, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get('/api/auth/me');
        return response.data;
    },
};

// ============== Properties ==============

export const propertyAPI = {
    getAll: async (filters: any = {}) => {
        const response = await api.get('/api/properties', { params: filters });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/api/properties/${id}`);
        return response.data;
    },

    create: async (data: any) => {
        const response = await api.post('/api/properties', data);
        return response.data;
    },

    update: async (id: string, data: any) => {
        const response = await api.put(`/api/properties/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/api/properties/${id}`);
        return response.data;
    },
};

// ============== Inquiries ==============

export const inquiryAPI = {
    getAll: async (filters: any = {}) => {
        const response = await api.get('/api/inquiries', { params: filters });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/api/inquiries/${id}`);
        return response.data;
    },

    create: async (data: any) => {
        const response = await api.post('/api/inquiries', data);
        return response.data;
    },

    updateStatus: async (id: string, status: string) => {
        const response = await api.put(`/api/inquiries/${id}`, { status });
        return response.data;
    },
};

// ============== Portfolio ==============

export const portfolioAPI = {
    getAll: async (filters: any = {}) => {
        const response = await api.get('/api/portfolio', { params: filters });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/api/portfolio/${id}`);
        return response.data;
    },

    create: async (data: any) => {
        const response = await api.post('/api/portfolio', data);
        return response.data;
    },

    update: async (id: string, data: any) => {
        const response = await api.put(`/api/portfolio/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/api/portfolio/${id}`);
        return response.data;
    },
};

export default api;
