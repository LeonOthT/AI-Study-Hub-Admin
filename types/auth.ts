export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  _id: string;
  email: string;
  fullName: string;
  username: string;
  role: string;
  avatarUrl: string;
  isEmailVerified: boolean;
  isActive: boolean;
}

export interface LoginResponse {
  message: string;
  data: {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: User;
  };
}