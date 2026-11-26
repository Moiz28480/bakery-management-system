import { Box, Autocomplete, TextField, InputAdornment, IconButton } from '@mui/material';
import ClearIcon from '../../assets/image/svgs/clear.svg?react';

export default function StatusFilterSelect({
  value = '',
  onChange,
  onClear,
  options = [],
  placeholder = 'Select Status',
  wrapperSx,
  minWidth = '150px',
  ...props
}) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange('');
    }
  };

  return (
    <Box className="custom-filter-input-wrapper" sx={{ minWidth, ...wrapperSx }}>
      <Autocomplete
        freeSolo
        disableClearable
        openOnFocus
        options={options}
        value={value}
        inputValue={value}
        onInputChange={(_, newValue) => onChange && onChange(newValue)}
        sx={{
          width: '100%',
          '& .MuiAutocomplete-inputRoot': {
            padding: '0 12px 0 14px !important',
            height: '42px',
            borderRadius: '50px',
            backgroundColor: '#ffffff',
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
          },
          '& .MuiAutocomplete-input': {
            padding: '0 !important',
            minWidth: '0 !important',
            fontSize: '0.84375rem',
            color: '#071437',
          },
        }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: '14px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
              fontSize: '0.84375rem',
            },
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            fullWidth
            placeholder={placeholder}
            variant="outlined"
            slotProps={{
              ...params.slotProps,
              input: {
                ...params.slotProps?.input,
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
                ) : (
                  params.slotProps?.input?.endAdornment
                ),
              },
            }}
          />
        )}
        {...props}
      />
    </Box>
  );
}

