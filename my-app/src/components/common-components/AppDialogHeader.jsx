import { DialogTitle, IconButton } from '@mui/material';
import CloseModalIcon from '../../assets/image/svgs/close-modal.svg?react';

export default function AppDialogHeader({ id, title, onClose, closeAriaLabel = 'Close', sx }) {
  return (
    <>
      <DialogTitle id={id} sx={sx}>
        {title}
      </DialogTitle>
      {onClose && (
        <IconButton
          type="button"
          onClick={onClose}
          size="small"
          aria-label={closeAriaLabel}
          color="modalClose"
        >
          <CloseModalIcon width={14} height={14} style={{ flexShrink: 0 }} />
        </IconButton>
      )}
    </>
  );
}

