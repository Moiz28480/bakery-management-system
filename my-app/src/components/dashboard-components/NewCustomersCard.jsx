import { Avatar, Box, Typography, Paper, Stack } from '@mui/material';
import { useDashboardContext } from '../../context/DashboardContext';

const heroAvatarBaseSx = {
  width: '46px',
  height: '46px',
  fontWeight: 600,
  fontSize: '0.875rem',
  border: '2px solid #ffffff',
  marginLeft: '-10px',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  userSelect: 'none',
  '&:first-of-type': {
    marginLeft: 0,
  },
};

export default function NewCustomersCard({
  statNumber,
  label,
  heroesTitle,
  heroesList,
  extraCount,
}) {
  const { stats } = useDashboardContext();

  const finalStat = statNumber ?? stats?.newCustomers ?? '0';
  const finalLabel = label ?? 'New Customers This Month';
  const finalTitle = heroesTitle ?? "Today’s Heroes";
  const rawHeroes = heroesList ?? stats?.heroes;
  const finalHeroes = Array.isArray(rawHeroes) ? rawHeroes : [];
  const finalExtra = extraCount ?? stats?.heroesExtra ?? '';

  return (
    <Paper variant="statCardCompact" elevation={0}>
      {/* ── Top Stat Section ── */}
      <Box>
        <Typography
          sx={(theme) => ({
            fontSize: '1.75rem',
            fontWeight: 700,
            color: '#071437',
            letterSpacing: '-0.5px',
            lineHeight: 1.2,
            mb: '4px',
            [theme.breakpoints.down('sm')]: {
              fontSize: '1.375rem',
            },
          })}
        >
          {finalStat}
        </Typography>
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

      {/* ── Heroes Section ── */}
      <Box sx={{ marginTop: '24px' }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: '0.875rem',
            color: '#071437',
            marginBottom: '8px',
          }}
        >
          {finalTitle}
        </Typography>

        <Stack direction="row" sx={{ alignItems: 'center' }}>
          {finalHeroes.map((hero, idx) => {
            // Safely extract string letter whether API returns object or plain string
            const heroLetter =
              typeof hero === 'object' && hero !== null
                ? (hero.initialLetter || hero.letter || hero.name || '')
                : String(hero ?? '');

            return (
              <Avatar
                key={idx}
                sx={{
                  ...heroAvatarBaseSx,
                  backgroundColor: '#ffe7de',
                  color: '#e0533c',
                }}
              >
                {heroLetter}
              </Avatar>
            );
          })}

          {Boolean(finalExtra) && (
            <Avatar
              sx={{
                ...heroAvatarBaseSx,
                backgroundColor: '#d2dce8',
                color: '#4a6282',
                fontSize: '0.75rem',
              }}
            >
              {finalExtra}
            </Avatar>
          )}
        </Stack>
      </Box>
    </Paper>
  );
}
