import axios from 'axios';
import {
  getAuthToken,
  getRefreshToken,
  updateAuthTokens,
  handleUnauthorized,
} from './sessionManager';
import { parseApiError } from './errorTypes';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://130.162.179.114:4001/api';

// Route through /api proxy in both dev mode and production deployments targeting the HTTP IP
// to prevent browser CORS preflights and HTTPS Mixed Content blocking.
export const API_BASE_URL =
  rawBaseUrl.includes('130.162.179.114')
    ? '/api'
    : rawBaseUrl;

const rawAssetUrl = import.meta.env.VITE_ASSET_BASE_URL || 'http://130.162.179.114:4001';

export const ASSET_BASE_URL =
  rawAssetUrl.includes('130.162.179.114')
    ? ''
    : rawAssetUrl;

export const getAssetUrl = (relativeOrAbsoluteUrl) => {
  if (!relativeOrAbsoluteUrl) return '';
  // Convert backend absolute IP URLs to relative proxy paths so they load securely over HTTPS
  let url = relativeOrAbsoluteUrl;
  if (typeof url === 'string' && url.includes('130.162.179.114:4001')) {
    url = url.replace(/https?:\/\/130\.162\.179\.114:4001/, '');
  }
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  const cleanPath = url.startsWith('/')
    ? url
    : `/${url}`;
  return `${ASSET_BASE_URL}${cleanPath}`;
};

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * Creates and configures the Axios API client with modern interceptors:
 * - Bearer token attachment on all authenticated requests
 * - Automatic FormData Content-Type header resolution
 * - Single-use refresh token rotation on 401 with concurrency request queueing
 */
export const createApiClient = (baseURL = API_BASE_URL) => {
  const apiClient = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 30000,
  });

  // ── Request Interceptor ──
  apiClient.interceptors.request.use(
    (config) => {
      const token = getAuthToken();
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      } else if (config.headers?.Authorization) {
        delete config.headers.Authorization;
      }

      // Allow browser to set boundary for FormData
      if (config.data instanceof FormData) {
        if (typeof config.headers?.delete === 'function') {
          config.headers.delete('Content-Type');
        } else if (config.headers) {
          delete config.headers['Content-Type'];
        }
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  // ── Response Interceptor (Single-Use Refresh Token Rotation) ──
  apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const status = error.response?.status;

      // Only attempt refresh on 401 when a session actually exists
      const isAuthUrl =
        originalRequest?.url?.includes('/Account/login') ||
        originalRequest?.url?.includes('/Account/refresh');

      if (status === 401 && !originalRequest?._retry && !isAuthUrl) {
        const token = getAuthToken();
        const refreshToken = getRefreshToken();

        if (!token || !refreshToken) {
          handleUnauthorized();
          return Promise.reject(parseApiError(error));
        }

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((newToken) => {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return apiClient(originalRequest);
            })
            .catch((err) => Promise.reject(parseApiError(err)));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          // Use isolated axios call to prevent recursion
          const refreshResponse = await axios.post(
            `${baseURL}/Account/refresh`,
            { token, refreshToken },
            { headers: { 'Content-Type': 'application/json' } },
          );

          const { token: newToken, refreshToken: newRefreshToken } =
            refreshResponse.data || {};

          if (!newToken || !newRefreshToken) {
            throw new Error('Invalid refresh token response');
          }

          updateAuthTokens(newToken, newRefreshToken);
          processQueue(null, newToken);

          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          handleUnauthorized();
          return Promise.reject(parseApiError(refreshError));
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(parseApiError(error));
    },
  );

  return apiClient;
};

export const apiClient = createApiClient();
export default apiClient;
