import React, { createContext, useState, useEffect } from 'react';
import { signup as apiSignup } from '../api/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [token, setToken] = useState(() => localStorage.getItem('authToken'));

    useEffect(() => {
        const validateToken = () => {
            if (token) {
                try {
                    const { userDetails } = parseJwt(token);
                    if (userDetails) {
                        setUser(userDetails);
                    } else {
                        throw new Error("Invalid token payload");
                    }
                } catch (err) {
                    console.error("Invalid token:", err);
                    logout();
                }
            }
            setIsLoading(false);
        };
        validateToken();
    }, [token]);

    const login = async (email, password) => {
        let simulatedToken;
        let userDetails;

        if (email === 'admin@bank.com' && password === 'admin123') {
            userDetails = {
                customerId: 1, name: "Admin User", email: "admin@bank.com", role: 'ADMIN'
            };
            simulatedToken = btoa(JSON.stringify({ userDetails }));
        } else if (email === 'user@bank.com' && password === 'user123') {
            userDetails = {
                customerId: 2, name: "Normal User", email: "user@bank.com", role: 'USER'
            };
            simulatedToken = btoa(JSON.stringify({ userDetails }));
        } else {
            throw new Error("Invalid credentials");
        }

        setToken(simulatedToken);
        setUser(userDetails);
        localStorage.setItem('authToken', simulatedToken);
    };

    const signup = async (customerData) => {
        // This now calls our MOCKED apiSignup
        const { customer } = await apiSignup(customerData); 
        
        const userDetails = { ...customer, role: 'USER' };
        const simulatedToken = btoa(JSON.stringify({ userDetails }));
        
        setToken(simulatedToken);
        setUser(userDetails);
        localStorage.setItem('authToken', simulatedToken);
        
        return customer;
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('authToken');
    };

    // --- NEW FUNCTION ---
    // This function allows ProfilePage to update the context
    const updateUser = (newUserData) => {
        console.log("MOCK: Updating user in context", newUserData);
        // We only update the user object, not the token
        // In a real app, you might refetch or re-validate
        const updatedUser = { ...user, ...newUserData };
        setUser(updatedUser);

        // Also update the token in localStorage to persist changes
        const simulatedToken = btoa(JSON.stringify({ userDetails: updatedUser }));
        setToken(simulatedToken);
        localStorage.setItem('authToken', simulatedToken);
    };
    
    const parseJwt = (token) => {
        try {
            return JSON.parse(atob(token));
        } catch (e) {
            return null;
        }
    };

    return (
        <AuthContext.Provider value={{ user, token, isLoading, login, logout, signup, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;