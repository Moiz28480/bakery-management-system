const TOKEN_KEY = 'bms_auth_token';
const REFRESH_TOKEN_KEY = 'bms_refresh_token';
const USER_KEY = 'bms_auth_user';

export const getAuthToken = () => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null;
};

export const getRefreshToken = () => {
  return localStorage.getItem(REFRESH_TOKEN_KEY) || sessionStorage.getItem(REFRESH_TOKEN_KEY) || null;
};

export const getUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setAuthSession = (authData, rememberMe = true) => {
  if (!authData) return;
  const storage = rememberMe ? localStorage : sessionStorage;

  if (authData.token) {
    storage.setItem(TOKEN_KEY, authData.token);
  }
  if (authData.refreshToken) {
    storage.setItem(REFRESH_TOKEN_KEY, authData.refreshToken);
  }

  const user = {
    email: authData.email || '',
    fullName: authData.fullName || '',
    role: authData.role || '',
    profileImageUrl: authData.profileImageUrl || '',
  };
  storage.setItem(USER_KEY, JSON.stringify(user));
};

export const updateAuthTokens = (token, refreshToken) => {
  const isLocal = Boolean(localStorage.getItem(TOKEN_KEY) || localStorage.getItem(REFRESH_TOKEN_KEY));
  const storage = isLocal ? localStorage : sessionStorage;

  if (token) storage.setItem(TOKEN_KEY, token);
  if (refreshToken) storage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const clearAuthSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
};

export const handleUnauthorized = () => {
  clearAuthSession();
  const authPaths = ['/login', '/email-verify', '/login-otp', '/reset-password', '/login-forget-pass', '/otp'];
  const currentPath = window.location.pathname;
  if (!authPaths.some((p) => currentPath.startsWith(p))) {
    window.location.href = '/login';
  }
};
