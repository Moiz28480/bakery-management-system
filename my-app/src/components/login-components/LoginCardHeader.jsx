import { Box, Typography } from '@mui/material';

export default function LoginCardHeader() {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '440px',
        textAlign: 'center',
        mx: 'auto',
      }}
    >
      <Typography variant="h3" color="primary" sx={{ mb: '6px' }}>
        Sign in to BMS
      </Typography>

      <Typography variant="body2" sx={{ color: '#596279' }}>
        Please enter your credentials to continue
      </Typography>
    </Box>
  );
}
