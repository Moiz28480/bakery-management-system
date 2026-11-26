import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Stack,
  Typography,
  ButtonBase,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useDashboardContext } from '../../context/DashboardContext';
import { useLogout } from '../../services/auth/useAuthQueries';
import PageBreadcrumbs from './PageBreadcrumbs';
import ChevronDownIcon from '../../assets/image/svgs/chevron-down.svg?react';
import LogoutIcon from '../../assets/image/svgs/logout.svg?react';
import { colors } from '../../context/theme';
import logoImg from '../../assets/image/common/logo.png';
import dashboardBg from '../../assets/image/common/dashboard-background.jpg';

const getRouteHeaderInfo = (pathname) => {
  if (pathname === '/dashboard' || pathname === '/') {
    return { title: 'Dashboard', breadcrumb: null };
  }
  if (
    pathname.startsWith('/customer-detail') ||
    pathname.startsWith('/customer-details') ||
    /^\/customers\/[^/]+$/.test(pathname)
  ) {
    return {
      title: 'Customers Details',
      breadcrumb: (
        <PageBreadcrumbs
          items={[
            { label: 'Customers List', to: '/customers' },
            { label: 'Customer Details' },
          ]}
        />
      ),
    };
  }
  if (pathname.startsWith('/customer')) {
    return { title: 'Customers List', breadcrumb: null };
  }
  if (pathname.startsWith('/item-categories') || pathname === '/categories') {
    return { title: 'Item Categories', breadcrumb: null };
  }
  if (pathname.startsWith('/item')) {
    return { title: 'Items List', breadcrumb: null };
  }
  if (
    pathname.startsWith('/create-order') ||
    pathname.startsWith('/create-new-order') ||
    pathname === '/orders/create'
  ) {
    return {
      title: 'Create New Order',
      breadcrumb: (
        <PageBreadcrumbs
          items={[
            { label: 'Orders List', to: '/orders-list' },
            { label: 'Create new Order' },
          ]}
        />
      ),
    };
  }
  if (
    pathname.startsWith('/order-detail') ||
    pathname.startsWith('/order-details') ||
    /^\/orders\/[^/]+$/.test(pathname)
  ) {
    return {
      title: 'Order Detail',
      breadcrumb: (
        <PageBreadcrumbs
          items={[
            { label: 'Orders List', to: '/orders-list' },
            { label: 'View Order Details' },
          ]}
        />
      ),
    };
  }
  if (pathname.startsWith('/order')) {
    return { title: 'Orders List', breadcrumb: null };
  }
  if (
    pathname.startsWith('/invoice-detail') ||
    pathname.startsWith('/invoice-details') ||
    /^\/invoices\/[^/]+$/.test(pathname)
  ) {
    return {
      title: 'Invoice Detail',
      breadcrumb: (
        <PageBreadcrumbs
          items={[
            { label: 'Order-Based Invoices', to: '/invoices-list' },
            { label: 'View Invoice Details' },
          ]}
        />
      ),
    };
  }
  if (pathname.startsWith('/invoice') || pathname === '/receipts') {
    return { title: 'Invoices List', breadcrumb: null };
  }
  return { title: 'Dashboard', breadcrumb: null };
};

