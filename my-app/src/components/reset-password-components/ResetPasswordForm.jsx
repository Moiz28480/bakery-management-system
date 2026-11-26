import {
  Box,
  Button,
  Link,
  Stack,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useResetPasswordContext } from '../../context/ResetPasswordContext';
import ArrowBackIcon from '../../assets/image/svgs/arrow_back.svg?react';
import CommentVerifyIcon from '../../assets/image/svgs/u_comment-verify.svg?react';
import { PasswordTextField } from '../common-components';

export default function ResetPasswordForm() {
  const {
    password,
    confirmPassword,
    showPassword,
    showConfirmPassword,
    isLoading,
    passwordError,
    confirmPasswordError,
    successMessage,
    handlePasswordChange,
    handleConfirmPasswordChange,
    handleTogglePassword,
    handleToggleConfirmPassword,
    handleSubmit,
  } = useResetPasswordContext();

  return (
    <Stack
      id="resetStep"
      sx={{
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <Box
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        {successMessage && (
          <Alert severity="success" sx={{ mb: '1.25rem', borderRadius: '8px', fontSize: '0.84rem' }}>
            {successMessage}
          </Alert>
        )}

        {/* ── New Password ── */}
        <Box sx={{ mb: '1.25rem', textAlign: 'left' }}>
          <PasswordTextField
            id="createPassword"
            label="New Password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Create new password here..."
            autoComplete="new-password"
            showPassword={showPassword}
            onTogglePassword={handleTogglePassword}
            error={Boolean(passwordError)}
            helperText={passwordError}
          />
        </Box>

        {/* ── Confirm Password ── */}
        <Box sx={{ mb: '1rem', textAlign: 'left' }}>
          <PasswordTextField
            id="confirmPassword"
            label="Confirm Password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            placeholder="Confirm your password here..."
            autoComplete="new-password"
            showPassword={showConfirmPassword}
            onTogglePassword={handleToggleConfirmPassword}
            error={Boolean(confirmPasswordError)}
            helperText={confirmPasswordError}
          />
        </Box>

        {/* ── Back to Sign In Link ── */}
        <Box sx={{ textAlign: 'right', mb: '3rem' }}>
          <Link
            component={RouterLink}
            to="/login"
            variant="forgotPassword"
          >
            Back to Sign In?
          </Link>
        </Box>

        {/* ── Action Buttons ── */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: '10px', sm: '8px' }}
          useFlexGap
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            mt: '1.5rem',
          }}
        >
          {/* Back to Login Button */}
          <Button
            component={RouterLink}
            to="/login"
            variant="cancel"
            startIcon={<ArrowBackIcon width={20} height={20} style={{ color: '#071437', flexShrink: 0 }} />}
            sx={{
              padding: { xs: '0.75rem 1rem', sm: '0.85rem 2.2rem' },
              width: { xs: '100%', sm: 'auto' },
              fontSize: { xs: '13.5px', sm: '15px' },
              fontWeight: 600,
            }}
          >
            Back to Login
          </Button>

          {/* Reset Password Button */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading}
            startIcon={
              isLoading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <CommentVerifyIcon width={20} height={20} style={{ color: '#ffffff', flexShrink: 0 }} />
              )
            }
            sx={{
              padding: { xs: '0.75rem 1.5rem', sm: '0.85rem 2.2rem' },
              width: { xs: '100%', sm: 'auto' },
              fontSize: { xs: '14px', sm: '15px' },
              fontWeight: 600,
            }}
          >
            {isLoading ? 'Resetting...' : 'Reset Password'}
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
}
