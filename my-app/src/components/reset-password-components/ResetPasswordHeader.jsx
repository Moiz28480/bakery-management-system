import { Box, Typography } from '@mui/material';

export default function ResetPasswordHeader() {
  return (
    <Box sx={{ textAlign: 'center', mb: '3rem' }}>
      <Typography variant="h3" color="primary" sx={{ mb: '0.5rem' }}>
        Reset Password
      </Typography>

      <Typography variant="body2" sx={{ color: '#596279', m: 0 }}>
        Please create your new password and confirm password.
      </Typography>
    </Box>
  );
}
