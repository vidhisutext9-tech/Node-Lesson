import { createContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api";
import { storage } from "../utils/storage";

export const AuthContext = createContext(null);

const TOKEN_KEY = "ecom_token";
const USER_KEY = "ecom_user";

export const AuthProvider = ({ children, showToast }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => storage.get(USER_KEY, null));
  const [loading, setLoading] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  const persistSession = (nextToken, nextUser) => {
    localStorage.setItem(TOKEN_KEY, nextToken);
    storage.set(USER_KEY, nextUser);
    setToken(nextToken);
    setUser(nextUser);
  };

  const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    storage.remove(USER_KEY);
    setToken(null);
    setUser(null);
  };

  const fetchProfile = async () => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      setAuthReady(true);
      return null;
    }

    try {
      const response = await authApi.profile();
      setUser(response.data.user);
      storage.set(USER_KEY, response.data.user);
      return response.data.user;
    } catch (error) {
      clearSession();
      showToast(error.message, "error");
      return null;
    } finally {
      setAuthReady(true);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const register = async (payload) => {
    setLoading(true);
    try {
      const response = await authApi.register(payload);
      persistSession(response.data.token, response.data.user);
      showToast("Account created successfully", "success");
      return response.data.user;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const response = await authApi.login(payload);
      persistSession(response.data.token, response.data.checkUser);
      showToast("Welcome back", "success");
      return response.data.checkUser;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (payload) => {
    setLoading(true);
    try {
      await authApi.updateProfile(payload);
      const refreshed = await fetchProfile();
      showToast("Profile updated", "success");
      return refreshed;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Keep local logout resilient even if backend session cleanup fails.
    } finally {
      clearSession();
      showToast("Logged out", "success");
    }
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      authReady,
      register,
      login,
      logout,
      updateProfile,
      refreshProfile: fetchProfile,
    }),
    [token, user, loading, authReady],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
