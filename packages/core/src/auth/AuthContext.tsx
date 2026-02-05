import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { User, Token, AuthState } from "./types";

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check for stored auth on mount
    const checkAuth = () => {
      const storedToken = localStorage.getItem("auth_token");
      const storedUser = localStorage.getItem("auth_user");
      if (storedToken && storedUser) {
        setAuthState({
          user: JSON.parse(storedUser),
          token: { accessToken: storedToken },
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        setAuthState((prev) => ({ ...prev, isLoading: false }));
      }
    };
    
    checkAuth();
    
    // Listen for auth events from MFEs
    const handleAuthLogin = (event: Event) => {
      const customEvent = event as CustomEvent<{ user: User; token: Token }>;
      const { user, token } = customEvent.detail;
      localStorage.setItem("auth_token", token.accessToken);
      localStorage.setItem("auth_user", JSON.stringify(user));
      setAuthState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
    };
    
    window.addEventListener("auth:login", handleAuthLogin);
    
    return () => {
      window.removeEventListener("auth:login", handleAuthLogin);
    };
  }, []);

  const login = async (email: string, password: string) => {
    // Placeholder login logic - replace with actual API call
    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
      role: "user",
    };
    const mockToken: Token = {
      accessToken: "mock_token_" + Date.now(),
    };

    localStorage.setItem("auth_token", mockToken.accessToken);
    localStorage.setItem("auth_user", JSON.stringify(mockUser));

    setAuthState({
      user: mockUser,
      token: mockToken,
      isAuthenticated: true,
      isLoading: false,
    });
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  const updateUser = (user: User) => {
    localStorage.setItem("auth_user", JSON.stringify(user));
    setAuthState((prev) => ({ ...prev, user }));
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Fallback: read from localStorage directly if context not available
    // This handles the case where MFEs are loaded but context isn't shared
    const [authState, setAuthState] = React.useState(() => {
      const storedToken = localStorage.getItem("auth_token");
      const storedUser = localStorage.getItem("auth_user");
      return {
        user: storedUser ? JSON.parse(storedUser) : null,
        token: storedToken ? { accessToken: storedToken } : null,
        isAuthenticated: !!storedToken,
        isLoading: false,
      };
    });

    React.useEffect(() => {
      const handleAuthLogin = (event: Event) => {
        const customEvent = event as CustomEvent<{ user: User; token: Token }>;
        const { user, token } = customEvent.detail;
        setAuthState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      };

      const handleAuthLogout = () => {
        setAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      };

      window.addEventListener("auth:login", handleAuthLogin);
      window.addEventListener("auth:logout", handleAuthLogout);

      return () => {
        window.removeEventListener("auth:login", handleAuthLogin);
        window.removeEventListener("auth:logout", handleAuthLogout);
      };
    }, []);
    
    return {
      ...authState,
      login: async (email: string, password: string) => {
        const mockUser = {
          id: "1",
          email,
          name: email.split("@")[0],
          role: "user",
        };
        const mockToken = {
          accessToken: "mock_token_" + Date.now(),
        };
        localStorage.setItem("auth_token", mockToken.accessToken);
        localStorage.setItem("auth_user", JSON.stringify(mockUser));
        window.dispatchEvent(new CustomEvent("auth:login", { detail: { user: mockUser, token: mockToken } }));
        setAuthState({
          user: mockUser,
          token: mockToken,
          isAuthenticated: true,
          isLoading: false,
        });
      },
      logout: () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
        window.dispatchEvent(new CustomEvent("auth:logout"));
        setAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },
      updateUser: (user: User) => {
        localStorage.setItem("auth_user", JSON.stringify(user));
        window.dispatchEvent(new CustomEvent("auth:update", { detail: { user } }));
        setAuthState((prev) => ({ ...prev, user }));
      },
    };
  }
  return context;
};
