import { Stack, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ActionViewIcon from '../../assets/image/svgs/action-view-eye.svg?react';
import ActionEditIcon from '../../assets/image/svgs/action-edit-pencil.svg?react';
import ActionDeleteIcon from '../../assets/image/svgs/action-delete-trash.svg?react';

const actionBtnSx = {
  width: '30px',
  height: '30px',
  minWidth: '30px',
  p: 0,
  borderRadius: '8px',
  color: '#596279',
  backgroundColor: 'transparent',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
  '& .MuiTouchRipple-root': {
    display: 'none',
  },
  '& svg': {
    flexShrink: 0,
  },
  '& svg path, & path': {
    fill: 'currentColor',
    transition: 'fill 0.15s ease',
  },
  '&:hover': {
    color: '#DB5942',
    backgroundColor: 'transparent',
    '& svg path, & path': {
      fill: '#DB5942 !important',
    },
  },
  '&:active, &.active, &.Mui-focusVisible': {
    backgroundColor: '#DB5942 !important',
    color: '#ffffff !important',
    borderRadius: '8px !important',
    '& svg path, & path': {
      fill: '#ffffff !important',
    },
  },
};

export default function TableActionButtons({
  viewTo,
  onView,
  viewTitle = 'View Details',
  editTo,
  onEdit,
  editTitle = 'Edit',
  onDelete,
  deleteTitle = 'Delete',
  sx,
  ...props
}) {
  const showView = Boolean(viewTo || onView);
  const showEdit = Boolean(editTo || onEdit);
  const showDelete = Boolean(onDelete);

  return (
    <Stack
      component="span"
      direction="row"
      className="actions-group"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '8px',
        height: '30px',
        ...sx,
      }}
      {...props}
    >
      {showView && (
        <IconButton
          size="small"
          className="action-icon"
          title={viewTitle}
          disableRipple
          sx={actionBtnSx}
          {...(viewTo ? { component: RouterLink, to: viewTo } : { onClick: onView })}
        >
          <ActionViewIcon width={15} height={12} />
        </IconButton>
      )}

      {showEdit && (
        <IconButton
          size="small"
          className="action-icon"
          title={editTitle}
          disableRipple
          sx={actionBtnSx}
          {...(editTo ? { component: RouterLink, to: editTo } : { onClick: onEdit })}
        >
          <ActionEditIcon width={15} height={15} />
        </IconButton>
      )}

      {showDelete && (
        <IconButton
          size="small"
          className="action-icon action-delete"
          title={deleteTitle}
          disableRipple
          sx={actionBtnSx}
          onClick={onDelete}
        >
          <ActionDeleteIcon width={18} height={18} />
        </IconButton>
      )}
    </Stack>
  );
}

