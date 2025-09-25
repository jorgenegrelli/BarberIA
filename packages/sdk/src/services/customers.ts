import { HttpClient } from '../lib/http-client';
import type {
  User,
  CreateCustomerRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class CustomerService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<User>> {
    const response = await this.httpClient.get<PaginatedResponse<User>>(
      '/customers',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<User> {
    const response = await this.httpClient.get<ApiResponse<User>>(
      `/customers/${id}`
    );
    return response.data.data;
  }

  async create(data: CreateCustomerRequest): Promise<User> {
    const response = await this.httpClient.post<ApiResponse<User>>(
      '/customers',
      data
    );
    return response.data.data;
  }

  async update(id: string, data: Partial<CreateCustomerRequest>): Promise<User> {
    const response = await this.httpClient.patch<ApiResponse<User>>(
      `/customers/${id}`,
      data
    );
    return response.data.data;
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/customers/${id}`);
  }
}