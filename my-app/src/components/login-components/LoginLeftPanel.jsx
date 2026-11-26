import { Box, Grid, Stack, Typography } from '@mui/material';
import CheckCircleFillIcon from '../../assets/image/svgs/check-circle-fill.svg?react';
import loginIllustration from '../../assets/image/login-page-Images/login-food-illustration.png';

const FEATURE_COLUMNS = [
  [
    'Customer & Order Management',
    'Real-Time Order Tracking',
    'Pickup & Delivery Scheduling',
  ],
  [
    'Automated Invoicing & Billing',
    'Stock & Inventory Monitoring',
    'Sales & Performance Reports',
  ],
];

export default function LoginLeftPanel() {
  return (
    <Stack
      sx={{
        justifyContent: 'space-between',
        alignItems: { xs: 'center', lg: 'flex-start' },
        width: { xs: '100%', lg: '75%' },
        minHeight: { xs: 'auto', lg: '100vh' },
        padding: {
          xs: '0',
          md: '0',
          lg: '3.5rem clamp(380px, 29vw, 520px) 3.5rem clamp(24px, 4vw, 64px)',
        },
        textAlign: { xs: 'center', lg: 'left' },
        order: { xs: 1, lg: 0 },
        maxWidth: { xs: '680px', lg: 'none' },
        margin: { xs: '0 auto 2rem auto', lg: '0' },
      }}
    >
      {/* ── Heading + Description ── */}
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="h2"
          sx={{
            color: '#DB5942',
            lineHeight: { xs: '36px', lg: '40px' },
            fontSize: {
              xs: 'clamp(1.5rem, 4vw, 2.1rem)',
              lg: '28px',
            },
            letterSpacing: '-0.02em',
            mb: '0.75rem',
          }}
        >
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: '36px', fontWeight: 700, color: '#DB5942' }}>
            Manage
          </Box>{' '}
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: '40px', fontWeight: 400, color: '#DB5942' }}>
            Your
          </Box>{' '}
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: '36px', fontWeight: 700, color: '#DB5942' }}>
            Bakery Orders
          </Box>{' '}
          <Box component="span" sx={{ fontSize: 'inherit', lineHeight: '40px', fontWeight: 400, color: '#DB5942' }}>
            with Ease
          </Box>
        </Typography>

        <Typography
          variant="body2"
          sx={{
            maxWidth: { xs: '620px', lg: '530px' },
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '24px',
            letterSpacing: '0px',
            color: '#596279',
            mx: { xs: 'auto', lg: '0' },
          }}
        >
          BakeryPOS is your all-in-one solution for managing customer orders, tracking
          inventory, and streamlining invoicing. From fresh bakes to seamless delivery,
          stay in control of your bakery's operations effortlessly.
        </Typography>
      </Box>

      {/* ── Illustration ── */}
      <Stack
        direction="row"
        sx={{
          justifyContent: { xs: 'center', lg: 'flex-start' },
          alignItems: 'center',
          my: { xs: '1.5rem', lg: 2 },
        }}
      >
        <Box
          component="img"
          src={loginIllustration}
          alt="Bakery Orders Illustration"
          sx={{
            width: { xs: 'min(100%, 340px)', lg: '640px' },
            height: { xs: 'auto', lg: '280px' },
            objectFit: 'contain',
            maxWidth: '100%',
            mixBlendMode: 'multiply',
          }}
        />
      </Stack>

      {/* ── Feature Grid — mirrors Bootstrap's row g-3 / col-sm-6 exactly ── */}
      <Grid
        container
        spacing="1rem"
        sx={{
          maxWidth: { xs: '620px', lg: '750px' },
          width: '100%',
          margin: { xs: '0.75rem auto 1.5rem auto', lg: '0' },
          textAlign: 'left',
        }}
      >
        {FEATURE_COLUMNS.map((col, ci) => (
          <Grid size={{ xs: 12, sm: 6 }} key={ci} sx={{ display: 'flex', flexDirection: 'column' }}>
            {col.map((feat) => (
              <Stack
                key={feat}
                direction="row"
                spacing="10px"
                useFlexGap
                sx={{
                  alignItems: 'center',
                  fontWeight: 500,
                  fontSize: {
                    xs: 'clamp(13px, 2.2vw, 14.5px)',
                    lg: 'clamp(13px, 1vw, 14.5px)',
                  },
                  mb: '1.7rem',
                }}
              >
                <CheckCircleFillIcon width={20} height={20} style={{ color: '#DB5942', flexShrink: 0 }} />
                <Typography
                  component="span"
                  variant="subtitle1"
                  sx={{ color: '#39435F', fontSize: 'inherit', fontWeight: 500 }}
                >
                  {feat}
                </Typography>
              </Stack>
            ))}
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
