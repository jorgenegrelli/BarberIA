import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export interface HttpClientConfig {
  baseURL: string;
  timeout?: number;
  retries?: number;
}

export class HttpClient {
  private instance: AxiosInstance;
  private retries: number;

  constructor(config: HttpClientConfig) {
    this.retries = config.retries || 3;

    this.instance = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 30000, // 30s timeout to prevent 499 errors
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor for auth token
    this.instance.interceptors.request.use(
      (config) => {
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling and retries
    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // Handle 499 (client closed connection) and similar errors with retry
        if (
          (error.code === 'ECONNABORTED' ||
           error.response?.status === 499 ||
           error.response?.status === 502 ||
           error.response?.status === 503 ||
           error.response?.status === 504) &&
          !originalRequest._retry &&
          originalRequest._retryCount < this.retries
        ) {
          originalRequest._retry = true;
          originalRequest._retryCount = (originalRequest._retryCount || 0) + 1;

          // Exponential backoff: wait 1s, 2s, 4s...
          const delay = Math.pow(2, originalRequest._retryCount) * 1000;
          await this.sleep(delay);

          return this.instance(originalRequest);
        }

        // Handle 401 (refresh token if needed)
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          const refreshed = await this.refreshAuthToken();

          if (refreshed) {
            return this.instance(originalRequest);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getAuthToken(): string | null {
    // Implementation depends on storage mechanism (localStorage, AsyncStorage, etc.)
    if (typeof window !== 'undefined') {
      return localStorage.getItem('appbarber_token');
    }
    return null;
  }

  private async refreshAuthToken(): Promise<boolean> {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) return false;

      const response = await axios.post(`${this.instance.defaults.baseURL}/auth/refresh`, {
        refreshToken,
      });

      const { accessToken, refreshToken: newRefreshToken } = response.data;
      this.setAuthTokens(accessToken, newRefreshToken);

      return true;
    } catch {
      this.clearAuthTokens();
      return false;
    }
  }

  private getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('appbarber_refresh_token');
    }
    return null;
  }

  private setAuthTokens(accessToken: string, refreshToken: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('appbarber_token', accessToken);
      localStorage.setItem('appbarber_refresh_token', refreshToken);
    }
  }

  private clearAuthTokens() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('appbarber_token');
      localStorage.removeItem('appbarber_refresh_token');
    }
  }

  // HTTP methods
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.get(url, config);
  }

  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.post(url, data, config);
  }

  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.put(url, data, config);
  }

  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.patch(url, data, config);
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.delete(url, config);
  }
}