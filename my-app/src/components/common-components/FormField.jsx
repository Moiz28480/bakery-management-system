import { FormControl, FormLabel, Typography, TextField } from '@mui/material';

const pillInputStyles = {
  '& .MuiOutlinedInput-root': {
    height: '44px',
    borderRadius: '50px',
    backgroundColor: '#ffffff',
    fontSize: '0.84375rem',
    color: '#071437',
    transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
    '& fieldset': {
      borderColor: '#e2e8f0',
      borderWidth: '1.2px',
      transition: 'border-color 0.2s ease, border-width 0.2s ease',
    },
    '&:hover': {
      backgroundColor: '#fffdfcff',
      '& fieldset': {
        borderColor: '#FFE0D4 !important',
        borderWidth: '2px !important',
      },
    },
    '&.Mui-focused': {
      backgroundColor: '#fffdfcff',
      '& fieldset': {
        borderColor: '#FFE0D4 !important',
        borderWidth: '2px !important',
      },
    },
    '& input::placeholder': {
      color: '#98a2b3',
      opacity: 1,
      fontSize: '0.84375rem',
    },
  },
};

const textareaStyles = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    fontSize: '0.84375rem',
    color: '#071437',
    padding: '12px 16px',
    transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
    '& fieldset': {
      borderColor: '#e2e8f0',
      borderWidth: '1.2px',
      transition: 'border-color 0.2s ease, border-width 0.2s ease',
    },
    '&:hover': {
      backgroundColor: '#fffdfcff',
      '& fieldset': {
        borderColor: '#FFE0D4 !important',
        borderWidth: '2px !important',
      },
    },
    '&.Mui-focused': {
      backgroundColor: '#fffdfcff',
      '& fieldset': {
        borderColor: '#FFE0D4 !important',
        borderWidth: '2px !important',
      },
    },
    '& textarea::placeholder': {
      color: '#98a2b3',
      opacity: 1,
      fontSize: '0.84375rem',
    },
  },
};

export default function FormField({
  id,
  label,
  required = false,
  value,
  onChange,
  placeholder,
  error = false,
  helperText,
  multiline = false,
  minRows = 4,
  fullWidth = true,
  sx,
  formControlSx,
  slotProps,
  ...props
}) {
  const defaultSx = multiline ? textareaStyles : pillInputStyles;

  return (
    <FormControl fullWidth={fullWidth} sx={formControlSx}>
      {label && (
        <FormLabel
          htmlFor={id}
          sx={{
            fontSize: '0.84375rem',
            fontWeight: 500,
            color: '#344054',
            mb: '6px',
            display: 'block',
            '&.Mui-focused': { color: '#344054' },
          }}
        >
          {label}
          {required && (
            <Typography
              component="span"
              sx={{ color: '#E0533C', ml: '2px', fontSize: 'inherit', fontWeight: 'inherit' }}
            >
              *
            </Typography>
          )}
        </FormLabel>
      )}
      <TextField
        id={id}
        fullWidth={fullWidth}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        error={Boolean(error)}
        helperText={helperText}
        multiline={multiline}
        minRows={multiline ? minRows : undefined}
        sx={{ ...defaultSx, ...sx }}
        slotProps={slotProps}
        {...props}
      />
    </FormControl>
  );
}
