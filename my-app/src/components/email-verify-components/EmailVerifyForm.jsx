import {
  Box,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Button,
  Stack,
  Typography,
  CircularProgress,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useLoginOtpContext } from '../../context/LoginOtpContext';
import EnvelopeIcon from '../../assets/image/svgs/envelop.svg?react';
import ArrowBackIcon from '../../assets/image/svgs/arrow_back.svg?react';
import CommentVerifyIcon from '../../assets/image/svgs/u_comment-verify.svg?react';

export default function EmailVerifyForm() {
  const {
    email,
    emailError,
    isSendingOtp,
    handleEmailChange,
    handleVerifyEmail,
  } = useLoginOtpContext();

  return (
    <Stack
      component="form"
      onSubmit={handleVerifyEmail}
      noValidate
      autoComplete="off"
      sx={{
        width: '100%',
        maxWidth: '420px',
        mx: 'auto',
      }}
    >
      {/* ── Email Address Field ── */}
      <Box sx={{ mb: '2rem', textAlign: 'left', width: '100%' }}>
        <InputLabel htmlFor="verifyEmail" sx={{ mb: '8px', fontSize: '14px', fontWeight: 500, color: '#071437' }}>
          Email Address
        </InputLabel>
        <OutlinedInput
          id="verifyEmail"
          type="email"
          size="pill"
          fullWidth
          required
          autoComplete="off"
          value={email}
          onChange={handleEmailChange}
          error={Boolean(emailError)}
          placeholder="enter your email address here..."
          startAdornment={
            <InputAdornment position="start">
              <EnvelopeIcon
                width={15}
                height={15}
                style={{ color: emailError ? '#FA6F90' : '#071437', flexShrink: 0 }}
              />
            </InputAdornment>
          }
          sx={{
            borderRadius: '50px !important',
            '&.Mui-error .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FA6F90 !important',
              borderWidth: '1.5px !important',
            },
          }}
        />
        {emailError && (
          <Typography
            sx={{
              color: '#FA6F90',
              fontSize: '12px',
              fontWeight: 400,
              mt: '6px',
              textAlign: 'left',
              pl: '18px',
              lineHeight: 1.3,
            }}
          >
            {emailError.startsWith('*') ? emailError : `*${emailError}`}
          </Typography>
        )}
      </Box>

      {/* ── Action Buttons ── */}
      <Stack
        direction="row"
        spacing="12px"
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* Back to Login Button */}
        <Button
          component={RouterLink}
          to="/login"
          variant="cancel"
          startIcon={<ArrowBackIcon width={18} height={18} style={{ color: '#071437', flexShrink: 0 }} />}
          sx={{
            flex: 1,
            height: '44px',
            borderRadius: '50px',
            fontSize: '14px',
            fontWeight: 600,
            textTransform: 'none',
          }}
        >
          Back to Login
        </Button>

        {/* Verify Email Button */}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSendingOtp}
          startIcon={
            isSendingOtp ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <CommentVerifyIcon width={18} height={18} style={{ color: '#ffffff', flexShrink: 0 }} />
            )
          }
          sx={{
            flex: 1,
            height: '44px',
            borderRadius: '50px',
            fontSize: '14px',
            fontWeight: 600,
            textTransform: 'none',
          }}
        >
          {isSendingOtp ? 'Verifying...' : 'Verify Email'}
        </Button>
      </Stack>
    </Stack>
  );
}
