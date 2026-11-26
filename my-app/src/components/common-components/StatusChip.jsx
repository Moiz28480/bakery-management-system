import { Chip } from '@mui/material';

// Numeric enum mapping for Order & Invoice statuses
const NUMERIC_STATUS_MAP = {
  0: 'PENDING',
  1: 'IN PROGRESS',
  2: 'IN PROGRESS',
  3: 'COMPLETED',
  4: 'CANCELLED',
  5: 'CANCELLED',
};

/**
 * Resolve display label and MUI theme chip variant from raw status value.
 * Handles numbers, numeric strings, and text variants (case-insensitive).
 */
const getStatusConfig = (rawStatus = '') => {
  if (rawStatus === null || rawStatus === undefined || rawStatus === '') {
    return { label: 'PENDING', variant: 'statusPending' };
  }

  // Handle numbers or numeric strings (e.g. 0, 1, 2, 3, "2", "3")
  if (typeof rawStatus === 'number' || (!isNaN(rawStatus) && !isNaN(parseFloat(rawStatus)))) {
    const num = Number(rawStatus);
    const mapped = NUMERIC_STATUS_MAP[num] || 'PENDING';
    return getStatusConfig(mapped);
  }

  const s = String(rawStatus).trim().toUpperCase();

  switch (s) {
    case 'COMPLETED':
    case 'COMPLETE':
      return { label: 'COMPLETED', variant: 'statusCompleted' };
    case 'PAID':
      return { label: 'PAID', variant: 'statusCompleted' };
    case 'IN PROGRESS':
    case 'INPROGRESS':
    case 'IN_PROGRESS':
    case 'IN-PROGRESS':
    case 'PROCESSING':
      return { label: 'IN PROGRESS', variant: 'statusInProgress' };
    case 'PENDING':
      return { label: 'PENDING', variant: 'statusPending' };
    case 'UNPAID':
      return { label: 'UNPAID', variant: 'statusDanger' };
    case 'CANCELLED':
    case 'CANCELED':
      return { label: 'CANCELLED', variant: 'statusDanger' };
    default:
      return { label: s, variant: 'statusPending' };
  }
};

export default function StatusChip({ status = '', size = 'small', variant, sx, ...props }) {
  if (status === null || status === undefined || status === '') return null;
  const config = getStatusConfig(status);
  const chipVariant = variant || config.variant;

  return (
    <Chip
      label={config.label}
      variant={chipVariant}
      size={size}
      sx={sx}
      {...props}
    />
  );
}
