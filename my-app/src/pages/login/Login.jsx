import { ThemeProvider } from '@mui/material/styles';
import theme from '../../context/theme';
import LoginPage from '../../components/login-components/LoginPage';

export default function Login() {
  return (
    <ThemeProvider theme={theme}>
      <LoginPage />
    </ThemeProvider>
  );
}
