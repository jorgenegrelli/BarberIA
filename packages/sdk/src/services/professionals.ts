import { HttpClient } from '../lib/http-client';
import type {
  Professional,
  CreateProfessionalRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class ProfessionalService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<Professional>> {
    const response = await this.httpClient.get<PaginatedResponse<Professional>>(
      '/professionals',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<Professional> {
    const response = await this.httpClient.get<ApiResponse<Professional>>(
      `/professionals/${id}`
    );
    return response.data.data;
  }

  async create(data: CreateProfessionalRequest): Promise<Professional> {
    const response = await this.httpClient.post<ApiResponse<Professional>>(
      '/professionals',
      data
    );
    return response.data.data;
  }

  async update(id: string, data: Partial<CreateProfessionalRequest>): Promise<Professional> {
    const response = await this.httpClient.patch<ApiResponse<Professional>>(
      `/professionals/${id}`,
      data
    );
    return response.data.data;
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/professionals/${id}`);
  }
}