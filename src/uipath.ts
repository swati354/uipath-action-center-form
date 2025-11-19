// UiPath SDK integration for Action Center
// This file provides the interface for UiPath Action Center integration
interface UiPathConfig {
  baseUrl: string;
  orgName: string;
  tenantName: string;
  token: string;
}
interface TaskData {
  applicantName: string;
  loanAmount: string;
  creditScore: string;
  riskFactor: string;
  reviewerComments: string;
}
interface UiPathTaskEvents {
  getTaskDetailsFromActionCenter: (callback: (data: any) => void) => void;
  initializeInActionCenter: () => void;
  dataChanged: (data: TaskData) => void;
  completeTask: (outcome: string, data: TaskData) => void;
}
interface UiPathSDK {
  taskEvents: UiPathTaskEvents;
  updateToken: (token: string) => void;
}
// Mock implementation for development
// In production, this would be replaced with the actual UiPath SDK
const createMockSDK = (): UiPathSDK => ({
  taskEvents: {
    getTaskDetailsFromActionCenter: (callback) => {
      // Simulate Action Center task data
      setTimeout(() => {
        callback({
          data: {
            applicantName: 'Sample Applicant',
            loanAmount: '100000',
            creditScore: '750',
            riskFactor: '',
            reviewerComments: ''
          }
        });
      }, 500);
    },
    initializeInActionCenter: () => {
      console.log('UiPath Action Center initialized');
    },
    dataChanged: (data) => {
      console.log('Task data changed:', data);
    },
    completeTask: (outcome, data) => {
      console.log(`Task completed with outcome: ${outcome}`, data);
    }
  },
  updateToken: (token) => {
    console.log('UiPath token updated:', token);
  }
});
// Initialize SDK with default configuration
let sdk = createMockSDK();
/**
 * Initialize or reinitialize the SDK with runtime configuration
 */
export const initializeSdk = (config: UiPathConfig): void => {
  console.log('Initializing UiPath SDK with config:', {
    baseUrl: config.baseUrl,
    orgName: config.orgName,
    tenantName: config.tenantName,
    token: config.token ? '[REDACTED]' : 'none'
  });
  // In production, this would create a new UiPath SDK instance
  // sdk = new UiPath({
  //   baseUrl: config.baseUrl,
  //   orgName: config.orgName,
  //   tenantName: config.tenantName,
  //   secret: config.token
  // });
};
export default sdk;
export type { UiPathConfig, TaskData, UiPathSDK };