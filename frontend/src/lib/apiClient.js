import { env } from './env';

const DEFAULT_TIMEOUT_MS = 10000;

export class ApiError extends Error {
  constructor(message, status = 500, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

/**
 * Single HTTP client wrapper ready for Spring Cloud Gateway integration.
 * Supports AbortController timeout, credentials: 'include' for HTTP-only cookies,
 * and extensible Authorization / CSRF hooks.
 */
export async function apiFetch(path, options = {}) {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers = {}, signal, ...rest } = options;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const mergedHeaders = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...headers,
  };

  // Hook for future Spring Boot CSRF / Bearer integration:
  // const csrfToken = getCsrfCookie(); if (csrfToken) mergedHeaders['X-XSRF-TOKEN'] = csrfToken;

  try {
    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      credentials: 'include',
      headers: mergedHeaders,
      signal: signal || controller.signal,
      ...rest,
    });

    if (!response.ok) {
      throw new ApiError('Service unavailable', response.status, 'HTTP_ERROR');
    }

    if (response.status === 204) return null;
    return await response.json();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err?.name === 'AbortError') {
      throw new ApiError('Request timed out', 408, 'TIMEOUT');
    }
    throw new ApiError('Network error', 503, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timeoutId);
  }
}

export function mockDelay(data, ms = 180) {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}
