import { useState } from 'react';
import { Box, InputLabel, OutlinedInput, InputAdornment, IconButton, Typography } from '@mui/material';
import LockOutlineIcon from '../../assets/image/svgs/lock.svg?react';
import EyeIcon from '../../assets/image/svgs/u_eye.svg?react';
import EyeOffIcon from '../../assets/image/svgs/eye-off.svg?react';

export default function PasswordTextField({
  id = 'password',
  label = 'Password',
  value = '',
  onChange,
  placeholder = 'enter your password here...',
  autoComplete = 'current-password',
  required = true,
  showPassword: controlledShow,
  onTogglePassword: controlledToggle,
  error = false,
  helperText,
  sx,
  ...props
}) {
  const [internalShow, setInternalShow] = useState(false);
  const isControlled = controlledShow !== undefined;
  const isVisible = isControlled ? controlledShow : internalShow;

  const handleToggle = () => {
    if (controlledToggle) {
      controlledToggle();
    } else {
      setInternalShow((prev) => !prev);
    }
  };

  return (
    <Box sx={sx}>
      {label && <InputLabel htmlFor={id}>{label}</InputLabel>}
      <OutlinedInput
        id={id}
        type={isVisible ? 'text' : 'password'}
        size="pill"
        fullWidth
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        error={error}
        placeholder={placeholder}
        required={required}
        startAdornment={
          <InputAdornment position="start">
            <LockOutlineIcon width={18.33} height={15} style={{ color: error ? '#FA6F90' : '#071437', flexShrink: 0 }} />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              color="eye"
              onClick={handleToggle}
              edge="end"
              aria-label={`Toggle ${label.toLowerCase()} visibility`}
            >
              {isVisible ? (
                <EyeOffIcon width={20} height={20} style={{ color: error ? '#FA6F90' : '#071437', flexShrink: 0 }} />
              ) : (
                <EyeIcon width={20} height={20} style={{ color: error ? '#FA6F90' : '#071437', flexShrink: 0 }} />
              )}
            </IconButton>
          </InputAdornment>
        }
        sx={{
          borderRadius: '50px !important',
          '&.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderColor: '#FA6F90 !important',
            borderWidth: '1.5px !important',
          },
        }}
        {...props}
      />
      {helperText && (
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
          {helperText.startsWith('*') ? helperText : `*${helperText}`}
        </Typography>
      )}
    </Box>
  );
}
