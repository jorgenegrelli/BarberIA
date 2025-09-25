import { HttpClient } from '../lib/http-client';
import type {
  Notification,
  SendNotificationRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class NotificationService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<Notification>> {
    const response = await this.httpClient.get<PaginatedResponse<Notification>>(
      '/notifications',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<Notification> {
    const response = await this.httpClient.get<ApiResponse<Notification>>(
      `/notifications/${id}`
    );
    return response.data.data;
  }

  async send(data: SendNotificationRequest): Promise<Notification> {
    const response = await this.httpClient.post<ApiResponse<Notification>>(
      '/notifications',
      data
    );
    return response.data.data;
  }

  async markAsRead(id: string): Promise<Notification> {
    const response = await this.httpClient.patch<ApiResponse<Notification>>(
      `/notifications/${id}/read`
    );
    return response.data.data;
  }

  async getUserNotifications(userId: string, params?: QueryParams): Promise<PaginatedResponse<Notification>> {
    const response = await this.httpClient.get<PaginatedResponse<Notification>>(
      `/users/${userId}/notifications`,
      { params }
    );
    return response.data;
  }
}