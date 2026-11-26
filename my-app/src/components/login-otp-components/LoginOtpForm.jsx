import {
  Box,
  Typography,
  Button,
  Link,
  Stack,
  CircularProgress,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import { useLoginOtpContext } from '../../context/LoginOtpContext';
import ArrowBackIcon from '../../assets/image/svgs/arrow_back.svg?react';
import CommentVerifyIcon from '../../assets/image/svgs/u_comment-verify.svg?react';

export default function LoginOtpForm() {
  const {
    otp,
    isLoading,
    isSendingOtp,
    isVerifyingOtp,
    otpError,
    handleOtpChange,
    handleResendOtp,
    handleVerifyOtp,
  } = useLoginOtpContext();

  return (
    <Stack
      component="form"
      onSubmit={handleVerifyOtp}
      noValidate
      autoComplete="off"
      sx={{
        width: '100%',
        maxWidth: '420px',
        mx: 'auto',
      }}
    >
      {/* ── 6-Digit OTP Inputs ── */}
      <Box sx={{ width: '100%', textAlign: 'center' }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            '& > div': {
              display: 'flex !important',
              justifyContent: 'center',
              gap: { xs: '6px', sm: '10px' },
              width: '100%',
            },
          }}
        >
          <OtpInput
            value={otp}
            onChange={handleOtpChange}
            numInputs={6}
            shouldAutoFocus
            inputType="tel"
            renderSeparator={null}
            renderInput={(props) => (
              <Box
                component="input"
                {...props}
                placeholder="-"
                className="otp-input-box"
                sx={{
                  width: { xs: '38px !important', sm: '46px !important', md: '48px !important' },
                  height: { xs: '42px', sm: '46px', md: '48px' },
                  textAlign: 'center',
                  fontSize: { xs: '1.1rem', sm: '1.25rem' },
                  fontWeight: 600,
                  borderRadius: '50px !important',
                  border: otpError ? '1.5px solid #FA6F90 !important' : '1px solid #cbd5e1',
                  color: '#071437',
                  backgroundColor: '#ffffff',
                  fontFamily: '"Inter", sans-serif',
                  transition: 'all 0.2s ease',
                  boxSizing: 'border-box',
                  '&::placeholder': {
                    color: '#8c9bb0',
                    fontWeight: 400,
                  },
                  '&:focus': {
                    outline: 'none',
                    borderColor: otpError ? '#FA6F90 !important' : '#DB5942 !important',
                    boxShadow: otpError
                      ? '0 0 0 3px rgba(250, 111, 144, 0.15)'
                      : '0 0 0 3px rgba(219, 89, 66, 0.15)',
                  },
                }}
              />
            )}
          />
        </Box>

        {otpError && (
          <Typography
            sx={{
              color: '#FA6F90',
              fontSize: '12px',
              fontWeight: 400,
              mt: '8px',
              textAlign: 'center',
              lineHeight: 1.3,
            }}
          >
            {otpError.startsWith('*') ? otpError : `*${otpError}`}
          </Typography>
        )}
      </Box>

      {/* ── Resend OTP Link ── */}
      <Box sx={{ textAlign: 'center', mt: '1rem', mb: '1.75rem' }}>
        <Link
          component="button"
          type="button"
          onClick={handleResendOtp}
          disabled={isSendingOtp}
          variant="forgotPassword"
          sx={{
            color: '#DB5942',
            textDecoration: 'underline',
            fontSize: '13.5px',
            border: 'none',
            background: 'none',
            padding: 0,
            cursor: isSendingOtp ? 'default' : 'pointer',
          }}
        >
          {isSendingOtp ? 'Sending OTP...' : 'Resend OTP?'}
        </Link>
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

        {/* Verify OTP Button */}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isLoading}
          startIcon={
            isVerifyingOtp ? (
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
          {isVerifyingOtp ? 'Verifying...' : 'Verify OTP'}
        </Button>
      </Stack>
    </Stack>
  );
}
