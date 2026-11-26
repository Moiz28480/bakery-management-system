import { Box, Chip, Typography, Paper, LinearProgress, Stack } from '@mui/material';
import { useDashboardContext } from '../../context/DashboardContext';
import ArrowDownShortIcon from '../../assets/image/svgs/arrow-down-short.svg?react';

export default function OrdersThisMonthCard({
  statNumber,
  changeBadge,
  label,
  goalText,
  goalPercentage,
}) {
  const { stats } = useDashboardContext();

  const finalStat = statNumber ?? stats?.ordersThisMonth ?? '0';
  const finalChange = changeBadge ?? stats?.ordersChange ?? '0%';
  const finalLabel = label ?? 'Orders This Month';
  const finalGoalText = goalText ?? stats?.goalText ?? '0 to Goal';
  const rawPercentage = Number(goalPercentage ?? stats?.goalPercentage ?? 0);
  const finalPercentage = isNaN(rawPercentage) ? 0 : Math.min(100, Math.max(0, rawPercentage));

  return (
    <Paper variant="statCardCompact" elevation={0}>
      {/* ── Top Stat Section ── */}
      <Box>
        <Stack direction="row" spacing="8px" useFlexGap sx={{ alignItems: 'center', mb: '4px' }}>
          <Typography
            component="span"
            sx={(theme) => ({
              fontSize: '1.75rem',
              fontWeight: 700,
              color: '#071437',
              letterSpacing: '-0.5px',
              lineHeight: 1.2,
              [theme.breakpoints.down('sm')]: {
                fontSize: '1.375rem',
              },
            })}
          >
            {finalStat}
          </Typography>
          <Chip
            icon={<ArrowDownShortIcon width={14} height={14} style={{ color: '#e11d48', flexShrink: 0 }} />}
            label={finalChange}
            sx={{
              height: 'auto',
              backgroundColor: '#ffe4e6',
              color: '#e11d48',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '3px 10px',
              '& .MuiChip-icon': {
                ml: 0,
                mr: '2px',
                color: '#e11d48',
              },
              '& .MuiChip-label': {
                p: 0,
                lineHeight: 1.2,
              },
            }}
          />
        </Stack>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            color: '#64748b',
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          {finalLabel}
        </Typography>
      </Box>

      {/* ── Goal Progress Section ── */}
      <Box sx={{ marginTop: '24px' }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <Typography
            component="span"
            sx={{
              fontWeight: 700,
              fontSize: '0.8125rem',
              color: '#071437',
            }}
          >
            {finalGoalText}
          </Typography>
          <Typography
            component="span"
            sx={{
              fontWeight: 500,
              fontSize: '0.8125rem',
              color: '#64748b',
            }}
          >
            {finalPercentage}%
          </Typography>
        </Stack>

        <LinearProgress variant="determinate" value={finalPercentage} />
      </Box>
    </Paper>
  );
}
