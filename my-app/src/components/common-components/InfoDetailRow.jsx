import { Box, Typography } from '@mui/material';

export default function InfoDetailRow({
  icon: IconComponent,
  label,
  value,
  isHighlight = false,
  iconSize = 20,
  sx,
}) {
  const renderIcon = () => {
    if (!IconComponent) return null;
    if (typeof IconComponent === 'string') {
      return (
        <Box
          component="img"
          src={IconComponent}
          alt=""
          sx={{
            width: `${iconSize}px`,
            height: `${iconSize}px`,
            minWidth: `${iconSize}px`,
            minHeight: `${iconSize}px`,
            maxWidth: `${iconSize}px`,
            maxHeight: `${iconSize}px`,
            objectFit: 'contain',
            display: 'block',
            flexShrink: 0,
          }}
        />
      );
    }
    if (typeof IconComponent === 'object' && IconComponent !== null && '$$typeof' in IconComponent) {
      return IconComponent;
    }
    return (
      <IconComponent
        width={iconSize}
        height={iconSize}
        style={{
          width: `${iconSize}px`,
          height: `${iconSize}px`,
          minWidth: `${iconSize}px`,
          minHeight: `${iconSize}px`,
          maxWidth: `${iconSize}px`,
          maxHeight: `${iconSize}px`,
          flexShrink: 0,
          display: 'block',
        }}
      />
    );
  };

  return (
    <Box className="info-detail-row" sx={sx}>
      <Box className="icon-circle-soft">
        {renderIcon()}
      </Box>
      <Box className="info-text-group">
        <Typography component="span" className="info-label">
          {label}
        </Typography>
        <Typography
          component="span"
          className="info-val"
          sx={isHighlight ? { color: '#e0533c !important', fontWeight: '600 !important' } : undefined}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

