"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api, initCsrf } from "./api";
import type { AuthContextType, RegisterData, User } from "./types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async (): Promise<User | null> => {
    try {
      const res = await api("/api/user");
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = await res.json();
      const next: User = data.user ?? data;
      setUser(next);
      return next;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setIsLoading(false));
  }, [refreshUser]);

  const login = useCallback(
    async (email: string, password: string): Promise<User> => {
      await initCsrf();
      const res = await api("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || "Login failed");
      }
      const data = await res.json();
      const next: User = data.user ?? data;
      setUser(next);
      return next;
    },
    [],
  );

  const register = useCallback(async (data: RegisterData): Promise<User> => {
    await initCsrf();
    const res = await api("/api/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || "Registration failed");
    }
    const body = await res.json();
    const next: User = body.user ?? body;
    setUser(next);
    return next;
  }, []);

  const logout = useCallback(async () => {
    await initCsrf();
    await api("/api/logout", { method: "POST" });
    setUser(null);
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isLoading,
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, isLoading, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

/**
 * Single source of truth for where a user lands after authenticating.
 * Used by login + register so behavior stays consistent.
 */
export function homePathForUser(user: User | null): string {
  const role = user?.roles?.[0]?.name;
  if (role === "admin") return "/admin";
  if (role === "mech") return "/mech";
  return "/dashboard";
}
