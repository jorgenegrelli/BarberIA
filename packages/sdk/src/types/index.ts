// Re-export Prisma types
export type {
  Organization,
  Location,
  User,
  Professional,
  Service,
  ServicePackage,
  Appointment,
  Tab,
  Payment,
  Notification,
  Campaign,
  UserRole,
  AppointmentStatus,
  AppointmentSource,
  PaymentMethod,
  PaymentStatus,
  NotificationChannel,
  NotificationStatus,
} from '@appbarber/database';

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  organization: Organization;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: UserRole;
}

// Appointment types
export interface CreateAppointmentRequest {
  locationId: string;
  professionalId: string;
  customerId: string;
  serviceId: string;
  startsAt: string; // ISO date string
  notes?: string;
  source?: AppointmentSource;
}

export interface UpdateAppointmentRequest {
  startsAt?: string;
  notes?: string;
  status?: AppointmentStatus;
}

// Availability types
export interface AvailabilitySlot {
  startsAt: string;
  endsAt: string;
  available: boolean;
  reason?: string; // why not available
}

export interface AvailabilityRequest {
  locationId: string;
  professionalId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
}

// Service types
export interface CreateServiceRequest {
  name: string;
  description?: string;
  durationMinutes: number;
  price: number;
  category?: string;
  color?: string;
  bufferMinutes?: number;
  allowOnlineBooking?: boolean;
}

// Customer types
export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone?: string;
  birthday?: string;
  marketingOptIn?: boolean;
}

// Professional types
export interface CreateProfessionalRequest {
  userId: string;
  locationId: string;
  bio?: string;
  specialties?: string[];
  commissionRules?: Record<string, any>;
  workingHours?: Record<string, any>;
  breaks?: Array<{ start: string; end: string; label: string }>;
}

// Notification types
export interface SendNotificationRequest {
  userId: string;
  channel: NotificationChannel;
  template: string;
  payload: Record<string, any>;
  scheduledFor?: string;
}

// Campaign types
export interface CreateCampaignRequest {
  title: string;
  content: string;
  audienceQuery: Record<string, any>;
  channels: NotificationChannel[];
  scheduledFor?: string;
}

// Error types
export interface ApiError {
  message: string;
  code?: string;
  field?: string;
  status: number;
}

// Query types
export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}