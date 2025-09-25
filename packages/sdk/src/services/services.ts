import { HttpClient } from '../lib/http-client';
import type {
  Service,
  CreateServiceRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class ServiceService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<Service>> {
    const response = await this.httpClient.get<PaginatedResponse<Service>>(
      '/services',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<Service> {
    const response = await this.httpClient.get<ApiResponse<Service>>(
      `/services/${id}`
    );
    return response.data.data;
  }

  async create(data: CreateServiceRequest): Promise<Service> {
    const response = await this.httpClient.post<ApiResponse<Service>>(
      '/services',
      data
    );
    return response.data.data;
  }

  async update(id: string, data: Partial<CreateServiceRequest>): Promise<Service> {
    const response = await this.httpClient.patch<ApiResponse<Service>>(
      `/services/${id}`,
      data
    );
    return response.data.data;
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/services/${id}`);
  }

  async getActive(params?: QueryParams): Promise<Service[]> {
    const response = await this.httpClient.get<ApiResponse<Service[]>>(
      '/services/active',
      { params }
    );
    return response.data.data;
  }
}