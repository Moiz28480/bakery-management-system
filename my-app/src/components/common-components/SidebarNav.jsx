import { Box, Tooltip, List, ListItem, IconButton } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useDashboardContext } from '../../context/DashboardContext';
import { colors } from '../../context/theme';
import NavDashboardIcon from '../../assets/image/svgs/nav-dashboard.svg?react';
import NavUsersIcon from '../../assets/image/svgs/nav-users.svg?react';
import NavItemsIcon from '../../assets/image/svgs/nav-items.svg?react';
import NavLayersIcon from '../../assets/image/svgs/nav-layers.svg?react';
import NavOrdersIcon from '../../assets/image/svgs/nav-orders.svg?react';
import NavReceiptsIcon from '../../assets/image/svgs/nav-receipts.svg?react';
import NavAnalyticsIcon from '../../assets/image/svgs/nav-analytics.svg?react';

export default function SidebarNav() {
  const { setActiveNav } = useDashboardContext();
  const location = useLocation();

  const navItems = [
    { key: 'dashboard', title: 'Dashboard', to: '/dashboard', icon: NavDashboardIcon },
    { key: 'customers', title: 'Customers List', to: '/customer-list', icon: NavUsersIcon },
    { key: 'items', title: 'Items List', to: '/item-list', icon: NavItemsIcon },
    { key: 'categories', title: 'Item Categories', to: '/item-categories', icon: NavLayersIcon },
    { key: 'orders', title: 'Orders List', to: '/orders-list', icon: NavOrdersIcon },
    { key: 'invoices', title: 'Invoices List', to: '/invoices-list', icon: NavReceiptsIcon },
    { key: 'analytics', title: 'Analytics', to: '#', icon: NavAnalyticsIcon },
  ];

  return (
    <Box
      component="aside"
      sx={{
        position: 'fixed',
        top: '78px',
        left: 0,
        width: '74px',
        minWidth: '74px',
        maxWidth: '74px',
        height: 'calc(100vh - 78px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 990,
      }}
    >
      <List
        component="nav"
        aria-label="Sidebar navigation"
        disablePadding
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: '8px', sm: '12px', md: '16px' },
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isRouteMatch = item.to.startsWith('/') && (
            location.pathname === item.to ||
            (item.to === '/customer-list' && (location.pathname === '/customers' || location.pathname.startsWith('/customer'))) ||
            (item.to === '/item-list' && (location.pathname === '/items' || location.pathname.startsWith('/item-list'))) ||
            (item.to === '/item-categories' && (location.pathname === '/categories' || location.pathname.startsWith('/item-categories'))) ||
            (item.to === '/orders-list' && (location.pathname === '/orders' || location.pathname.startsWith('/order'))) ||
            (item.to === '/invoices-list' && (location.pathname === '/invoices' || location.pathname.startsWith('/invoice') || location.pathname === '/receipts'))
          );
          const isActive = isRouteMatch;

          return (
            <ListItem key={item.key} disablePadding sx={{ width: 'auto' }}>
              <Tooltip title={item.title} placement="right" arrow>
                <IconButton
                  component={item.to.startsWith('/') ? RouterLink : 'a'}
                  to={item.to.startsWith('/') ? item.to : undefined}
                  href={item.to.startsWith('/') ? undefined : item.to}
                  aria-label={item.title}
                  onClick={() => setActiveNav(item.key)}
                  sx={{
                    width: { xs: '34px', sm: '38px', md: '46px' },
                    height: { xs: '34px', sm: '38px', md: '46px' },
                    borderRadius: '50% !important',
                    p: 0,
                    backgroundColor: isActive ? colors.accent : colors.sidebarBg,
                    color: isActive ? `${colors.white} !important` : `${colors.sidebarText} !important`,
                    userSelect: 'none',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(224, 83, 60, 0.35)' : 'none',
                    '&:hover': {
                      backgroundColor: isActive ? colors.accent : colors.sidebarHover,
                      color: isActive ? `${colors.white} !important` : '#122a28 !important',
                    },
                  }}
                >
                  <Icon width={18} height={18} style={{ color: isActive ? colors.white : colors.sidebarText, flexShrink: 0 }} />
                </IconButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
