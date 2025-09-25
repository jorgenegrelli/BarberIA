// Main SDK client
export { AppBarberSDK } from './client';
export type { AppBarberSDKConfig } from './client';

// HTTP client
export { HttpClient } from './lib/http-client';
export type { HttpClientConfig } from './lib/http-client';

// Services
export { AuthService } from './services/auth';
export { AppointmentService } from './services/appointments';
export { ServiceService } from './services/services';
export { CustomerService } from './services/customers';
export { ProfessionalService } from './services/professionals';
export { NotificationService } from './services/notifications';
export { CampaignService } from './services/campaigns';

// Types
export * from './types';