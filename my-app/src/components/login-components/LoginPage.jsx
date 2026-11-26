import { Box } from '@mui/material';
import  LoginProvider  from '../../context/LoginContext';
import LoginLeftPanel from './LoginLeftPanel';
import LoginCard from './LoginCard';
import loginBg from '../../assets/image/common/login-bg.png';

export default function LoginPage() {
  return (
    <LoginProvider>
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
        {/* Left content panel */}
        <LoginLeftPanel />

        {/* Right transparent spacer — keeps left panel from stretching full-width on desktop */}
        <Box
          sx={{
            display: { xs: 'none', lg: 'block' },
            width: '25%',
            minHeight: '100vh',
            background: 'transparent',
          }}
        />

        {/* Login card — absolutely centered in the right quarter on desktop */}
        <LoginCard />
      </Box>
    </LoginProvider>
  );
}
