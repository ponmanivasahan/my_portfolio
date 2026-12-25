/**
 * Compatibility re-export from centralized src/config/contact.ts
 */
export * from './contact';

import {
  contactConfig,
  getWhatsAppUrl,
  validateWhatsAppNumber,
  getMailtoUrl,
} from './contact';

export const getWhatsAppClickToChatUrl = getWhatsAppUrl;
export { contactConfig, validateWhatsAppNumber, getMailtoUrl };