export default function TopBar({ title, breadcrumb }) {
  const {
    selectedLanguage,
    selectLanguage,
    languageOptions,
    user,
    pageTitle,
    pageBreadcrumb,
  } = useDashboardContext();
  const [langAnchorEl, setLangAnchorEl] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const location = useLocation();

  const langOpen = Boolean(langAnchorEl);
  const profileOpen = Boolean(profileAnchorEl);

  const routeInfo = getRouteHeaderInfo(location.pathname);
  const displayTitle = title || pageTitle || routeInfo.title;
  const displayBreadcrumb =
    breadcrumb !== undefined && breadcrumb !== null
      ? breadcrumb
      : pageBreadcrumb !== undefined && pageBreadcrumb !== null
      ? pageBreadcrumb
      : routeInfo.breadcrumb;

  const logoutMutation = useLogout();

  const handleLogout = (e) => {
    e.preventDefault();
    setProfileAnchorEl(null);
    logoutMutation.mutate();
  };

  return (
    <AppBar
      component="header"
      position="fixed"
      elevation={0}
      sx={{
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: '78px',
        zIndex: 1030,
        backgroundColor: '#faf7f2',
        backgroundImage: `url(${dashboardBg})`,
        backgroundPosition: 'center top',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        color: '#071437',
        fontFamily: '"Inter", sans-serif',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          width: '100%',
          minHeight: '78px !important',
          height: '78px',
          px: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'nowrap',
          boxSizing: 'border-box',
        }}
      >
        {/* ── Left: Logo & Title ── */}
        <Stack direction="row" spacing={{ xs: '8px', sm: '12px' }} useFlexGap sx={{ alignItems: 'center' }}>
          <Box
            component="img"
            src={logoImg}
            alt="Logo"
            sx={{
              height: { xs: '26px', sm: '38px' },
              width: 'auto',
              objectFit: 'contain',
            }}
          />
          <Stack>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: '0.875rem', sm: '1.15rem', md: '1.375rem' },
                fontWeight: 700,
                color: '#071437',
                letterSpacing: '-0.3px',
                m: 0,
                fontFamily: '"Inter", sans-serif',
                whiteSpace: 'nowrap',
                lineHeight: 1.2,
              }}
            >
              {displayTitle}
            </Typography>
            {displayBreadcrumb && (
              <Box
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.8125rem',
                  color: '#64748b',
                  mt: '2px',
                  lineHeight: 1.2,
                }}
              >
                {displayBreadcrumb}
              </Box>
            )}
          </Stack>
        </Stack>

        {/* ── Right: Language & User Profile ── */}
        <Stack direction="row" spacing={{ xs: '8px', sm: '16px', md: '24px' }} useFlexGap sx={{ alignItems: 'center' }}>
          {/* Language Selector Dropdown */}
          <Box>
            <ButtonBase
              onClick={(e) => setLangAnchorEl(langAnchorEl ? null : e.currentTarget)}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              sx={{
                border: '1px solid',
                borderColor: langOpen ? '#FFE0D4' : '#CBD2E0',
                borderRadius: '50px',
                padding: { xs: '4px 8px', sm: '8px 18px' },
                minWidth: { xs: 'auto', sm: '170px' },
                userSelect: 'none',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: langOpen ? '#fffdfcff' : 'transparent',
                color: langOpen ? colors.accent : '#64605f',
                '&:hover': {
                  borderColor: '#FFE0D4',
                  backgroundColor: '#fffdfcff',
                  color: colors.accent,
                  '& .lang-label, & .lang-chevron': {
                    color: `${colors.accent} !important`,
                  },
                },
                ...(langOpen && {
                  '& .lang-label, & .lang-chevron': {
                    color: `${colors.accent} !important`,
                  },
                }),
              }}
            >
              <Stack direction="row" spacing={{ xs: '4px', sm: '8px' }} useFlexGap sx={{ alignItems: 'center' }}>
                {selectedLanguage.FlagIcon ? (
                  <Box
                    component={selectedLanguage.FlagIcon}
                    className="flag-icon"
                    aria-hidden="true"
                    sx={{
                      width: { xs: '16px', sm: '22px' },
                      height: { xs: '12px', sm: '15px' },
                      borderRadius: '3px',
                      flexShrink: 0,
                      display: 'block',
                    }}
                  />
                ) : (
                  <Box
                    component="img"
                    src={selectedLanguage.flag}
                    alt={selectedLanguage.name}
                    sx={{
                      width: { xs: '16px', sm: '22px' },
                      height: { xs: '12px', sm: '15px' },
                      borderRadius: '3px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                )}
                <Typography
                  component="span"
                  className="lang-label"
                  sx={{
                    fontSize: { xs: '0.71875rem', sm: '0.875rem' },
                    fontWeight: 600,
                    color: langOpen ? colors.accent : '#64605f',
                    fontFamily: '"Inter", sans-serif',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {selectedLanguage.name}
                </Typography>
              </Stack>
              <Stack
                component="span"
                direction="row"
                className="lang-chevron"
                sx={{
                  alignItems: 'center',
                  ml: { xs: '4px', sm: '12px' },
                  color: langOpen ? colors.accent : '#64605f',
                  transition: 'color 0.2s ease',
                }}
              >
                <ChevronDownIcon width={12} height={12} style={{ flexShrink: 0, color: 'inherit' }} />
              </Stack>
            </ButtonBase>

            <Menu
              anchorEl={langAnchorEl}
              open={langOpen}
              onClose={() => setLangAnchorEl(null)}
              disableScrollLock
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              slotProps={{
                paper: {
                  sx: {
                    mt: '6px',
                    width: '180px',
                    minWidth: '170px',
                    p: '8px',
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.12)',
                  },
                },
                list: {
                  disablePadding: true,
                  sx: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  },
                },
              }}
            >
              {languageOptions.map((lang) => {
                const isActive = lang.name === selectedLanguage.name;
                return (
                  <MenuItem
                    key={lang.name}
                    selected={isActive}
                    onClick={() => {
                      selectLanguage(lang);
                      setLangAnchorEl(null);
                    }}
                    sx={{
                      width: '100%',
                      minHeight: '32px',
                      height: '32px',
                      px: '12px',
                      py: 0,
                      borderRadius: '8px',
                      fontSize: '0.84375rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#ffffff' : '#5a6a85',
                      backgroundColor: isActive ? `${colors.accent} !important` : 'transparent',
                      gap: '10px',
                      '&.Mui-selected': {
                        backgroundColor: `${colors.accent} !important`,
                        color: '#ffffff',
                        '&:hover': {
                          backgroundColor: `${colors.accent} !important`,
                          color: colors.white,
                        },
                      },
                      '&:hover': {
                        backgroundColor: isActive ? colors.accent : '#fff7f5',
                        color: isActive ? colors.white : colors.accent,
                      },
                    }}
                  >
                    {lang.FlagIcon ? (
                      <Box
                        component={lang.FlagIcon}
                        className="flag-icon"
                        aria-hidden="true"
                        sx={{
                          width: '20px',
                          height: '14px',
                          borderRadius: '2px',
                          flexShrink: 0,
                          display: 'block',
                          boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.2)' : 'none',
                        }}
                      />
                    ) : (
                      <Box
                        component="img"
                        src={lang.flag}
                        alt={lang.name}
                        sx={{
                          width: '20px',
                          height: '14px',
                          borderRadius: '2px',
                          objectFit: 'cover',
                          boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.2)' : 'none',
                        }}
                      />
                    )}
                    <ListItemText
                      disableTypography
                      primary={lang.name}
                      sx={{
                        fontSize: 'inherit',
                        fontWeight: 'inherit',
                        color: 'inherit',
                        fontFamily: '"Inter", sans-serif',
                      }}
                    />
                  </MenuItem>
                );
              })}
            </Menu>
          </Box>

          {/* User Profile Dropdown */}
          <Box>
            <ButtonBase
              onClick={(e) => setProfileAnchorEl(profileAnchorEl ? null : e.currentTarget)}
              aria-haspopup="menu"
              aria-expanded={profileOpen}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: '6px', sm: '12px' },
                userSelect: 'none',
                padding: '4px 8px',
                borderRadius: '12px',
                transition: 'background-color 0.2s ease, transform 0.15s ease',
                backgroundColor: profileOpen ? 'rgba(255, 255, 255, 0.6)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.6)',
                },
              }}
            >
              <Stack
                sx={{
                  textAlign: 'right',
                  display: { xs: 'none', sm: 'flex' },
                }}
              >
                <Typography
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#071437',
                    lineHeight: 1.2,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {user?.name || 'User'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 400,
                    color: '#64748b',
                    lineHeight: 1.2,
                    mt: '2px',
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {user?.role || ''}
                </Typography>
              </Stack>
              <Avatar
                src={user?.avatar}
                alt={user?.name || 'User'}
                variant="rounded"
                sx={{
                  width: { xs: '36px', sm: '42px' },
                  height: { xs: '36px', sm: '42px' },
                  borderRadius: '8px',
                }}
              />
            </ButtonBase>

            <Menu
              anchorEl={profileAnchorEl}
              open={profileOpen}
              onClose={() => setProfileAnchorEl(null)}
              disableScrollLock
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{
                paper: {
                  sx: {
                    mt: '8px',
                    minWidth: '210px',
                    p: '8px',
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12)',
                  },
                },
                list: {
                  disablePadding: true,
                },
              }}
            >
              <Stack sx={{ px: '12px', py: '10px' }}>
                <Typography
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#071437',
                    lineHeight: 1.3,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {user?.name || 'User'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.75rem',
                    color: '#64748b',
                    lineHeight: 1.3,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {user?.email || ''}
                </Typography>
              </Stack>
              <Divider sx={{ borderColor: '#f1f5f9', my: '6px', mt: 0 }} />
              <MenuItem
                component="a"
                href="#logout"
                onClick={handleLogout}
                sx={{
                  gap: '10px',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: colors.accent,
                  fontFamily: '"Inter", sans-serif',
                  '& svg path': { fill: 'currentColor' },
                  '&:hover': {
                    backgroundColor: '#fff1f0',
                    color: '#c82333',
                    '& svg path': { fill: '#c82333' },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 'auto !important', color: 'inherit' }}>
                  <LogoutIcon width={16} height={16} style={{ flexShrink: 0 }} />
                </ListItemIcon>
                <ListItemText
                  disableTypography
                  primary="Logout"
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'inherit',
                    fontFamily: '"Inter", sans-serif',
                  }}
                />
              </MenuItem>
            </Menu>
          </Box>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
