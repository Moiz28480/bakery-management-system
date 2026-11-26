import { ThemeProvider } from '@mui/material/styles';
import theme from '../../context/theme';
import ResetPasswordPage from '../../components/reset-password-components/ResetPasswordPage';

export default function ResetPassword() {
  return (
    <ThemeProvider theme={theme}>
      <ResetPasswordPage />
    </ThemeProvider>
  );
}
