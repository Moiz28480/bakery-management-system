import { Box, Typography } from '@mui/material';
import { useLoginOtpContext } from '../../context/LoginOtpContext';

export default function LoginOtpHeader() {
  const { email } = useLoginOtpContext();

  return (
    <Box sx={{ textAlign: 'center', mb: '1.75rem' }}>
      <Typography variant="h3" color="primary" sx={{ mb: '0.5rem', fontWeight: 700 }}>
        OTP Verification
      </Typography>

      <Typography variant="body2" sx={{ color: '#596279', m: 0, fontSize: '14px', lineHeight: 1.5 }}>
        We send an OTP on your email &quot;{email || 'johndoe@gmail.com'}&quot;,<br />
        Please enter OTP to continue
      </Typography>
    </Box>
  );
}
