import type { AuthResponse, LoginPayload, RegisterPayload } from "../types/auth";
import { api } from "./api";

type ApiResponse<T> = { data: T };

export const authService = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const res = await api<ApiResponse<AuthResponse>>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return res.data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const res = await api<ApiResponse<AuthResponse>>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return res.data;
  },

  me: async () => {
    const res = await api<ApiResponse<{ id: string; email: string }>>("/auth/me");
    return res.data;
  }
};
