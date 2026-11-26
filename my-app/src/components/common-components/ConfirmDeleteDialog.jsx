import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Box,
  Button,
  Stack,
} from '@mui/material';
import deleteIconGif from '../../assets/image/common/delete-icon.gif';

export default function ConfirmDeleteDialog({
  open = false,
  onClose,
  onConfirm,
  title = 'Delete Item',
  description = 'Are you sure you want to delete this item? This action cannot be undone, and all associated details will be permanently removed.',
  confirmText = 'Delete',
  cancelText = 'Cancel',
  loading = false,
}) {
  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      role="alertdialog"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      slotProps={{ paper: { variant: 'deleteItemDialog' } }}
    >
      {/* GIF Icon */}
      <Stack
        sx={{
          alignItems: 'center',
          justifyContent: 'center',
          width: '409px',
          maxWidth: '100%',
          height: '173px',
          margin: '0 auto 15px auto',
        }}
      >
        <Box
          component="img"
          src={deleteIconGif}
          alt=""
          sx={{ maxHeight: '173px', maxWidth: '100%', objectFit: 'contain' }}
        />
      </Stack>

      {/* Title */}
      <DialogTitle id="delete-dialog-title">{title}</DialogTitle>

      {/* Description */}
      <DialogContent>
        <DialogContentText id="delete-dialog-description">{description}</DialogContentText>
      </DialogContent>

      {/* Action Buttons */}
      <DialogActions disableSpacing>
        <Button
          type="button"
          variant="cancel"
          onClick={onClose}
          disabled={loading}
          sx={{ flex: 1, width: '197px', height: '48px', fontSize: '0.9375rem', fontWeight: 600 }}
        >
          {cancelText}
        </Button>
        <Button
          type="button"
          variant="delete"
          onClick={onConfirm}
          disabled={loading}
          sx={{ flex: 1, width: '197px', height: '48px', fontSize: '0.9375rem', fontWeight: 600 }}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

