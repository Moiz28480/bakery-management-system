import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../services/auth/useAuthQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

// ─── Creating-Context ────────────────────────────────────────────────────────────────
const LoginContext = createContext(null);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─── Provider ───────────────────────────────────────────────────────────────
export default function LoginProvider({ children }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const loginMutation = useLogin();

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (emailError) setEmailError('');
    if (errorMessage) setErrorMessage('');
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (passwordError) setPasswordError('');
    if (errorMessage) setErrorMessage('');
  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    let hasError = false;

    if (!trimmedEmail) {
      setEmailError('*Please enter your email address.');
      hasError = true;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('*Invalid Email Address');
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('*Please enter your password.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (hasError) return;

    setErrorMessage('');
    setEmailError('');
    setPasswordError('');

    loginMutation.mutate(
      { email: trimmedEmail, password },
      {
        onSuccess: () => {
          showToast('success', 'Logged in successfully');
          navigate('/dashboard');
        },
        onError: (err) => {
          const rawMsg = formatErrorMessage(err, 'Invalid Email or Password');
          const displayMsg = rawMsg.toLowerCase().includes('email') || rawMsg.toLowerCase().includes('password')
            ? '*Invalid Email Address'
            : `*${rawMsg}`;
          setEmailError(displayMsg);
          setErrorMessage(rawMsg);
          showToast('error', rawMsg);
        },
      },
    );
  };

  const value = {
    email,
    password,
    showPassword,
    isLoading: loginMutation.isPending,
    emailError,
    setEmailError,
    passwordError,
    setPasswordError,
    errorMessage: emailError || passwordError || errorMessage,
    setErrorMessage,
    isError: Boolean(emailError || passwordError || errorMessage),
    handleEmailChange,
    handlePasswordChange,
    handleTogglePassword,
    handleSubmit,
  };

  return <LoginContext.Provider value={value}>{children}</LoginContext.Provider>;
}

// ─── Custom hook ─────────────────────────────────────────────────────────────
export function useLoginContext() {
  const ctx = useContext(LoginContext);
  if (!ctx) {
    throw new Error('useLoginContext must be used inside <LoginProvider>');
  }
  return ctx;
}
