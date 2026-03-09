import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch the current user when the application loads
    useEffect(() => {
        checkUserSession();
    }, []);

    const checkUserSession = async () => {
        try {
            const response = await api.get('api/user');
            setUser(response.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Initialize CSRF protection required by Laravel Sanctum
    const csrf = () => api.get('sanctum/csrf-cookie');

    const login = async ({ email, password }) => {
        await csrf();
        try {
            await api.post('api/login', { email, password });
            await checkUserSession();
            return { success: true };
        } catch (error) {
            return {
                success: false,
                errors: error.response?.data?.errors || { email: ['Login failed.'] }
            };
        }
    };

    const register = async ({ name, email, password }) => {
        await csrf();
        try {
            await api.post('api/register', { name, email, password });
            await checkUserSession();
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                errors: error.response?.data?.errors || { email: ['Registration failed.'] } 
            };
        }
    };

    const logout = async () => {
        try {
            // For Laravel Sanctum, we need to call the correct logout endpoint
            // Sanctum doesn't have a built-in logout method on RequestGuard
            // We'll call a custom logout route that invalidates the token
            await api.post('api/logout');
        } catch (error) {
            console.error("Backend logout failed:", error.response?.status, error.response?.data);
            
            // If backend fails, still logout on client side
            if (error.response?.status === 500 || error.response?.status === 404) {
                console.warn("Backend logout failed, performing client-side logout");
            }
        } finally {
            // Always clear user state on client side
            setUser(null);
            // Clear any stored tokens/cookies if they exist
            document.cookie = "laravel_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            // Also clear any Sanctum cookies
            document.cookie = "sanctum_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
