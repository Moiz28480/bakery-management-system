import { useRef } from 'react';
import { Box, IconButton } from '@mui/material';
import UploadArrowIcon from '../../assets/image/svgs/upload-arrow.svg?react';
import UploadDeleteCrossIcon from '../../assets/image/svgs/upload-delete-cross.svg?react';

export default function ImageUploadBox({
  id = 'fileUploadInput',
  imagePreview,
  onImageChange,
  onImageRemove,
  inputRef,
  title = 'Click to upload image',
  showRemoveButton = true,
  sx,
}) {
  const localRef = useRef(null);
  const fileInputRef = inputRef || localRef;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (onImageChange) onImageChange(url, file);
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (onImageRemove) onImageRemove();
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', margin: '16px 0 20px', ...sx }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <Box
          component="label"
          htmlFor={id}
          title={title}
          sx={{
            width: '112px',
            height: '112px',
            border: '1px solid #DB5942',
            backgroundColor: '#fff8f3',
            borderRadius: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box',
            userSelect: 'none',
            transition: 'border-color 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              borderColor: '#c84630',
              backgroundColor: '#fef1ec',
              '& .upload-center-circle': {
                backgroundColor: '#f8ded2',
              },
            },
          }}
        >
          <Box
            component="input"
            ref={fileInputRef}
            type="file"
            id={id}
            accept="image/*"
            onChange={handleFileChange}
            sx={{ display: 'none' }}
          />
          <Box
            className="upload-center-circle"
            sx={{
              width: '52px',
              height: '52px',
              background: 'linear-gradient(270deg, rgba(251, 119, 18, 0.1) 0%, rgba(129, 0, 84, 0.1) 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s ease',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            <UploadArrowIcon width={22} height={22} style={{ color: '#DB5942' }} />
          </Box>
          {imagePreview && (
            <Box
              component="img"
              src={imagePreview}
              alt="Preview"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '19px',
                zIndex: 2,
                display: 'block',
              }}
            />
          )}
        </Box>

        {showRemoveButton && (
          <IconButton
            onClick={handleRemove}
            title={imagePreview ? 'Remove image' : 'Clear / Reset'}
            size="small"
            sx={{
              position: 'absolute !important',
              top: '-12px !important',
              right: '-12px !important',
              width: '28px !important',
              height: '28px !important',
              minWidth: '28px !important',
              borderRadius: '50% !important',
              backgroundColor: '#ffe0d4 !important',
              padding: '0 !important',
              display: 'flex !important',
              alignItems: 'center !important',
              justifyContent: 'center !important',
              cursor: 'pointer !important',
              zIndex: '10 !important',
              border: 'none !important',
              transition: 'background-color 0.2s ease, transform 0.2s ease',
              '&:hover': {
                backgroundColor: '#fdd3c4 !important',
                transform: 'scale(1.08)',
              },
              '&:active': {
                backgroundColor: '#fbbfae !important',
                transform: 'scale(0.96)',
              },
            }}
          >
            <UploadDeleteCrossIcon width={12} height={12} style={{ color: '#DB5942' }} />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}

