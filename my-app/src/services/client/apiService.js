import { apiClient } from './createApiClient';
import { parseApiError } from './errorTypes';

/**
 * Extracts a user-friendly error message from Axios errors or fallback to default.
 */
export const formatErrorMessage = (error, defaultMessage = 'An unexpected error occurred') => {
  if (!error) return defaultMessage;
  if (typeof error === 'string') return error;

  const parsed = parseApiError(error, defaultMessage);
  return parsed.message;
};

/**
 * Generic GET request
 */
export const getResource = async (endpoint, params = {}, config = {}) => {
  try {
    const response = await apiClient.get(endpoint, {
      params,
      ...config,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Generic POST request
 */
export const postResource = async (endpoint, data = {}, config = {}) => {
  try {
    const response = await apiClient.post(endpoint, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Generic PUT request
 */
export const putResource = async (endpoint, data = {}, config = {}) => {
  try {
    const response = await apiClient.put(endpoint, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Generic DELETE request
 */
export const deleteResource = async (endpoint, config = {}) => {
  try {
    const response = await apiClient.delete(endpoint, config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Generic multipart/form-data POST request
 */
export const postFormData = async (endpoint, formData, config = {}) => {
  try {
    const response = await apiClient.post(endpoint, formData, {
      ...config,
      headers: {
        ...(config.headers || {}),
        'Content-Type': undefined, // Handled automatically by Axios/browser boundary
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  getResource,
  postResource,
  putResource,
  deleteResource,
  postFormData,
  formatErrorMessage,
};
