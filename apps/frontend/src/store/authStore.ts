import { create } from "zustand";
import type { AuthUser } from "../types/auth";

const STORAGE_KEY = "pulse-ledger-token";

type AuthStore = {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
  hydrate: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  hydrate: () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const { token, user } = JSON.parse(raw) as { token: string; user: AuthUser };
        set({ token, user, isAuthenticated: true });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  },

  setAuth: (token, user) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    window.localStorage.removeItem(STORAGE_KEY);
    set({ token: null, user: null, isAuthenticated: false });
  }
}));
