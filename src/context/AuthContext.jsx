import React, { createContext, useContext, useState, useEffect } from "react";
import { API_CONFIG } from "../config";
import { UserService } from "../service/userService";
import { useDispatch } from "react-redux";
import { userLogin } from "../redux/feature/login/loginSlice";

const AuthContext = createContext();

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [success, setSuccess] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const token = localStorage.getItem(API_CONFIG.TOKEN_KEY);
      const savedUser = localStorage.getItem("user");
      const urlParams = new URLSearchParams(window.location.search);
      const tokenFromQuery = urlParams.get("token");
      const authToken = token || tokenFromQuery;
      if (authToken && !success) {
        try {
          const response = await UserService.getMyUser();
          if (response.success) {
            const user = response.user?.user || {};
            login(user, authToken, authToken);
            dispatch(userLogin(user));
            window.history.replaceState(
              {},
              document.title,
              window.location.pathname
            );
            setSuccess(true);
          } else {
            throw new Error(response.error);
          }
        } catch (error) {
          console.error("Failed to validate user, logging out", error);
          setIsAuthenticated(false);
          logout();
        }
      } else {
        if (token && savedUser) {
          setUser(JSON.parse(savedUser));
          setIsAuthenticated(true);
        }
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  const login = (userData, token, refreshToken) => {
    localStorage.setItem(API_CONFIG.TOKEN_KEY, token);
    localStorage.setItem(API_CONFIG.REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem(API_CONFIG.TOKEN_KEY);
    localStorage.removeItem(API_CONFIG.REFRESH_TOKEN_KEY);
    localStorage.removeItem("user");
    localStorage.removeItem("reduxState");
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
