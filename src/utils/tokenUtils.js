import { jwtDecode } from 'jwt-decode';

export const TokenUtils = {

    decodeToken: (token) => {
        try {
            return jwtDecode(token);
        } catch (error) {
            console.error('Error decoding token:', error);
            return null;
        }
    },

    isTokenExpired: (token, bufferSeconds = 30) => {
        if (!token) return true;
        const decoded = TokenUtils.decodeToken(token);
        if (!decoded || !decoded.exp) return true;
        const currentTime = Math.floor(Date.now() / 1000);
        return decoded.exp - currentTime <= bufferSeconds;
    },

    getTimeUntilExpiry: (token) => {
        if (!token) return 0;
        const decoded = TokenUtils.decodeToken(token);
        if (!decoded || !decoded.exp) return 0;
        const currentTime = Math.floor(Date.now() / 1000);
        return Math.max(0, decoded.exp - currentTime);
    },

    saveUserData: (userData) => {
        localStorage.setItem('hms_user', JSON.stringify(userData));
    },

    getUserData: () => {
        const saved = localStorage.getItem('hms_user');
        return saved ? JSON.parse(saved) : null;
    },

    clearUserData: () => {
        localStorage.removeItem('hms_user');
    }
};
