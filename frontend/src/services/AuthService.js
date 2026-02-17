const API_URL = 'https://manufacturingerp-production.up.railway.app/api';
const CSRF_TOKEN = 'xss5ELSDGbuQUnwa83cKfObFYWx59AESz8aG8xbESq0i9uOpOsp6PXPISrAjjxMe';

const AuthService = {
    /**
     * Authenticate user with username and password
     */
    async login(username, password) {
        try {
            const response = await fetch(`${API_URL}/token/`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRFTOKEN': CSRF_TOKEN
                },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Login failed');
            }

            const data = await response.json();

            // Store tokens in local storage
            if (data.access) {
                localStorage.setItem('access_token', data.access);
            }
            if (data.refresh) {
                localStorage.setItem('refresh_token', data.refresh);
            }

            return data;
        } catch (error) {
            console.error('Login Error:', error);
            throw error;
        }
    },

    /**
     * Refresh the access token using the refresh token
     */
    async refreshToken() {
        const refresh = localStorage.getItem('refresh_token');
        if (!refresh) {
            throw new Error('No refresh token available');
        }

        try {
            const response = await fetch(`${API_URL}/token/refresh/`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRFTOKEN': CSRF_TOKEN
                },
                body: JSON.stringify({ refresh }),
            });

            if (!response.ok) {
                this.logout();
                throw new Error('Failed to refresh token');
            }

            const data = await response.json();
            if (data.access) {
                localStorage.setItem('access_token', data.access);
            }
            return data;
        } catch (error) {
            console.error('Token Refresh Error:', error);
            this.logout();
            throw error;
        }
    },

    /**
     * Get the stored access token
     */
    getAccessToken() {
        return localStorage.getItem('access_token');
    },

    /**
     * Check if the user is authenticated
     */
    isAuthenticated() {
        return !!localStorage.getItem('access_token');
    },

    /**
     * Remove tokens and log out
     */
    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
    }
};

export default AuthService;
