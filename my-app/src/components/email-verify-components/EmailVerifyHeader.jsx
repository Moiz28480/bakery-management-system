import { Box, Typography } from '@mui/material';

export default function EmailVerifyHeader() {
  return (
    <Box sx={{ textAlign: 'center', mb: '1.75rem' }}>
      <Typography variant="h3" color="primary" sx={{ mb: '0.5rem', fontWeight: 700 }}>
        Email Verification
      </Typography>

      <Typography variant="body2" sx={{ color: '#596279', m: 0, fontSize: '14px', lineHeight: 1.5 }}>
        Please enter your email to receive a verification code
      </Typography>
    </Box>
  );
}
