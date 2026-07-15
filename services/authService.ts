import api from "@/lib/api";
import { LoginRequest, LoginResponse } from "@/types/auth";

class AuthService {
  async login(payload: LoginRequest) {
    const response = await api.post<LoginResponse>(
      "/account/login",
      payload
    );

    const { accessToken, user } = response.data.data;

    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("user", JSON.stringify(user));

    return response.data.data;
  }

  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
  }

  getToken() {
    if (typeof window === "undefined") return null;

    return localStorage.getItem("accessToken");
  }

  getUser() {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem("user");

    if (!user) return null;

    return JSON.parse(user);
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export default new AuthService();