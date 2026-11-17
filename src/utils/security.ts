/**
 * Application Security Utilities
 * Enforces input sanitization, strict URL scheme validation,
 * and form abuse mitigations.
 */

// Permitted protocols for external and internal navigation
const SAFE_PROTOCOLS = new Set(['https:', 'mailto:', 'tel:']);

/**
 * Validates and sanitizes a URL string.
 * Strictly blocks dangerous schemes like javascript:, data:, vbscript:, and file:
 * Ensures only verified HTTPS links or approved protocols are rendered.
 */
export function sanitizeUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;

  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Allow internal anchors and paths
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (SAFE_PROTOCOLS.has(parsed.protocol)) {
      return parsed.href;
    }
    console.warn(`[Security] Blocked unsafe URL scheme: ${parsed.protocol}`);
    return null;
  } catch {
    // Malformed URL or non-standard protocol
    console.warn(`[Security] Rejected malformed URL: ${trimmed.slice(0, 30)}...`);
    return null;
  }
}

/**
 * Strips non-printable ASCII control characters and trims leading/trailing whitespace.
 * Prevents control character injection and accidental whitespace pollution.
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  // Remove ASCII control characters (0x00-0x1F and 0x7F) except tab and newline
  return input
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();
}

/**
 * Strict RFC 5322 compliant email regex check with length constraints
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  // Standard compliant email regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email);
}

/**
 * Computes a lightweight deterministic hash string of message content
 * to detect duplicate contact form submissions.
 */
export function generateSubmissionFingerprint(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const combined = `${payload.name.toLowerCase()}|${payload.email.toLowerCase()}|${payload.subject.toLowerCase()}|${payload.message.trim()}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(36);
}
