import { Box } from '@mui/material';
import { LoginOtpProvider } from '../../context/LoginOtpContext';
import LoginLeftPanel from '../login-components/LoginLeftPanel';
import LoginCard from '../login-components/LoginCard';
import LoginOtpHeader from './LoginOtpHeader';
import LoginOtpForm from './LoginOtpForm';
import loginBg from '../../assets/image/common/login-bg.png';

export default function LoginOtpPage() {
  return (
    <LoginOtpProvider>
      {/* ── Full-page background shell ── */}
      <Box
        sx={{
          minHeight: '100vh',
          width: '100%',
          position: 'relative',
          overflowX: 'hidden',
          overflowY: 'auto',
          backgroundImage: `url(${loginBg})`,
          backgroundSize: { xs: 'cover', lg: '100% 100%' },
          backgroundPosition: { xs: 'left top', lg: 'right center' },
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#f8f9fa',
          fontFamily: '"Inter", sans-serif',
          color: '#071437',
          display: 'flex',
          alignItems: 'center',
          flexDirection: { xs: 'column', lg: 'row' },
          padding: { xs: '1.25rem 12px 2rem', sm: '2.5rem 16px 3.5rem', lg: '0' },
        }}
      >
        {/* Left content panel (reused from login-components) */}
        <LoginLeftPanel />

        {/* Right transparent spacer */}
        <Box
          sx={{
            display: { xs: 'none', lg: 'block' },
            width: '25%',
            minHeight: '100vh',
            background: 'transparent',
          }}
        />

        {/* Login card shell (reused from login-components) with OTP specific header & form */}
        <LoginCard>
          <LoginOtpHeader />
          <LoginOtpForm />
        </LoginCard>
      </Box>
    </LoginOtpProvider>
  );
}

