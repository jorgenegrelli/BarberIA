import { HttpClient, HttpClientConfig } from './lib/http-client';
import { AuthService } from './services/auth';
import { AppointmentService } from './services/appointments';
import { ServiceService } from './services/services';
import { CustomerService } from './services/customers';
import { ProfessionalService } from './services/professionals';
import { NotificationService } from './services/notifications';
import { CampaignService } from './services/campaigns';

export interface AppBarberSDKConfig extends HttpClientConfig {
  apiKey?: string;
  organizationId?: string;
}

export class AppBarberSDK {
  private httpClient: HttpClient;

  // Services
  public readonly auth: AuthService;
  public readonly appointments: AppointmentService;
  public readonly services: ServiceService;
  public readonly customers: CustomerService;
  public readonly professionals: ProfessionalService;
  public readonly notifications: NotificationService;
  public readonly campaigns: CampaignService;

  constructor(config: AppBarberSDKConfig) {
    this.httpClient = new HttpClient({
      baseURL: config.baseURL,
      timeout: config.timeout || 30000, // 30s timeout to prevent 499 errors
      retries: config.retries || 3,
    });

    // Initialize services
    this.auth = new AuthService(this.httpClient);
    this.appointments = new AppointmentService(this.httpClient);
    this.services = new ServiceService(this.httpClient);
    this.customers = new CustomerService(this.httpClient);
    this.professionals = new ProfessionalService(this.httpClient);
    this.notifications = new NotificationService(this.httpClient);
    this.campaigns = new CampaignService(this.httpClient);
  }

  // Utility methods
  setOrganization(organizationId: string) {
    this.httpClient.instance.defaults.headers['X-Organization-ID'] = organizationId;
  }

  setApiKey(apiKey: string) {
    this.httpClient.instance.defaults.headers['X-API-Key'] = apiKey;
  }
}