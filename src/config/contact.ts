/**
 * Centralized Contact Configuration
 * Official contact channels for Ponmanivasahan T
 */

export interface ContactConfig {
  email: string;
  emailSubject: string;
  emailBody: string;
  whatsappNumber: string; // Confirmed: 916384862244
  whatsappGreeting: string;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
}

export const contactConfig: ContactConfig = {
  // Verified email address
  email: 'vasupks01@gmail.com',
  emailSubject: 'Opportunity / Project Discussion - Ponmanivasahan Portfolio',
  emailBody:
    'Hi Ponmanivasahan,\n\nI saw your developer portfolio and would like to connect with you regarding an opportunity/project.\n\nBest regards,',

  // Confirmed official WhatsApp number (91 is India country code, 6384862244 is phone number)
  whatsappNumber: '916384862244',
  whatsappGreeting:
    'Hello Ponmanivasahan, I saw your developer portfolio and would like to connect with you regarding an opportunity.',

  // Professional profiles
  githubUrl: 'https://github.com/ponmanivasahan',
  linkedinUrl: 'https://www.linkedin.com/in/ponmanivasahan/',
  location: 'Tamil Nadu, India',
};

/**
 * Validates and sanitizes the WhatsApp phone number.
 * Removes spaces, plus signs (+), hyphens, and any non-numeric characters.
 * Ensures the country code is 91.
 */
export function sanitizeWhatsAppNumber(rawNumber?: string): string {
  const num = rawNumber !== undefined ? rawNumber : contactConfig.whatsappNumber;
  if (!num || typeof num !== 'string') return '';

  // Remove spaces, hyphens, parentheses, and leading plus sign
  const digitsOnly = num.replace(/[^0-9]/g, '');

  if (!digitsOnly) return '';

  // If a 10-digit Indian number is provided without country code, prefix 91
  if (digitsOnly.length === 10) {
    return `91${digitsOnly}`;
  }

  // Ensure country code begins with 91
  if (!digitsOnly.startsWith('91') && digitsOnly.length <= 12) {
    return `91${digitsOnly.slice(-10)}`;
  }

  return digitsOnly;
}

/**
 * Validates international phone number constraints (E.164 compatible for wa.me)
 */
export function validateWhatsAppNumber(number?: string): {
  isValid: boolean;
  cleanNumber: string;
  error?: string;
} {
  const cleanNumber = sanitizeWhatsAppNumber(number);

  if (!cleanNumber) {
    return {
      isValid: false,
      cleanNumber: '',
      error: 'WhatsApp number is missing or empty.',
    };
  }

  // 91 followed by 10 digits = 12 digits
  if (cleanNumber.length !== 12 || !cleanNumber.startsWith('91')) {
    return {
      isValid: false,
      cleanNumber,
      error: 'WhatsApp number must be a valid 12-digit Indian number starting with country code 91.',
    };
  }

  return {
    isValid: true,
    cleanNumber,
  };
}

/**
 * Returns the official WhatsApp click-to-chat URL:
 * https://wa.me/91XXXXXXXXXX?text=<encoded_greeting>
 */
export function getWhatsAppUrl(customGreeting?: string, customNumber?: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(customNumber);
  const greeting = customGreeting !== undefined ? customGreeting : contactConfig.whatsappGreeting;
  const encodedGreeting = encodeURIComponent(greeting.trim());

  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}${encodedGreeting ? `?text=${encodedGreeting}` : ''}`;
  }

  // Fallback if number is not set
  return encodedGreeting ? `https://wa.me/?text=${encodedGreeting}` : 'https://wa.me/';
}

/**
 * Returns a valid mailto URL with prefilled, properly encoded subject and body:
 * mailto:vasupks01@gmail.com?subject=...&body=...
 */
export function getMailtoUrl(subject?: string, body?: string, customEmail?: string): string {
  const targetEmail = (customEmail ?? contactConfig.email).trim();
  const targetSubject = subject !== undefined ? subject : contactConfig.emailSubject;
  const targetBody = body !== undefined ? body : contactConfig.emailBody;

  const params: string[] = [];
  if (targetSubject && targetSubject.trim()) {
    params.push(`subject=${encodeURIComponent(targetSubject.trim())}`);
  }
  if (targetBody && targetBody.trim()) {
    params.push(`body=${encodeURIComponent(targetBody.trim())}`);
  }

  const queryString = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${targetEmail}${queryString}`;
}
