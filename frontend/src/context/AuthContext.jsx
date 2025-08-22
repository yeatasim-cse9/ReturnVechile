import { createContext, useContext, useEffect, useState } from "react";
import { authAPI, auth } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        if (auth.isAuthenticated()) {
          const response = await authAPI.getCurrentUser();
          setCurrentUser(response.data.user);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        auth.removeToken();
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Register function
  const signUp = async (userData) => {
    try {
      setError("");
      const response = await authAPI.register(userData);

      auth.setToken(response.data.token);
      setCurrentUser(response.data.user);

      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Login function
  const login = async (credentials) => {
    try {
      setError("");
      const response = await authAPI.login(credentials);

      auth.setToken(response.data.token);
      setCurrentUser(response.data.user);

      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Google Sign-in (Firebase) - Keep existing functionality
  const signInWithGoogle = async () => {
    // Keep your existing Firebase Google sign-in code
    // You can integrate this with backend later if needed
  };

  // Logout function
  const logout = () => {
    auth.removeToken();
    setCurrentUser(null);
    setError("");
  };

  // Update profile
  const updateProfile = async (profileData) => {
    try {
      setError("");
      const response = await authAPI.updateProfile(profileData);
      setCurrentUser(response.data.user);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  const value = {
    currentUser,
    signUp,
    login,
    signInWithGoogle,
    logout,
    updateProfile,
    error,
    setError,
    isAuthenticated: auth.isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
