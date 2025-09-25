import { HttpClient } from '../lib/http-client';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ApiResponse
} from '../types';

export class AuthService {
  constructor(private httpClient: HttpClient) {}

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.httpClient.post<ApiResponse<LoginResponse>>(
      '/auth/login',
      credentials
    );
    return response.data.data;
  }

  async register(userData: RegisterRequest): Promise<LoginResponse> {
    const response = await this.httpClient.post<ApiResponse<LoginResponse>>(
      '/auth/register',
      userData
    );
    return response.data.data;
  }

  async refreshToken(): Promise<{ accessToken: string; refreshToken: string }> {
    const response = await this.httpClient.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
      '/auth/refresh'
    );
    return response.data.data;
  }

  async logout(): Promise<void> {
    await this.httpClient.post('/auth/logout');
  }

  async me(): Promise<any> {
    const response = await this.httpClient.get<ApiResponse<any>>('/auth/me');
    return response.data.data;
  }

  async forgotPassword(email: string): Promise<void> {
    await this.httpClient.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await this.httpClient.post('/auth/reset-password', { token, password });
  }
}