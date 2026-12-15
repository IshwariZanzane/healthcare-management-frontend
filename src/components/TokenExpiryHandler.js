import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { TokenUtils } from '../utils/tokenUtils';
import axios from 'axios';
import './TokenExpiryHandler.css';

const TokenExpiryHandler = ({ children }) => {
    const { user, logout, updateToken } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) return;

        const handleTokenExpiry = async () => {
            if (!user.token || TokenUtils.isTokenExpired(user.token)) {
                if (user.refreshToken) {
                    try {
                        const res = await axios.post('http://localhost:8080/users/refresh', {
                            refreshToken: user.refreshToken,
                        });
                        updateToken(res.data.accessToken);
                    } catch {
                        logout();
                        navigate('/login');
                    }
                } else {
                    logout();
                    navigate('/login');
                }
            }
        };

        handleTokenExpiry();
        const intervalId = setInterval(handleTokenExpiry, 30000);
        return () => clearInterval(intervalId);
    }, [user, logout, updateToken, navigate]);

    return children;
};

export default TokenExpiryHandler;
