import { HttpClient } from '../lib/http-client';
import type {
  Campaign,
  CreateCampaignRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class CampaignService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<Campaign>> {
    const response = await this.httpClient.get<PaginatedResponse<Campaign>>(
      '/campaigns',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<Campaign> {
    const response = await this.httpClient.get<ApiResponse<Campaign>>(
      `/campaigns/${id}`
    );
    return response.data.data;
  }

  async create(data: CreateCampaignRequest): Promise<Campaign> {
    const response = await this.httpClient.post<ApiResponse<Campaign>>(
      '/campaigns',
      data
    );
    return response.data.data;
  }

  async update(id: string, data: Partial<CreateCampaignRequest>): Promise<Campaign> {
    const response = await this.httpClient.patch<ApiResponse<Campaign>>(
      `/campaigns/${id}`,
      data
    );
    return response.data.data;
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/campaigns/${id}`);
  }

  async send(id: string): Promise<Campaign> {
    const response = await this.httpClient.post<ApiResponse<Campaign>>(
      `/campaigns/${id}/send`
    );
    return response.data.data;
  }

  async getStats(id: string): Promise<Record<string, any>> {
    const response = await this.httpClient.get<ApiResponse<Record<string, any>>>(
      `/campaigns/${id}/stats`
    );
    return response.data.data;
  }
}