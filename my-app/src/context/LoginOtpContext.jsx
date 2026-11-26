/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSendOtp, useVerifyOtp } from '../services/auth/useAuthQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

// ─── Context ────────────────────────────────────────────────────────────────
const LoginOtpContext = createContext(null);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─── Provider ───────────────────────────────────────────────────────────────
export function LoginOtpProvider({ children }) {
  const [email, setEmail] = useState(() => sessionStorage.getItem('otpEmail') || '');
  const [otp, setOtp] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');
  const navigate = useNavigate();

  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    sessionStorage.setItem('otpEmail', val);
    if (emailError) setEmailError('');
  };

  const handleOtpChange = (value) => {
    setOtp(value);
    if (otpError) setOtpError('');
  };

  // ── Step 1: Send OTP to Email (called from EmailVerify page) ──
  const handleVerifyEmail = (e) => {
    if (e?.preventDefault) e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError('*Please enter your email address.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('*Invalid Email Address');
      return;
    }

    setEmailError('');
    setOtpError('');

    sendOtpMutation.mutate(
      { email: trimmedEmail },
      {
        onSuccess: (data) => {
          const msg = data?.message || 'A 6-digit verification code has been sent to your email.';
          showToast('success', msg);
          sessionStorage.setItem('otpEmail', trimmedEmail);
          navigate('/login-otp');
        },
        onError: (err) => {
          const raw = formatErrorMessage(err, 'Email not found in database');
          setEmailError(raw.startsWith('*') ? raw : `*${raw}`);
          showToast('error', raw);
        },
      },
    );
  };

  // ── Resend OTP (called from OTP page) ──
  const handleResendOtp = (e) => {
    if (e?.preventDefault) e.preventDefault();
    const targetEmail = email.trim() || sessionStorage.getItem('otpEmail') || '';

    if (!targetEmail) {
      showToast('error', 'Please enter your email first.');
      navigate('/email-verify');
      return;
    }

    sendOtpMutation.mutate(
      { email: targetEmail },
      {
        onSuccess: (data) => {
          const msg = data?.message || 'OTP resent successfully to your email.';
          showToast('success', msg);
        },
        onError: (err) => {
          const raw = formatErrorMessage(err, 'Failed to resend OTP');
          showToast('error', raw);
        },
      },
    );
  };

  // ── Step 2: Verify 6-digit OTP (called from LoginOtp page) ──
  const handleVerifyOtp = (e) => {
    if (e?.preventDefault) e.preventDefault();
    const targetEmail = email.trim() || sessionStorage.getItem('otpEmail') || '';
    const otpCode = typeof otp === 'string' ? otp.trim() : Array.isArray(otp) ? otp.join('').trim() : '';

    if (!targetEmail) {
      showToast('error', 'Please enter your email first.');
      navigate('/email-verify');
      return;
    }

    if (!otpCode || otpCode.length < 6) {
      setOtpError('*Please enter the complete 6-digit security code.');
      return;
    }

    setEmailError('');
    setOtpError('');

    verifyOtpMutation.mutate(
      { email: targetEmail, otpCode },
      {
        onSuccess: () => {
          showToast('success', 'OTP verified successfully');
          sessionStorage.setItem('resetEmail', targetEmail);
          navigate('/reset-password');
        },
        onError: (err) => {
          const raw = formatErrorMessage(err, 'Invalid or Expired OTP');
          setOtpError(raw.startsWith('*') ? raw : `*${raw}`);
          showToast('error', raw);
        },
      },
    );
  };

  const value = {
    email,
    setEmail,
    otp,
    setOtp,
    isLoading: sendOtpMutation.isPending || verifyOtpMutation.isPending,
    isSendingOtp: sendOtpMutation.isPending,
    isVerifyingOtp: verifyOtpMutation.isPending,
    emailError,
    setEmailError,
    otpError,
    setOtpError,
    handleEmailChange,
    handleOtpChange,
    handleResendOtp,
    handleVerifyEmail,
    handleVerifyOtp,
  };

  return <LoginOtpContext.Provider value={value}>{children}</LoginOtpContext.Provider>;
}

// ─── Custom Hook ─────────────────────────────────────────────────────────────
export function useLoginOtpContext() {
  const ctx = useContext(LoginOtpContext);
  if (!ctx) {
    throw new Error('useLoginOtpContext must be used within a LoginOtpProvider');
  }
  return ctx;
}
