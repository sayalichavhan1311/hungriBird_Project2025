// frontend/api-service.js
class ApiService {
    constructor() {
        this.baseURL = 'http://localhost:8000/api';
        this.token = localStorage.getItem('authToken');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('authToken', token);
    }

    removeToken() {
        this.token = null;
        localStorage.removeItem('authToken');
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(this.token && { 'Authorization': `Bearer ${this.token}` }),
                ...options.headers,
            },
            ...options,
        };

        if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Auth methods
    async login(email, password) {
        const result = await this.request('/auth/login', {
            method: 'POST',
            body: { email, password }
        });
        
        if (result.token) {
            this.setToken(result.token);
        }
        
        return result;
    }

    async register(userData) {
        const result = await this.request('/auth/register', {
            method: 'POST',
            body: userData
        });
        
        if (result.token) {
            this.setToken(result.token);
        }
        
        return result;
    }

    async getCurrentUser() {
        return await this.request('/auth/me');
    }

    // Job methods
    async getJobs(filters = {}) {
        const params = new URLSearchParams();
        Object.keys(filters).forEach(key => {
            if (filters[key]) {
                params.append(key, filters[key]);
            }
        });
        
        return await this.request(`/jobs?${params.toString()}`);
    }

    async getRecommendedJobs() {
        return await this.request('/jobs/recommended');
    }
}

// Update your auth.js to use this API service
class Auth {
    constructor() {
        this.currentUser = null;
        this.isAdmin = false;
        this.api = new ApiService();
        this.loadCurrentUser();
    }

    async loadCurrentUser() {
        const storedUser = sessionStorage.getItem('currentUser');
        if (storedUser && this.api.token) {
            try {
                const result = await this.api.getCurrentUser();
                this.currentUser = result.user;
                this.isAdmin = result.user.role === 'admin';
                sessionStorage.setItem('currentUser', JSON.stringify(result.user));
                sessionStorage.setItem('isAdmin', this.isAdmin);
            } catch (error) {
                this.logout();
            }
        }
    }

    async login(email, password) {
        try {
            const result = await this.api.login(email, password);
            
            if (result.token && result.user) {
                this.currentUser = result.user;
                this.isAdmin = result.user.role === 'admin';
                
                sessionStorage.setItem('currentUser', JSON.stringify(result.user));
                sessionStorage.setItem('isAdmin', this.isAdmin);
                
                return { success: true, message: 'Login successful', user: result.user };
            }
        } catch (error) {
            return { success: false, message: error.message || 'Login failed' };
        }
    }

    async register(userData) {
        try {
            const result = await this.api.register(userData);
            
            if (result.token && result.user) {
                this.currentUser = result.user;
                this.isAdmin = result.user.role === 'admin';
                
                sessionStorage.setItem('currentUser', JSON.stringify(result.user));
                sessionStorage.setItem('isAdmin', this.isAdmin);
                
                return { success: true, message: 'Registration successful', user: result.user };
            }
        } catch (error) {
            return { success: false, message: error.message || 'Registration failed' };
        }
    }

    async getJobs(filters = {}) {
        try {
            const result = await this.api.getJobs(filters);
            return result.jobs || [];
        } catch (error) {
            console.error('Error fetching jobs:', error);
            return [];
        }
    }

    async getRecommendedJobs() {
        try {
            const result = await this.api.getRecommendedJobs();
            return result.jobs || [];
        } catch (error) {
            console.error('Error fetching recommended jobs:', error);
            return [];
        }
    }

    logout() {
        this.currentUser = null;
        this.isAdmin = false;
        this.api.removeToken();
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('isAdmin');
    }

    isLoggedIn() {
        return this.currentUser !== null && this.api.token !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isUserAdmin() {
        return this.isAdmin;
    }

    getUserResumes() {
        if (!this.currentUser || !this.currentUser.resume_filename) {
            return [];
        }
        return [{
            filename: this.currentUser.resume_filename,
            skills: this.currentUser.resume_skills ? JSON.parse(this.currentUser.resume_skills) : []
        }];
    }
}

const auth = new Auth();