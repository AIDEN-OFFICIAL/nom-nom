"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type AuthView = "login" | "signup";

interface AuthModalContextType {
  isOpen: boolean;
  view: AuthView;
  openLogin: () => void;
  openSignup: () => void;
  close: () => void;
}

const AuthModalContext = createContext<AuthModalContextType | null>(null);

export function AuthModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<AuthView>("login");

  const openLogin = () => {
    setView("login");
    setIsOpen(true);
  };

  const openSignup = () => {
    setView("signup");
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  return (
    <AuthModalContext.Provider
      value={{
        isOpen,
        view,
        openLogin,
        openSignup,
        close,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);

  if (!context) {
    throw new Error(
      "useAuthModal must be used within AuthModalProvider"
    );
  }

  return context;
}