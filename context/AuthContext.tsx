"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import authService from "@/services/authService";

interface AuthUser {
  _id: string;
  email: string;
  fullName: string;
  username: string;
  role: string;
  avatarUrl: string;
  isEmailVerified: boolean;
  isActive: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = authService.getToken();

    if (!token) {
      setIsLoading(false);
      return;
    }

    const currentUser = authService.getUser();

    if (currentUser) {
      setUser(currentUser);
    }

    setIsLoading(false);
  }, []);

  const login = async (
    email: string,
    password: string
  ) => {
    setIsLoading(true);

    try {
      const data = await authService.login({
        email,
        password,
      });

      setUser(data.user);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);

    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}