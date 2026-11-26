import { Box, Stack } from '@mui/material';
import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import SidebarNav from './SidebarNav';
import dashboardBg from '../../assets/image/common/dashboard-background.jpg';

export default function AppLayout({ children, title, breadcrumb }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100vw',
        overflowX: 'clip',
        backgroundImage: `url(${dashboardBg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        padding: {
          xs: '88px 15px 16px 0',
          sm: '90px 15px 16px 0',
          md: '94px 15px 20px 0',
          lg: '98px 15px 24px 0',
        },
        boxSizing: 'border-box',
        color: '#071437',
        fontFamily: '"Inter", sans-serif',
      }}
    >
      {/* ── Fixed Top Header Bar ── */}
      <TopBar title={title} breadcrumb={breadcrumb} />

      <Stack
        direction="row"
        spacing="16px"
        useFlexGap
        sx={{ alignItems: 'stretch', width: '100%' }}
      >
        {/* ── Fixed Sidebar ── */}
        <SidebarNav />

        {/* ── Main Content Area ── */}
        <Box
          component="main"
          sx={{
            ml: '74px',
            width: 'calc(100% - 74px)',
            maxWidth: 'calc(100% - 74px)',
            flexGrow: 1,
            boxSizing: 'border-box',
            p: 0,
          }}
        >
          {children || <Outlet />}
        </Box>
      </Stack>
    </Box>
  );
}
