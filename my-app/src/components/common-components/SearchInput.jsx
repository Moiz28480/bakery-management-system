import { Box, TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '../../assets/image/svgs/search.svg?react';
import ClearIcon from '../../assets/image/svgs/clear.svg?react';

export default function SearchInput({
  value = '',
  onChange,
  onClear,
  placeholder = 'Start typing to search',
  iconColor = '#071437',
  wrapperSx,
  sx,
  fullWidth = true,
  slotProps,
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
    <Box
      className="search-pill-wrapper"
      sx={{
        width: { xs: '100%', md: '368px' },
        maxWidth: '100%',
        ...wrapperSx,
      }}
    >
      <TextField
        fullWidth={fullWidth}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="outlined"
        slotProps={{
          ...slotProps,
          input: {
            startAdornment: (
              <InputAdornment position="start" sx={{ ml: '2px', mr: '10px' }}>
                <SearchIcon width={16} height={16} style={{ color: iconColor, flexShrink: 0 }} />
              </InputAdornment>
            ),
            endAdornment: value ? (
              <InputAdornment position="end" sx={{ mr: '2px' }}>
                <IconButton
                  size="small"
                  onClick={handleClear}
                  className="search-clear-btn"
                  title="Clear search"
                  sx={{
                    color: '#E0533C',
                    padding: '2px',
                    '&:hover': {
                      backgroundColor: 'rgba(224, 83, 60, 0.08)',
                      color: '#D95338',
                    },
                  }}
                >
                  <ClearIcon width={12} height={12} style={{ flexShrink: 0 }} />
                </IconButton>
              </InputAdornment>
            ) : null,
            ...slotProps?.input,
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            width: '100%',
            height: '48px',
            borderRadius: '50px',
            backgroundColor: '#ffffff',
            fontSize: '0.875rem',
            color: '#071437',
            paddingLeft: '14px',
            paddingRight: '18px',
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
              fontSize: '0.875rem',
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

