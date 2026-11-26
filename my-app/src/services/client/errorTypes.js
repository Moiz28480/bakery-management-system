/**
 * Error Types and Centralized Error Handling for API Layer
 * Replaces class-based errors with a modern, lightweight factory architecture.
 */

export const ErrorTypes = {
  BAD_REQUEST: 'BAD_REQUEST',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  TIMEOUT: 'TIMEOUT',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  BAD_GATEWAY: 'BAD_GATEWAY',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
};

export const DefaultErrorMessages = {
  [ErrorTypes.BAD_REQUEST]: 'Invalid request parameters. Please verify your inputs.',
  [ErrorTypes.UNAUTHORIZED]: 'Invalid email or password. Please try again.',
  [ErrorTypes.FORBIDDEN]: 'You do not have permission to perform this action.',
  [ErrorTypes.NOT_FOUND]: 'The requested resource was not found.',
  [ErrorTypes.TIMEOUT]: 'Request timeout: Failed to complete in time. Please try again.',
  [ErrorTypes.INTERNAL_SERVER_ERROR]: 'Internal server error occurred. Please try again later.',
  [ErrorTypes.BAD_GATEWAY]: 'Bad gateway: Upstream server is unavailable.',
  [ErrorTypes.SERVICE_UNAVAILABLE]: 'Service temporarily unavailable. Please try again later.',
  [ErrorTypes.NETWORK_ERROR]: 'Unable to connect to server. Please check your internet connection.',
  [ErrorTypes.UNKNOWN_ERROR]: 'An unexpected error occurred. Please try again.',
};

/**
 * Creates a normalized ApiError object without class inheritance
 */
export const createApiError = ({
  status = 0,
  type = ErrorTypes.UNKNOWN_ERROR,
  message,
  title,
  originalError = null,
}) => {
  const finalMessage = message || DefaultErrorMessages[type] || DefaultErrorMessages[ErrorTypes.UNKNOWN_ERROR];
  const error = new Error(finalMessage);
  error.name = 'ApiError';
  error.status = status;
  error.type = type;
  error.title = title || type;
  error.originalError = originalError;
  return error;
};

/**
 * Maps known raw server exception strings into human-friendly explanations.
 */
const cleanServerMessage = (rawMessage) => {
  if (!rawMessage || typeof rawMessage !== 'string') return null;

  const trimmed = rawMessage.trim();

  // Known backend exception types
  if (trimmed === 'SmtpException' || trimmed.includes('SmtpException')) {
    return 'Unable to deliver verification code (SMTP server error). Please try again or contact support.';
  }
  if (trimmed === 'DbUpdateException' || trimmed.includes('DbUpdateException')) {
    if (
      trimmed.includes('REFERENCE') ||
      trimmed.includes('FOREIGN KEY') ||
      trimmed.includes('constraint') ||
      trimmed.includes('delete') ||
      trimmed.includes('conflicted')
    ) {
      return 'Cannot delete this item because it is referenced by existing orders or transactions.';
    }
    return 'Database update failed. A record with this information may already exist, or it is referenced by other items.';
  }
  if (trimmed.includes('SqlException') || trimmed.includes('DatabaseException')) {
    return 'Database error encountered. Please try again shortly.';
  }
  if (trimmed.includes('TimeoutException') || trimmed.includes('TaskCanceledException')) {
    return 'Server request timed out. Please try again.';
  }

  return trimmed;
};

/**
 * Parses any incoming Axios error, Fetch error, or unknown rejection
 * and returns a standardized ApiError with a human-readable message.
 */
export const parseApiError = (error, defaultFallback = null) => {
  if (!error) {
    return createApiError({
      status: 0,
      type: ErrorTypes.UNKNOWN_ERROR,
      message: defaultFallback,
      title: 'Unknown Error',
    });
  }

  // Already parsed
  if (error.name === 'ApiError' && error.type) {
    return error;
  }

  // String error
  if (typeof error === 'string') {
    return createApiError({
      status: 0,
      type: ErrorTypes.UNKNOWN_ERROR,
      message: error,
      title: 'Error',
    });
  }

  // Axios network error / offline
  if (error.code === 'ERR_NETWORK' || (!error.response && error.request)) {
    return createApiError({
      status: 0,
      type: ErrorTypes.NETWORK_ERROR,
      message: DefaultErrorMessages[ErrorTypes.NETWORK_ERROR],
      title: 'Network Error',
      originalError: error,
    });
  }

  // Request timeout
  if (error.code === 'ECONNABORTED' || error.message?.toLowerCase().includes('timeout')) {
    return createApiError({
      status: 408,
      type: ErrorTypes.TIMEOUT,
      message: DefaultErrorMessages[ErrorTypes.TIMEOUT],
      title: 'Request Timeout',
      originalError: error,
    });
  }

  const response = error.response;
  const status = response?.status || 0;
  const data = response?.data;

  // Extract raw message from diverse backend structures
  let serverMessage = null;
  if (typeof data === 'string') {
    serverMessage = cleanServerMessage(data);
  } else if (data && typeof data === 'object') {
    serverMessage =
      cleanServerMessage(data.message) ||
      cleanServerMessage(data.error) ||
      cleanServerMessage(data.title) ||
      cleanServerMessage(data.detail) ||
      (Array.isArray(data.errors) ? data.errors.join(', ') : null);
  }

  switch (status) {
    case 400:
      return createApiError({
        status,
        type: ErrorTypes.BAD_REQUEST,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.BAD_REQUEST],
        title: 'Bad Request',
        originalError: error,
      });

    case 401:
      return createApiError({
        status,
        type: ErrorTypes.UNAUTHORIZED,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.UNAUTHORIZED],
        title: 'Unauthorized',
        originalError: error,
      });

    case 403:
      return createApiError({
        status,
        type: ErrorTypes.FORBIDDEN,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.FORBIDDEN],
        title: 'User Permissions Issue',
        originalError: error,
      });

    case 404:
      return createApiError({
        status,
        type: ErrorTypes.NOT_FOUND,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.NOT_FOUND],
        title: 'Not Found',
        originalError: error,
      });

    case 408:
    case 504:
      return createApiError({
        status,
        type: ErrorTypes.TIMEOUT,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.TIMEOUT],
        title: 'Gateway Timeout',
        originalError: error,
      });

    case 500:
      return createApiError({
        status,
        type: ErrorTypes.INTERNAL_SERVER_ERROR,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.INTERNAL_SERVER_ERROR],
        title: 'Internal Server Error',
        originalError: error,
      });

    case 502:
      return createApiError({
        status,
        type: ErrorTypes.BAD_GATEWAY,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.BAD_GATEWAY],
        title: 'Bad Gateway',
        originalError: error,
      });

    case 503:
      return createApiError({
        status,
        type: ErrorTypes.SERVICE_UNAVAILABLE,
        message: serverMessage || defaultFallback || DefaultErrorMessages[ErrorTypes.SERVICE_UNAVAILABLE],
        title: 'Service Unavailable',
        originalError: error,
      });

    default:
      return createApiError({
        status,
        type: ErrorTypes.UNKNOWN_ERROR,
        message: serverMessage || defaultFallback || error.message || DefaultErrorMessages[ErrorTypes.UNKNOWN_ERROR],
        title: 'Error',
        originalError: error,
      });
  }
};
