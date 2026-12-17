import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { TokenUtils } from '../utils/tokenUtils';
const TokenExpiryHandler = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) return;

        const check = () => {
            // if both access token and refresh token are gone/expired → force logout
            const accessExpired  = TokenUtils.isTokenExpired(user.token);
            const refreshExpired = TokenUtils.isTokenExpired(user.refreshToken, 0); // no buffer for refresh

            if (accessExpired && refreshExpired) {
                logout();
                navigate('/login');
            }
        };

        check();
        const id = setInterval(check, 30000);
        return () => clearInterval(id);
    }, [user, logout, navigate]);

    return children;
};

export default TokenExpiryHandler;
