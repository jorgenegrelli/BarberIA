import { HttpClient } from '../lib/http-client';
import type {
  Appointment,
  CreateAppointmentRequest,
  UpdateAppointmentRequest,
  AvailabilitySlot,
  AvailabilityRequest,
  ApiResponse,
  PaginatedResponse,
  QueryParams
} from '../types';

export class AppointmentService {
  constructor(private httpClient: HttpClient) {}

  async getAll(params?: QueryParams): Promise<PaginatedResponse<Appointment>> {
    const response = await this.httpClient.get<PaginatedResponse<Appointment>>(
      '/appointments',
      { params }
    );
    return response.data;
  }

  async getById(id: string): Promise<Appointment> {
    const response = await this.httpClient.get<ApiResponse<Appointment>>(
      `/appointments/${id}`
    );
    return response.data.data;
  }

  async create(data: CreateAppointmentRequest): Promise<Appointment> {
    const response = await this.httpClient.post<ApiResponse<Appointment>>(
      '/appointments',
      data
    );
    return response.data.data;
  }

  async update(id: string, data: UpdateAppointmentRequest): Promise<Appointment> {
    const response = await this.httpClient.patch<ApiResponse<Appointment>>(
      `/appointments/${id}`,
      data
    );
    return response.data.data;
  }

  async cancel(id: string, reason?: string): Promise<Appointment> {
    const response = await this.httpClient.patch<ApiResponse<Appointment>>(
      `/appointments/${id}/cancel`,
      { reason }
    );
    return response.data.data;
  }

  async reschedule(id: string, startsAt: string): Promise<Appointment> {
    const response = await this.httpClient.patch<ApiResponse<Appointment>>(
      `/appointments/${id}/reschedule`,
      { startsAt }
    );
    return response.data.data;
  }

  async getAvailability(request: AvailabilityRequest): Promise<AvailabilitySlot[]> {
    const response = await this.httpClient.get<ApiResponse<AvailabilitySlot[]>>(
      '/availability',
      { params: request }
    );
    return response.data.data;
  }

  async getCustomerAppointments(customerId: string, params?: QueryParams): Promise<PaginatedResponse<Appointment>> {
    const response = await this.httpClient.get<PaginatedResponse<Appointment>>(
      `/customers/${customerId}/appointments`,
      { params }
    );
    return response.data;
  }

  async getProfessionalAppointments(professionalId: string, params?: QueryParams): Promise<PaginatedResponse<Appointment>> {
    const response = await this.httpClient.get<PaginatedResponse<Appointment>>(
      `/professionals/${professionalId}/appointments`,
      { params }
    );
    return response.data;
  }
}