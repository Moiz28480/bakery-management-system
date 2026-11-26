import { Box, TextField, InputAdornment, IconButton } from '@mui/material';
import CalendarIcon from '../../assets/image/svgs/fi_calendar.svg?react';
import ClearIcon from '../../assets/image/svgs/clear.svg?react';

export default function DateFilterInput({
  value = '',
  onChange,
  onClear,
  placeholder = 'Select date',
  iconColor = '#071437',
  wrapperSx,
  sx,
  fullWidth = true,
  ...props
}) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } });
    }
  };

  return (
    <Box className="custom-filter-input-wrapper" sx={wrapperSx}>
      <TextField
        fullWidth={fullWidth}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <CalendarIcon width={14} height={14} style={{ color: iconColor, flexShrink: 0 }} />
              </InputAdornment>
            ),
            endAdornment: value ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={handleClear}
                  className="filter-clear-btn"
                  title="Clear"
                >
                  <ClearIcon width={12} height={12} style={{ flexShrink: 0 }} />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            width: '100%',
            height: '42px',
            borderRadius: '50px',
            backgroundColor: '#ffffff',
            fontSize: '0.84375rem',
            color: '#071437',
            paddingLeft: '14px',
            paddingRight: '12px',
            transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
            '& fieldset': {
              borderColor: '#e2e8f0',
              borderWidth: '1.5px',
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
              boxShadow: 'none',
              '& fieldset': {
                borderColor: '#FFE0D4 !important',
                borderWidth: '2px !important',
              },
            },
            '& input::placeholder, &::placeholder': {
              color: '#8e9baf',
              opacity: 1,
              fontSize: '0.84375rem',
              fontWeight: 400,
            },
          },
          ...sx,
        }}
        {...props}
      />
    </Box>
  );
}

