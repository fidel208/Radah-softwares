import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import API from "../services/api";

const AuthContext = createContext(null);

const readStoredClient = () => {
  const storedToken = localStorage.getItem("radah_token");
  const storedClient = localStorage.getItem("radah_client");
  if (!storedToken || !storedClient) return null;
  try {
    return JSON.parse(storedClient);
  } catch {
    localStorage.removeItem("radah_client");
    return null;
  }
};

export function AuthProvider({ children }) {
  const [client, setClient] = useState(() => readStoredClient());
  const [authLoading, setAuthLoading] = useState(
    () => Boolean(localStorage.getItem("radah_token")),
  );

  const persistSession = useCallback((token, loggedClient) => {
    if (token) {
      localStorage.setItem("radah_token", token);
    }
    if (loggedClient) {
      localStorage.setItem("radah_client", JSON.stringify(loggedClient));
      setClient(loggedClient);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("radah_token");
    localStorage.removeItem("radah_client");
    setClient(null);
  }, []);

  const refreshClient = useCallback(async () => {
    const token = localStorage.getItem("radah_token");
    if (!token) {
      setClient(null);
      setAuthLoading(false);
      return null;
    }

    try {
      const response = await API.get("/auth/me");
      const currentClient = response.data?.client || response.data?.user;
      if (currentClient) {
        persistSession(token, currentClient);
        return currentClient;
      }
      logout();
      return null;
    } catch {
      logout();
      return null;
    } finally {
      setAuthLoading(false);
    }
  }, [persistSession, logout]);

  useEffect(() => {
    const token = localStorage.getItem("radah_token");
    if (!token) return;

    let cancelled = false;
    API.get("/auth/me")
      .then((response) => {
        if (cancelled) return;
        const currentClient = response.data?.client || response.data?.user;
        if (currentClient) {
          persistSession(token, currentClient);
        } else {
          logout();
        }
      })
      .catch(() => {
        if (!cancelled) {
          logout();
        }
      })
      .finally(() => {
        if (!cancelled) {
          setAuthLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [persistSession, logout]);

  const login = async (email, password) => {
    const response = await API.post("/auth/login", { email, password });
    const { token, client: loggedClient, user } = response.data;
    const resolvedClient = loggedClient || user;
    persistSession(token, resolvedClient);
    return resolvedClient;
  };

  const register = async (name, email, password) => {
    const response = await API.post("/auth/register", {
      name,
      email,
      password,
    });
    const { token, client: loggedClient, user } = response.data;
    const resolvedClient = loggedClient || user;
    persistSession(token, resolvedClient);
    return resolvedClient;
  };

  const completeGoogleAuth = async (token) => {
    localStorage.setItem("radah_token", token);
    const response = await API.get("/auth/me");
    const resolvedClient = response.data?.client || response.data?.user;
    if (!resolvedClient) {
      logout();
      throw new Error("Unable to load account details.");
    }
    persistSession(token, resolvedClient);
    return resolvedClient;
  };

  return (
    <AuthContext.Provider
      value={{
        client,
        authLoading,
        login,
        register,
        completeGoogleAuth,
        logout,
        refreshClient,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
