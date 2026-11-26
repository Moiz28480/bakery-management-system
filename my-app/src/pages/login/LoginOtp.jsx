import { ThemeProvider } from '@mui/material/styles';
import theme from '../../context/theme';
import LoginOtpPage from '../../components/login-otp-components/LoginOtpPage';

export default function LoginOtp() {
  return (
    <ThemeProvider theme={theme}>
      <LoginOtpPage />
    </ThemeProvider>
  );
}
