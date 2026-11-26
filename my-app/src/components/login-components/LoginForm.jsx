import {
  Box,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Button,
  Link,
  Stack,
  Typography,
  CircularProgress,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useLoginContext } from '../../context/LoginContext';
import EmailIcon from '../../assets/image/svgs/envelop.svg?react';
import LogInIcon from '../../assets/image/svgs/fi_log-in.svg?react';
import { PasswordTextField } from '../common-components';

export default function LoginForm() {
  const {
    email,
    password,
    showPassword,
    isLoading,
    emailError,
    passwordError,
    handleEmailChange,
    handlePasswordChange,
    handleTogglePassword,
    handleSubmit,
  } = useLoginContext();

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit}
      noValidate
      spacing={{ xs: '28px', lg: '40px' }}
      useFlexGap
      sx={{
        width: '100%',
      }}
    >
      {/* ── Input fields ── */}
      <Stack
        spacing="15px"
        useFlexGap
        sx={{
          width: '100%',
          maxWidth: '440px',
          mx: 'auto',
        }}
      >
        {/* Email */}
        <Box sx={{ textAlign: 'left' }}>
          <InputLabel htmlFor="loginEmail">Email Address</InputLabel>
          <OutlinedInput
            id="loginEmail"
            type="email"
            size="pill"
            fullWidth
            autoComplete="off"
            value={email}
            onChange={handleEmailChange}
            error={Boolean(emailError)}
            placeholder="enter your email address here..."
            startAdornment={
              <InputAdornment position="start">
                <EmailIcon
                  width={16}
                  height={15}
                  style={{ color: emailError ? '#FA6F90' : '#071437', flexShrink: 0 }}
                />
              </InputAdornment>
            }
            required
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

        {/* Password */}
        <Box sx={{ textAlign: 'left' }}>
          <PasswordTextField
            id="loginPassword"
            label="Password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="enter your password here..."
            autoComplete="current-password"
            showPassword={showPassword}
            onTogglePassword={handleTogglePassword}
            error={Boolean(passwordError)}
            helperText={passwordError}
          />
        </Box>

        {/* Forgot password */}
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <Link
            component={RouterLink}
            to="/email-verify"
            variant="forgotPassword"
          >
            Forgot Password?
          </Link>
        </Stack>
      </Stack>

      {/* ── Submit button ── */}
      <Box
        sx={{
          width: '100%',
          maxWidth: '440px',
          height: '42px',
          px: { xs: '16px', lg: '80px' },
          mx: 'auto',
        }}
      >
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          disabled={isLoading}
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <LogInIcon width={20} height={20} style={{ color: 'white', flexShrink: 0 }} />
            )
          }
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Button>
      </Box>
    </Stack>
  );
}
