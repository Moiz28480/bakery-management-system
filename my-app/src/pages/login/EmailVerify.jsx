import { ThemeProvider } from '@mui/material/styles';
import theme from '../../context/theme';
import EmailVerifyPage from '../../components/email-verify-components/EmailVerifyPage';

export default function EmailVerify() {
  return (
    <ThemeProvider theme={theme}>
      <EmailVerifyPage />
    </ThemeProvider>
  );
}
