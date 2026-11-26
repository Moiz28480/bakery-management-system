import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResetPassword } from '../services/auth/useAuthQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

// ─── Context ────────────────────────────────────────────────────────────────
const ResetPasswordContext = createContext(null);

// ─── Provider ───────────────────────────────────────────────────────────────
export function ResetPasswordProvider({ children }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const resetPasswordMutation = useResetPassword();

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (passwordError) setPasswordError('');
    if (errorMessage) setErrorMessage('');
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    if (confirmPasswordError) setConfirmPasswordError('');
    if (errorMessage) setErrorMessage('');
  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);
  const handleToggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const handleSubmit = (e) => {
    if (e?.preventDefault) e.preventDefault();
    let hasError = false;

    if (!password) {
      setPasswordError('*Please enter a new password.');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('*Password must be at least 6 characters.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (!confirmPassword) {
      setConfirmPasswordError('*Please confirm your new password.');
      hasError = true;
    } else if (password && confirmPassword && password !== confirmPassword) {
      setConfirmPasswordError('*Passwords do not match.');
      hasError = true;
    } else {
      setConfirmPasswordError('');
    }

    if (hasError) return;

    const email = sessionStorage.getItem('resetEmail');
    if (!email) {
      setErrorMessage('Verification session expired. Please verify your OTP code again.');
      setTimeout(() => navigate('/login-otp'), 2000);
      return;
    }

    setErrorMessage('');
    setPasswordError('');
    setConfirmPasswordError('');
    setSuccessMessage('');

    resetPasswordMutation.mutate(
      { email, newPassword: password },
      {
        onSuccess: () => {
          sessionStorage.removeItem('resetEmail');
          showToast('success', 'Password reset successfully!');
          setSuccessMessage('Password reset successfully! Redirecting to sign in...');
          setTimeout(() => {
            navigate('/login');
          }, 1500);
        },
        onError: (err) => {
          const raw = formatErrorMessage(err, 'Failed to reset password. Please try again.');
          setErrorMessage(raw);
          setPasswordError(raw.startsWith('*') ? raw : `*${raw}`);
          showToast('error', raw);
        },
      },
    );
  };

  const value = {
    password,
    confirmPassword,
    showPassword,
    showConfirmPassword,
    isLoading: resetPasswordMutation.isPending,
    passwordError,
    setPasswordError,
    confirmPasswordError,
    setConfirmPasswordError,
    errorMessage,
    setErrorMessage,
    successMessage,
    setSuccessMessage,
    handlePasswordChange,
    handleConfirmPasswordChange,
    handleTogglePassword,
    handleToggleConfirmPassword,
    handleSubmit,
  };

  return (
    <ResetPasswordContext.Provider value={value}>
      {children}
    </ResetPasswordContext.Provider>
  );
}

// ─── Custom Hook ─────────────────────────────────────────────────────────────
export function useResetPasswordContext() {
  const ctx = useContext(ResetPasswordContext);
  if (!ctx) {
    throw new Error('useResetPasswordContext must be used within a ResetPasswordProvider');
  }
  return ctx;
}
