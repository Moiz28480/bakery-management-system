import {
  postResource,
  getResource,
  putResource,
} from '../client/apiService';

/**
 * Authentication and Account API endpoints (/api/Account)
 */
export const authService = {
  /**
   * User login with email and password
   * @param {{ email: string, password: string }} credentials
   * @returns {Promise<{ token: string, refreshToken: string, email: string, fullName: string, role: string, profileImageUrl?: string }>}
   */
  login: async ({ email, password }) => {
    return postResource('/Account/login', { email, password });
  },

  /**
   * Refresh auth tokens using single-use rotation
   * @param {{ token?: string, refreshToken: string }} payload
   * @returns {Promise<{ token: string, refreshToken: string }>}
   */
  refreshToken: async ({ token, refreshToken }) => {
    return postResource('/Account/refresh', { token, refreshToken });
  },

  /**
   * Send 6-digit OTP code to user's registered email
   * @param {{ email: string } | string} payload
   * @returns {Promise<any>}
   */
  sendOtp: async (payload) => {
    const email = typeof payload === 'string' ? payload : payload?.email;
    return postResource('/Account/send-otp', { email });
  },

  /**
   * Verify the 6-digit OTP code
   * @param {{ email: string, otpCode: string }} payload
   * @returns {Promise<any>}
   */
  verifyOtp: async ({ email, otpCode }) => {
    return postResource('/Account/verify-otp', { email, otpCode });
  },

  /**
   * Reset user password after successful OTP verification
   * @param {{ email: string, newPassword: string }} payload
   * @returns {Promise<any>}
   */
  resetPassword: async ({ email, newPassword }) => {
    return postResource('/Account/reset-password', { email, newPassword });
  },

  /**
   * Get authenticated user profile details
   * @returns {Promise<{ email: string, fullName: string, role: string, profileImageUrl?: string }>}
   */
  getProfile: async () => {
    return getResource('/Account/profile');
  },

  /**
   * Update authenticated user profile details
   * @param {{ email?: string, fullName?: string, profileImageUrl?: string, newPassword?: string }} data
   * @returns {Promise<any>}
   */
  updateProfile: async (data) => {
    return putResource('/Account/profile', data);
  },

  /**
   * Invalidate session and logout
   * @returns {Promise<any>}
   */
  logout: async () => {
    return postResource('/Account/logout');
  },
};

export default authService;
