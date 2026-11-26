import { Breadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function PageBreadcrumbs({ items = [], sx }) {
  return (
    <Breadcrumbs
      separator="/"
      aria-label="breadcrumb"
      sx={{
        fontSize: '0.8125rem',
        lineHeight: 1.2,
        color: '#64748b',
        '& .MuiBreadcrumbs-separator': { mx: '6px', color: '#64748b' },
        ...sx,
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        if (isLast || !item.to) {
          return (
            <Typography
              key={item.label || index}
              component="span"
              sx={{ color: '#071437', fontWeight: 500, fontSize: '0.8125rem' }}
            >
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={item.label || index}
            component={RouterLink}
            to={item.to}
            underline="hover"
            sx={{ color: '#64748b', fontSize: '0.8125rem' }}
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}

