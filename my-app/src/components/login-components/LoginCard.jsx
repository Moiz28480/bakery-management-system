import { Box, Paper } from '@mui/material';
import LoginCardHeader from './LoginCardHeader';
import LoginForm from './LoginForm';

export default function LoginCard({ children }) {
  return (
    <Box
      sx={{
        position: { xs: 'static', lg: 'absolute' },
        top: { lg: '50%' },
        left: { lg: '74.08%' },
        transform: { lg: 'translate(-50%, -50%)' },
        width: { xs: '100%', lg: '560px' },
        maxWidth: { xs: '480px', lg: '560px' },
        zIndex: 10,
        order: { xs: 2, lg: 0 },
        margin: { xs: '0 auto 2.5rem auto', lg: '0' },
      }}
    >
      <Paper variant="loginCard">
        {children ? (
          children
        ) : (
          <>
            <LoginCardHeader />
            <LoginForm />
          </>
        )}
      </Paper>
    </Box>
  );
}
