import { UiPath } from 'uipath-sdk';

let sdk = new UiPath({
  baseUrl: 'https://alpha.uipath.com',
  orgName: 'popoc',
  tenantName: 'adetenant',
  secret: 'rt_C790F903D6B59050FD462447201927AE3FC6AD13A8F29E41DB9738BFEE288C43-1'
});

/**
 * Initialize or reinitialize the SDK with runtime configuration
 */
export const initializeSdk = (config: {
  baseUrl: string;
  orgName: string;
  tenantName: string;
  token: string;
}): void => {
  sdk = new UiPath({
    baseUrl: config.baseUrl,
    orgName: config.orgName,
    tenantName: config.tenantName,
    secret: config.token
  });
  console.log('UiPath SDK initialized with runtime config');
};

export default sdk;