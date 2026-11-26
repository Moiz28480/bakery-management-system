import { createTheme, alpha } from '@mui/material/styles';

// ==========================================
// Design Tokens & Colors
// ==========================================
export const colors = {
  // Brand & Primary
  main: '#DB5942',
  primaryHover: '#c4432a',
  primaryLight: '#faece7',
  primarySoft: '#ffebe5',
  accent: '#e25e3e',
  priceOrange: '#db5942',

  // Status & Feedback
  error: '#DC3545',
  success: '#17C653',
  warning: '#F7AC16',
  info: '#0475FF',

  // Neutrals & Text Hierarchy
  dark: '#071437',
  grey: '#596279',
  lightGrey: '#94a3b8',
  placeholderGrey: '#8c9bb0',
  grey600: '#64748b',
  white: '#ffffff',
  whiteLight: '#f8f9fa',

  // Borders
  borderLight: '#e2e8f0',
  borderInput: '#cbd5e1',
  borderInputHover: '#FFE0D4',
  borderInputActive: '#FFE0D4',
  borderCard: '#CBD2E0',

  // Sidebar
  sidebarBg: '#dbe6e4',
  sidebarHover: '#cbdedb',
  sidebarText: '#214e4b',

  // Action Buttons
  btnDelete: '#d35137',
  btnDeleteHover: '#b8432b',
  btnCancelBg: '#eef2f6',

  // Badges & Status Chips
  badgeCompletedBg: '#E8F9EE',
  badgePendingBg: '#FEF7E8',
  badgeInProgressBg: '#EBF4FF',
  badgeDangerBg: '#FFE4E6',
  badgeDangerText: '#E11D48',
  badgeInStockBg: '#E8F8F0',
  badgeInStockText: '#10B981',
  badgeHomemadeBg: 'rgba(45, 65, 55, 0.52)',
  badgeBoughtBg: 'rgba(130, 85, 45, 0.6)',
};

// ==========================================
// Reusable Style Mixins & Factory Helpers
// ==========================================

// Base Card Shell
const baseCard = {
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  border: `1px solid ${colors.borderLight}`,
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
  boxSizing: 'border-box',
};

// Panel Title helper
const createPanelTitle = (marginBottom = '20px') => ({
  fontSize: '1.0625rem',
  fontWeight: 700,
  color: '#071437',
  marginBottom,
  lineHeight: 1.2,
});

// Customer & Order detail rows (shared between customerDetailCard and orderInfoCard)
const infoDetailRowStyles = {
  '& .info-detail-row': {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '20px',
    '&:last-child': {
      marginBottom: 0,
    },
  },
  '& .icon-circle-soft': {
    width: '38px',
    height: '38px',
    borderRadius: '12px',
    color: '#e0533c',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1rem',
    flexShrink: 0,
    background: 'linear-gradient(270deg, rgba(251, 119, 18, 0.1) 0%, rgba(129, 0, 84, 0.1) 100%)',
    '& img, & svg': {
      width: '20px !important',
      height: '20px !important',
      minWidth: '20px !important',
      minHeight: '20px !important',
      maxWidth: '20px !important',
      maxHeight: '20px !important',
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
    },
  },
  '& .info-text-group': {
    display: 'flex',
    flexDirection: 'column',
  },
  '& .info-label': {
    fontSize: '0.75rem',
    fontWeight: 400,
    color: '#8e9baf',
    lineHeight: 1.2,
  },
  '& .info-val': {
    fontSize: '0.84375rem',
    fontWeight: 500,
    color: '#071437',
    marginTop: '2px',
  },
};

// Pill Form Controls & Custom Selects
const customFormLabel = {
  fontSize: '0.84375rem',
  fontWeight: 600,
  color: '#071437 !important',
  marginBottom: '7px',
  display: 'block',
  lineHeight: 1.2,
};

const customSelectPill = {
  width: '100%',
  height: '44px',
  borderRadius: '50px !important',
  backgroundColor: '#ffffff',
  fontSize: '0.84375rem',
  fontWeight: 400,
  color: '#071437',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#cbd5e1',
    borderWidth: '1.2px',
    transition: 'border-color 0.2s ease, border-width 0.2s ease',
  },
  '&:hover': {
    backgroundColor: '#fffdfcff',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '&.Mui-focused': {
    boxShadow: 'none !important',
    backgroundColor: '#fffdfcff',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '& .MuiSelect-select': {
    padding: '0 40px 0 16px !important',
    height: '44px',
    minHeight: '44px !important',
    display: 'block',
    lineHeight: '44px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    color: '#071437',
  },
  '&:has(.MuiSelect-nativeInput[value=""]) .MuiSelect-select': {
    color: '#8D93A3',
  },
  '& .MuiSelect-icon': {
    right: '16px',
    top: 'calc(50% - 4px)',
  },
};

// Pill Input layout for OutlinedInput and TextField
const pillOutlinedInputStyles = {
  borderRadius: '9999px',
  height: '46px',
  paddingLeft: '18px',
  paddingRight: '18px',
  backgroundColor: '#ffffff',
  transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#cbd5e1',
    borderWidth: '1.2px',
    transition: 'border-color 0.2s ease, border-width 0.2s ease',
  },
  '&:hover': {
    backgroundColor: '#fffdfcff',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '&.Mui-focused': {
    backgroundColor: '#fffdfcff',
    boxShadow: 'none !important',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '&.Mui-error': {
    backgroundColor: '#ffffff',
    borderRadius: '9999px !important',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FA6F90 !important',
      borderWidth: '1.5px !important',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FA6F90 !important',
      borderWidth: '1.5px !important',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#FA6F90 !important',
      borderWidth: '1.5px !important',
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: '0',
    color: '#0b192c',
    '&::placeholder': {
      color: colors.placeholderGrey,
      opacity: 1,
    },
  },
  '& .MuiInputAdornment-root': {
    color: '#0b192c',
    marginRight: '12px',
  },
  '& .MuiInputAdornment-positionEnd': {
    marginRight: 0,
    marginLeft: '10px',
  },
};

// Delete Action Button Styles inside Order Items tables
const orderItemDeleteActionStyles = {
  '& .action-delete': {
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    transition: 'color 0.2s ease',
    background: 'transparent',
    border: 'none',
    padding: 0,
    '& path': {
      fill: '#596279 !important',
      stroke: 'none !important',
      transition: 'fill 0.2s ease',
    },
    '&:hover path': {
      fill: `${colors.badgeDangerText} !important`,
    },
  },
};

// Shared Table Card Controls, Actions & Pagination Parts (used in ordersMainCard & categoriesMainCard)
const createSharedTableCardParts = (
  theme,
  {
    searchWidth = '368px',
    searchFullBreakpoint = 'lg',
    actionsGap = '8px',
    actionIconExtra,
  } = {},
) => ({
  '& .search-pill-wrapper': {
    position: 'relative',
    width: searchWidth,
    maxWidth: '100%',

    [theme.breakpoints.down(searchFullBreakpoint)]: {
      width: '100%',
    },
    '& .MuiOutlinedInput-root': {
      width: '100%',
      height: '48px',
      borderRadius: '50px',
      backgroundColor: '#ffffff',
      fontSize: '0.875rem',
      color: '#071437',
      paddingLeft: '14px',
      paddingRight: '18px',
      transition: 'all 0.2s ease-in-out',
      '& fieldset': {
        borderColor: '#e2e8f0',
        borderWidth: '1.5px',
        transition: 'border-color 0.2s ease, border-width 0.2s ease',
      },
      '&:hover': {
        backgroundColor: '#fffdfcff',
        '& fieldset': {
          borderColor: '#FFE0D4 !important',
          borderWidth: '2px !important',
        },
      },
      '&.Mui-focused': {
        backgroundColor: '#fffdfcff',
        boxShadow: 'none',
        '& fieldset': {
          borderColor: '#FFE0D4 !important',
          borderWidth: '2px !important',
        },
      },
      '& input::placeholder, &::placeholder': {
        color: '#8e9baf',
        opacity: 1,
        fontSize: '0.875rem',
        fontWeight: 400,
      },
    },
  },
  '& .actions-group': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: actionsGap,
    height: '30px',
  },
  '& .action-icon': {
    width: '30px',
    height: '30px',
    minWidth: '30px',
    borderRadius: '8px',
    color: '#596279',
    backgroundColor: 'transparent',
    padding: 0,
    ...actionIconExtra,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.15s ease',
    '& .MuiTouchRipple-root': {
      display: 'none',
    },
    '& svg': {
      flexShrink: 0,
    },
    '& svg path, & path': {
      fill: '#596279',
      transition: 'fill 0.15s ease',
    },
    '&:hover': {
      color: '#DB5942',
      backgroundColor: 'transparent',
      '& svg path, & path': { fill: '#DB5942 !important' },
    },
    '&:active, &.active, &.Mui-focusVisible': {
      backgroundColor: '#DB5942 !important',
      color: '#ffffff !important',
      borderRadius: '8px !important',
      '& svg path, & path': { fill: '#ffffff !important' },
    },
    '&.action-delete:hover': {
      color: '#DB5942 !important',
      backgroundColor: 'transparent !important',
      '& svg path, & path': { fill: '#DB5942 !important' },
    },
    '&.action-delete:active, &.action-delete.active': {
      backgroundColor: '#DB5942 !important',
      color: '#ffffff !important',
      borderRadius: '8px !important',
      '& svg path, & path': { fill: '#ffffff !important' },
    },
  },
  '& .pagination-container': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '6px',
    marginTop: '16px',
    width: '100%',
    flexWrap: 'wrap',
    '& .btn-page-nav': {
      color: '#64748b',
      fontSize: '0.8125rem',
      fontWeight: 500,
      textTransform: 'none',
      padding: '6px 8px',
      minWidth: 'auto',
      backgroundColor: 'transparent',
      '&:hover': {
        color: '#e0533c',
        backgroundColor: 'transparent',
      },
      '&:disabled': { opacity: 0.5 },
    },
    '& .page-num': {
      width: '35px',
      height: '34px',
      minWidth: '35px',
      borderRadius: '50%',
      padding: 0,
      fontSize: '0.78125rem',
      fontWeight: 500,
      color: '#15181c',
      backgroundColor: 'transparent',
      border: 'none',
      '&:hover': {
        backgroundColor: '#f1f5f9',
        color: '#071437',
      },
      '&.active': {
        backgroundColor: '#e0533c !important',
        color: '#ffffff !important',
        fontWeight: 600,
        boxShadow: '0 3px 8px rgba(224, 83, 60, 0.3)',
      },
      '&:disabled, &.Mui-disabled': {
        opacity: '0.35 !important',
        color: '#8e9baf !important',
        cursor: 'not-allowed !important',
        pointerEvents: 'none !important',
      },
    },
    '& .page-dots': {
      color: '#8e9baf',
      fontSize: '0.75rem',
      padding: '0 2px',
      userSelect: 'none',
    },
  },
});

// Shared Pill & CTA Button Helpers
const pillActionButtonBase = {
  height: '40px',
  padding: '0 22px',
  borderRadius: '50px',
  fontSize: '0.84375rem',
  fontWeight: 500,
  textTransform: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  boxShadow: 'none',
  transition: 'all 0.2s ease',
};

const createCtaButtonVariant = (variantName, overrides = {}) => ({
  props: { variant: variantName },
  style: {
    height: '48px',
    minWidth: '190px',
    padding: '0 24px',
    borderRadius: '50px',
    fontSize: '14px',
    fontWeight: 500,
    backgroundColor: colors.main,
    color: '#ffffff',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 4px 12px rgba(224, 83, 60, 0.25)',
    textTransform: 'none',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      backgroundColor: colors.primaryHover,
      boxShadow: '0 6px 16px rgba(224, 83, 60, 0.35)',
      color: '#ffffff',
    },
    '&:focus, &:active': {
      backgroundColor: colors.primaryHover,
      boxShadow: '0 0 0 4px rgba(224, 83, 60, 0.25)',
      outline: 'none',
      color: '#ffffff',
    },
    ...overrides,
  },
});

// Base Dialog Paper Mixins
const dialogPaperBase = {
  border: 'none',
  backgroundColor: colors.white,
  outline: 'none',
  boxSizing: 'border-box',
  position: 'relative',
};

const createBaseDialogPaperStyles = (
  theme,
  width,
  borderRadius = '20px',
  {
    maxWidth = 'calc(100% - 24px)',
    headerPadding = '22px 60px 16px 28px',
    titleSize = '19px',
    titleColor = '#0b192c',
    closeTop = '23px',
    closeRight = '27px',
    closeSmTop = '17px',
    closeSmRight = '19px',
    closeExtra,
    bodyPadding = '20px 28px 18px 28px',
    bodySmPadding = '16px 20px',
    bodyExtra,
    actionsPadding = '0 28px 24px 28px',
    actionsGap = '12px',
  } = {},
) => ({
  ...dialogPaperBase,
  width,
  maxWidth,
  borderRadius,
  boxShadow: '0 20px 48px rgba(15, 23, 42, 0.08)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  maxHeight: 'calc(100vh - 3.5rem)',
  [theme.breakpoints.down('sm')]: {
    maxWidth: 'calc(100% - 24px)',
    margin: '12px auto',
  },
  '& > .MuiDialogTitle-root': {
    padding: headerPadding,
    borderBottom: '1px solid #eef2f6',
    fontSize: titleSize,
    fontWeight: 700,
    color: titleColor,
    letterSpacing: '-0.2px',
    lineHeight: 1.4,
    margin: 0,
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
      padding: '16px 52px 14px 20px',
    },
  },
  '& > .MuiDialogTitle-root + .MuiIconButton-root': {
    position: 'absolute',
    top: closeTop,
    right: closeRight,
    padding: '5px',
    ...closeExtra,
    [theme.breakpoints.down('sm')]: {
      top: closeSmTop,
      right: closeSmRight,
    },
  },
  '& > .MuiDialogContent-root, & > .MuiDialogTitle-root + .MuiDialogContent-root': {
    padding: bodyPadding,
    overflowY: 'auto',
    ...bodyExtra,
    [theme.breakpoints.down('sm')]: {
      padding: bodySmPadding,
    },
  },
  '& > .MuiDialogActions-root': {
    padding: actionsPadding,
    borderTop: 'none',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: actionsGap,
    backgroundColor: colors.white,
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
      padding: '12px 20px 16px 20px',
      borderTop: '1px solid #eef2f6',
    },
  },
});

const createCustomerDialogPaperStyles = (theme, width, bodyMaxHeight) =>
  createBaseDialogPaperStyles(theme, width, '20px', {
    maxWidth: 'calc(100% - 32px)',
    headerPadding: '20px 56px 16px 24px',
    titleSize: '1.1875rem',
    titleColor: '#071437',
    closeTop: '20px',
    closeRight: '22px',
    closeSmTop: '16px',
    closeSmRight: '18px',
    closeExtra: {
      color: '#94a3b8',
      '&:hover': {
        color: '#071437',
        backgroundColor: '#f8fafc',
        '& svg path': { stroke: '#071437' },
      },
    },
    bodyPadding: '20px 24px 16px 24px',
    bodySmPadding: '16px 20px',
    bodyExtra: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      boxSizing: 'border-box',
      ...(bodyMaxHeight ? { maxHeight: bodyMaxHeight } : {}),
    },
    actionsPadding: '12px 24px 24px 24px',
    actionsGap: '10px',
  });

// Chip / Badge factory functions
const createStatusChipVariant = (variantName, bg, text) => ({
  props: { variant: variantName },
  style: {
    backgroundColor: bg,
    color: text,
    height: '22px',
    minWidth: '80px',
    fontSize: '0.6875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.02em',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const createStockBadgeVariant = (variantName, bg, text) => ({
  props: { variant: variantName },
  style: {
    backgroundColor: bg,
    color: text,
    fontSize: '12.5px',
    padding: '4px 12px',
    height: 'auto',
    borderRadius: '100px',
  },
});

const createBlurTagVariant = (variantName, bg) => ({
  props: { variant: variantName },
  style: {
    backgroundColor: bg,
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    color: colors.white,
    fontSize: '11px',
    padding: '3px 10px',
    height: 'auto',
    borderRadius: '100px',
  },
});

// ==========================================
// MUI Theme Configuration
// ==========================================
const theme = createTheme({

  palette: {
    primary: {
      main: colors.main,
      light: colors.primaryLight,
      dark: colors.primaryHover,
      contrastText: colors.white,
    },
    secondary: {
      main: colors.grey,
      light: colors.grey600,
      dark: colors.dark,
      contrastText: colors.white,
    },
    error: {
      main: colors.error,
      contrastText: colors.white,
    },
    warning: {
      main: colors.warning,
      contrastText: colors.white,
    },
    info: {
      main: colors.info,
      contrastText: colors.white,
    },
    success: {
      main: colors.success,
      contrastText: colors.white,
    },

    // Extended text palette
    text: {
      primary: colors.dark,
      secondary: colors.grey,
      dark: colors.dark,
      white: colors.white,
      priceOrange: colors.priceOrange,
    },

    // Backgrounds
    background: {
      default: colors.whiteLight,
      paper: colors.white,
    },
  },

  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    allVariants: {
      color: colors.dark,
    },
    h1: {
      fontSize: '2.25rem',
      fontWeight: 700,
      lineHeight: 1.25,
    },
    h2: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.25,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.25,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    subtitle1: {
      fontSize: '0.875rem',
      fontWeight: 500,
    },
    subtitle2: {
      fontSize: '0.8125rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 500,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  components: {
    // ─── Dialog & Backdrop ──────────────────────────────────
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(0, 0, 0, 0.45)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          '&.MuiBackdrop-invisible': {
            backgroundColor: 'transparent !important',
            backdropFilter: 'none !important',
            WebkitBackdropFilter: 'none !important',
          },
        },
        invisible: {
          backgroundColor: 'transparent !important',
          backdropFilter: 'none !important',
          WebkitBackdropFilter: 'none !important',
        },
      },
    },
    MuiModal: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiDialog: {
      defaultProps: {
        disableScrollLock: true,
      },
      styleOverrides: {
        root: {
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(0, 0, 0, 0.45) !important',
            backdropFilter: 'blur(4px) !important',
            WebkitBackdropFilter: 'blur(4px) !important',
            overflow: 'hidden',
            overscrollBehavior: 'contain',
          },
        },
        container: {
          overscrollBehavior: 'contain',
        },
        paper: ({ theme }) => ({
          margin: '16px',
          maxWidth: 'calc(100% - 32px)',
          maxHeight: 'calc(100% - 32px)',
          overscrollBehavior: 'contain',
          [theme.breakpoints.down('sm')]: {
            margin: '12px',
            maxWidth: 'calc(100% - 24px)',
            maxHeight: 'calc(100% - 24px)',
          },
        }),
      },
    },
    MuiDialogActions: {
      defaultProps: {
        disableSpacing: true,
      },
    },

    // ─── Buttons ─────────────────────────────────────────────
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          boxShadow: 'none',
          borderRadius: '100px',
          fontWeight: 500,
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: 'none',
          },
          '&:active': {
            boxShadow: 'none',
          },
        },
        containedPrimary: ({ theme }) => ({
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.text.white,
          boxShadow: '0 4px 12px rgba(217, 83, 56, 0.25)',
          '&:hover': {
            backgroundColor: theme.palette.primary.dark,
            boxShadow: '0 6px 16px rgba(217, 83, 56, 0.35)',
          },
          '&:active': {
            backgroundColor: theme.palette.primary.dark,
          },
          '&:disabled': {
            backgroundColor: alpha(theme.palette.primary.main, 0.6),
            color: theme.palette.text.white,
          },
        }),
        sizeLarge: {
          height: '42px',
          fontSize: '15px',
        },
        sizeMedium: {
          height: '38px',
          fontSize: '14px',
        },
        sizeSmall: {
          height: '32px',
          fontSize: '13px',
        },
      },
      variants: [
        {
          props: { variant: 'submit' },
          style: ({ theme }) => ({
            backgroundColor: colors.main,
            color: theme.palette.text.white,
            borderRadius: '9999px',
            fontSize: '14.5px',
            fontWeight: 500,
            padding: '9px 24px',
            lineHeight: 1.4,
            border: 'none',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: colors.primaryHover,
              boxShadow: 'none',
            },
          }),
        },
        {
          props: { variant: 'delete' },
          style: ({ theme }) => ({
            backgroundColor: colors.btnDelete,
            color: theme.palette.text.white,
            borderRadius: '100px',
            fontSize: '0.9375rem',
            fontWeight: 600,
            border: 'none',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#be422a',
              boxShadow: 'none',
            },
          }),
        },
        {
          props: { variant: 'cancel' },
          style: {
            backgroundColor: colors.btnCancelBg,
            color: '#0b192c',
            border: 'none',
            borderRadius: '9999px',
            fontSize: '14.5px',
            fontWeight: 500,
            padding: '9px 24px',
            lineHeight: 1.4,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#e2e8f0',
              color: '#0b192c',
              boxShadow: 'none',
            },
          },
        },
        createCtaButtonVariant('createOrder', {
          height: '42px',
          minWidth: '199px',
          padding: '0 22px',
          color: '#f8f7f7',
        }),
        createCtaButtonVariant('addCategory'),
        createCtaButtonVariant('addCustomer'),
        {
          props: { variant: 'solidPillPrimary' },
          style: {
            ...pillActionButtonBase,
            backgroundColor: colors.main,
            color: `${colors.white} !important`,
            border: 'none',
            '&:hover': {
              backgroundColor: colors.primaryHover,
              boxShadow: 'none',
            },
          },
        },
        {
          props: { variant: 'softPillPrimary' },
          style: {
            ...pillActionButtonBase,
            backgroundColor: '#fff5f2',
            color: colors.main,
            '&:hover': {
              backgroundColor: '#feeae3',
              borderColor: '#fca99b',
              boxShadow: 'none',
            },
          },
        },
        {
          props: { variant: 'softPillSuccess' },
          style: {
            ...pillActionButtonBase,
            backgroundColor: colors.badgeCompletedBg,
            color: colors.success,
            border: '1px solid rgba(23, 198, 83, 0.3)',
            '&:hover': {
              backgroundColor: '#d7f4e2',
              borderColor: 'rgba(23, 198, 83, 0.5)',
              boxShadow: 'none',
            },
          },
        },
      ],
    },

    // ─── Icon Buttons ────────────────────────────────────────
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          transition: 'all 0.15s ease',
        },
      },
      variants: [
        {
          props: { color: 'eye' },
          style: {
            width: '30px',
            height: '30px',
            minWidth: '30px',
            borderRadius: '8px',
            backgroundColor: 'transparent',
            color: '#596279',
            padding: 0,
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
              fill: '#596279',
              transition: 'fill 0.15s ease',
            },
            '&:hover': {
              backgroundColor: 'transparent',
              color: '#DB5942',
              '& svg path, & path': { fill: '#DB5942 !important' },
            },
            '&:active, &.active, &.Mui-focusVisible': {
              backgroundColor: '#DB5942 !important',
              color: '#ffffff !important',
              borderRadius: '8px !important',
              '& svg path, & path': { fill: '#ffffff !important' },
            },
          },
        },
        {
          props: { color: 'moreDots' },
          style: {
            color: '#071437',
            width: '28px !important',
            height: '28px !important',
            borderRadius: '8px !important',
            backgroundColor: '#edf0f7 !important',
            padding: 0,
            flexShrink: 0,
            transition: 'all 0.15s ease',
            '& .MuiTouchRipple-root': {
              display: 'none',
            },
            '& svg path, & path': {
              fill: 'currentColor',
              transition: 'fill 0.15s ease',
            },
            '&:hover': {
              backgroundColor: '#ffe0d4 !important',
              color: '#DB5942 !important',
              '& svg path, & path': {
                fill: '#DB5942 !important',
              },
            },
            '&:active, &.active, &[aria-expanded="true"]': {
              backgroundColor: '#DB5942 !important',
              color: '#ffffff !important',
              borderRadius: '8px !important',
              '& svg path, & path': {
                fill: '#ffffff !important',
              },
            },
          },
        },
        {
          props: { color: 'modalClose' },
          style: {
            background: 'transparent',
            border: 'none',
            padding: '4px',
            margin: 0,
            borderRadius: '6px',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: 'transparent',
              '& svg path': { stroke: '#0f172a' },
            },
          },
        },
      ],
    },

    // ─── Outlined Inputs ─────────────────────────────────────
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.text.white,
          borderRadius: '10px',
          transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: colors.borderInput,
            borderWidth: '1.2px',
            transition: 'border-color 0.2s ease, border-width 0.2s ease',
          },
          '&:hover': {
            backgroundColor: '#fffdfcff',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FFE0D4 !important',
              borderWidth: '2px !important',
            },
          },
          '&.Mui-focused': {
            backgroundColor: '#fffdfcff',
            boxShadow: 'none',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FFE0D4 !important',
              borderWidth: '2px !important',
            },
          },
          '&.Mui-error': {
            backgroundColor: '#ffffff',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FA6F90 !important',
              borderWidth: '1.5px !important',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FA6F90 !important',
              borderWidth: '1.5px !important',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#FA6F90 !important',
              borderWidth: '1.5px !important',
            },
          },
        }),
        input: {
          fontSize: '14px',
          color: '#0b192c',
          padding: '10px 14px',
          '&::placeholder': {
            color: colors.placeholderGrey,
            opacity: 1,
            fontSize: '14px',
          },
        },
      },
      variants: [
        {
          props: { size: 'pill' },
          style: () => pillOutlinedInputStyles,
        },
      ],
    },

    // ─── TextFields ──────────────────────────────────────────
    MuiTextField: {
      variants: [
        {
          props: { size: 'pill' },
          style: () => ({
            '& .MuiOutlinedInput-root': pillOutlinedInputStyles,
          }),
        },
      ],
    },

    // ─── Input Labels ────────────────────────────────────────
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#0b192c',
          marginBottom: '7px',
          fontSize: '14px',
          fontWeight: 400,
          lineHeight: 1.3,
          display: 'block',
          textAlign: 'left',
        },
      },
    },

    // ─── Links ───────────────────────────────────────────────
    MuiLink: {
      styleOverrides: {
        root: {
          textDecoration: 'none',
        },
      },
      variants: [
        {
          props: { variant: 'forgotPassword' },
          style: {
            color: '#F8285A',
            fontSize: '13.5px',
            fontWeight: 400,
            textDecoration: 'none',
            transition: 'color 0.2s ease',
            '&:hover': {
              color: '#e03535',
              textDecoration: 'underline',
            },
          },
        },
      ],
    },

    // ─── Paper / Cards ───────────────────────────────────────
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
      variants: [
        {
          props: { variant: 'loginCard' },
          style: ({ theme }) => ({
            backgroundColor: theme.palette.text.white,
            borderRadius: '20px',
            border: `4px solid ${colors.white}`,
            boxShadow: '0 16px 48px rgba(15, 23, 42, 0.09)',
            width: '560px',
            maxWidth: '100%',
            height: '690px',
            padding: '40px 60px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            boxSizing: 'border-box',
            justifyContent: 'center',
            [theme.breakpoints.down('lg')]: {
              width: '100%',
              height: 'auto',
              minHeight: 'auto',
              padding: '1.75rem 1.25rem',
              gap: '28px',
            },
          }),
        },
        {
          props: { variant: 'dashboardCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '24px',
            [theme.breakpoints.down('sm')]: {
              padding: '16px',
            },
          }),
        },
        {
          props: { variant: 'statCardCompact' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '24px 22px',
            height: '100%',
            minHeight: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            [theme.breakpoints.down('sm')]: {
              padding: '16px',
            },
          }),
        },
        {
          props: { variant: 'ordersMainCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '22px 26px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%',
            [theme.breakpoints.down('lg')]: {
              padding: '16px 14px 10px 10px',
            },
            [theme.breakpoints.down('sm')]: {
              padding: '14px 12px',
              borderRadius: '16px',
            },
            '& .orders-control-bar': {
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
              [theme.breakpoints.down('lg')]: {
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: '12px',
              },
            },
            '& .custom-filter-input-wrapper': {
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              minWidth: '195px',
              [theme.breakpoints.down('lg')]: {
                width: '100%',
              },
              '& .MuiOutlinedInput-root': {
                width: '100%',
                height: '42px',
                borderRadius: '50px',
                backgroundColor: '#ffffff',
                fontSize: '0.84375rem',
                color: '#071437',
                paddingLeft: '14px',
                paddingRight: '12px',
                transition: 'all 0.2s ease-in-out',
                '& fieldset': {
                  borderColor: '#e2e8f0',
                  borderWidth: '1.5px',
                  transition: 'border-color 0.2s ease, border-width 0.2s ease',
                },
                '&:hover': {
                  backgroundColor: '#fffdfcff',
                  '& fieldset': {
                    borderColor: '#FFE0D4 !important',
                    borderWidth: '2px !important',
                  },
                },
                '&.Mui-focused': {
                  backgroundColor: '#fffdfcff',
                  boxShadow: 'none',
                  '& fieldset': {
                    borderColor: '#FFE0D4 !important',
                    borderWidth: '2px !important',
                  },
                },
                '& input::placeholder, &::placeholder': {
                  color: '#8e9baf',
                  opacity: 1,
                  fontSize: '0.84375rem',
                  fontWeight: 400,
                },
              },
              '& .filter-clear-btn': {
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '12px',
                color: '#071437',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                transition: 'color 0.15s ease',
                '&:hover': {
                  color: colors.main,
                },
              },
            },
            '& .orders-table-container': {
              width: '100%',
              maxHeight: 'calc(100vh - 250px)',
              overflowY: 'auto',
              overflowX: 'auto',
              paddingRight: '4px',
              scrollbarWidth: 'thin',
              scrollbarColor: '#cbd5e1 transparent',
              '&::-webkit-scrollbar': {
                width: '6px',
                height: '6px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(0, 0, 0, 0.15)',
                borderRadius: '4px',
              },
            },
            '& .orders-table': {
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: 0,
              minWidth: '1180px',
              tableLayout: 'fixed',
              '& thead th, & .MuiTableCell-head': {
                position: 'sticky',
                top: 0,
                zIndex: 2,
                backgroundColor: '#ffffff',
                color: '#596279',
                fontSize: '0.75rem',
                fontWeight: 500,
                padding: '10px 12px',
                borderBottom: '1.6px dashed #B2B6C1 !important',
                whiteSpace: 'nowrap',
              },
              '& tbody tr, & .MuiTableRow-root': {
                height: '47px',
                transition: 'background-color 0.15s ease',
                '&:hover': {
                  backgroundColor: '#f8fafc',
                },
                '&:last-child td, &:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              },
              '& tbody td, & .MuiTableCell-body': {
                height: '47px',
                padding: '0 12px',
                borderBottom: '1px solid #dadbdd',
                fontSize: '1rem',
                fontWeight: 400,
                color: '#071437',
                verticalAlign: 'middle',
                whiteSpace: 'nowrap',
              },
            },
            '& .order-id-text': {
              color: '#071437',
            },
            '& .total-price-bold': {
              fontWeight: '500 !important',
              color: '#071437',
            },
            '& .status-cell': {
              width: '125px',
              minWidth: '125px',
              textAlign: 'center',
            },
            '& .actions-cell': {
              width: '120px',
              minWidth: '120px',
              textAlign: 'right',
              paddingRight: '12px !important',
              color: '#596279',
            },
            ...createSharedTableCardParts(theme),
          }),
        },
        {
          props: { variant: 'categoriesMainCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: '100%',
            height: 'calc(100vh - 122px)',
            minHeight: 'calc(100vh - 122px)',
            boxSizing: 'border-box',
            [theme.breakpoints.down('lg')]: {
              padding: '16px 14px',
              height: 'calc(100vh - 114px)',
              minHeight: 'calc(100vh - 114px)',
            },
            [theme.breakpoints.down('sm')]: {
              padding: '14px 12px',
              borderRadius: '16px',
              height: 'auto',
              minHeight: 'calc(100vh - 106px)',
            },
            ...createSharedTableCardParts(theme, {
              searchWidth: '320px',
              searchFullBreakpoint: 'sm',
              actionsGap: '10px',
              actionIconExtra: { marginRight: '8px' },
            }),
          }),
        },
        {
          props: { variant: 'customerInfoCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '24px 20px',
            width: '409px',
            minWidth: '409px',
            flexShrink: 0,
            [theme.breakpoints.down('xl')]: {
              width: '100%',
              minWidth: 0,
            },
            '& .panel-title': createPanelTitle('20px'),
            '& .form-label-custom': customFormLabel,
            '& .custom-select-pill': customSelectPill,
          }),
        },
        {
          props: { variant: 'orderItemsCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '24px 20px',
            flex: 1,
            minWidth: 0,
            maxWidth: '100%',
            minHeight: '547px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            [theme.breakpoints.down('xl')]: {
              width: '100%',
              maxWidth: '100%',
              marginRight: 0,
              minHeight: 'auto',
            },
            '& .panel-title': createPanelTitle('20px'),
            '& .form-label-custom': customFormLabel,
            '& .custom-select-pill': customSelectPill,
            ...orderItemDeleteActionStyles,
          }),
        },
        {
          props: { variant: 'customerDetailCard' },
          style: {
            ...baseCard,
            padding: '24px 20px',
            width: '100%',
            '& .panel-title': createPanelTitle('24px'),
            ...infoDetailRowStyles,
          },
        },
        {
          props: { variant: 'orderInfoCard' },
          style: {
            ...baseCard,
            padding: '24px 20px',
            width: '100%',
            minHeight: '335px',
            '& .panel-title': createPanelTitle('0'),
            ...infoDetailRowStyles,
          },
        },
        {
          props: { variant: 'orderItemsDetailCard' },
          style: ({ theme }) => ({
            ...baseCard,
            padding: '28px 24px',
            flex: 1,
            minWidth: 0,
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            [theme.breakpoints.down('xl')]: {
              width: '100%',
            },
            '& .panel-title': createPanelTitle('24px'),
            ...orderItemDeleteActionStyles,
          }),
        },
        {
          props: { variant: 'invoiceDetailOuterCard' },
          style: ({ theme }) => ({
            ...baseCard,
            border: '1px solid rgba(35, 92, 93, 0.15)',
            borderRadius: '20px',
            padding: '20px',
            width: '100%',
            maxWidth: '100%',
            minWidth: 0,
            overflow: 'hidden',
            minHeight: '747px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'stretch',
            gap: '40px',
            [theme.breakpoints.down('xl')]: {
              gap: '24px',
            },
            [theme.breakpoints.down('lg')]: {
              flexDirection: 'column',
              minHeight: 'auto',
              gap: '24px',
            },
            [theme.breakpoints.down('sm')]: {
              padding: '16px',
              gap: '20px',
            },
          }),
        },
        {
          props: { variant: 'invoiceDetailSummaryCard' },
          style: ({ theme }) => ({
            backgroundColor: colors.white,
            borderRadius: '15px',
            border: '1px solid rgba(35, 92, 93, 0.15)',
            boxShadow: 'none',
            boxSizing: 'border-box',
            width: '408px',
            flexShrink: 0,
            padding: '15px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px',
            [theme.breakpoints.down('xl')]: {
              width: '350px',
            },
            [theme.breakpoints.down('lg')]: {
              width: '100%',
            },
          }),
        },
        {
          props: { variant: 'itemCard' },
          style: ({ theme }) => ({
            backgroundColor: theme.palette.text.white,
            border: `1px solid ${colors.borderCard}`,
            borderRadius: '15px !important',
            overflow: 'hidden',
            padding: '6px !important',
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box',
            transition: 'all 0.25s ease-in-out',
            '&:hover': {
              borderColor: '#f3d5d5',
              backgroundColor: '#fff8f4',
            },
          }),
        },
        {
          props: { variant: 'itemFormDialog' },
          style: ({ theme }) => ({
            ...createBaseDialogPaperStyles(theme, '460px', '20px'),
            '& .form-fields': {
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              marginBottom: '8px',
            },
          }),
        },
        {
          props: { variant: 'categoryDialog' },
          style: ({ theme }) => ({
            ...createBaseDialogPaperStyles(theme, '440px', '20px'),
            '& .form-fields': {
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              margin: '12px 0 20px 0',
            },
          }),
        },
        {
          props: { variant: 'updateStockDialog' },
          style: ({ theme }) =>
            createBaseDialogPaperStyles(theme, '580px', '24px', {
              headerPadding: '24px 60px 18px 28px',
              titleSize: '20px',
              closeTop: '26px',
              closeRight: '27px',
              closeSmTop: '17px',
              closeSmRight: '19px',
              bodyPadding: '26px 28px 22px 28px',
              bodySmPadding: '16px 20px 14px 20px',
              actionsPadding: '0 28px 26px 28px',
            }),
        },
        {
          props: { variant: 'addressDialog' },
          style: ({ theme }) => createCustomerDialogPaperStyles(theme, '480px'),
        },
        {
          props: { variant: 'customerFormDialog' },
          style: ({ theme }) =>
            createCustomerDialogPaperStyles(theme, '652px', 'calc(90vh - 120px)'),
        },
        {
          props: { variant: 'viewItemDialog' },
          style: ({ theme }) => ({
            ...dialogPaperBase,
            width: '470px',
            maxWidth: 'calc(100% - 24px)',
            borderRadius: '24px',
            boxShadow: '0 20px 50px rgba(7, 20, 55, 0.12)',
            padding: '24px 30px 32px 30px',
            [theme.breakpoints.down('sm')]: {
              padding: '20px 16px 24px 16px',
            },
            '& > .MuiDialogTitle-root': {
              padding: 0,
              margin: '14px 0 24px 0',
              fontSize: '19px',
              fontWeight: 700,
              color: '#071437',
              textAlign: 'center',
              lineHeight: 1.35,
              letterSpacing: '-0.2px',
            },
            '& > .MuiDialogContent-root, & > .MuiDialogTitle-root + .MuiDialogContent-root': {
              padding: 0,
              overflowY: 'visible',
            },
          }),
        },
        {
          props: { variant: 'deleteItemDialog' },
          style: ({ theme }) => ({
            ...dialogPaperBase,
            width: '459px',
            maxWidth: 'calc(100% - 24px)',
            minHeight: '405px',
            borderRadius: '20px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
            padding: '25px',
            textAlign: 'center',
            [theme.breakpoints.down('sm')]: {
              padding: '24px 16px 20px 16px',
              minHeight: 'auto',
            },
            '& > .MuiDialogTitle-root': {
              padding: 0,
              margin: '0 auto 15px auto',
              width: '409px',
              maxWidth: '100%',
              minHeight: '28px',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#071437',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1.25,
              letterSpacing: '-0.2px',
            },
            '& > .MuiDialogContent-root, & > .MuiDialogTitle-root + .MuiDialogContent-root': {
              padding: 0,
              margin: '0 auto 15px auto',
              width: '409px',
              maxWidth: '100%',
              overflow: 'visible',
              flex: '0 0 auto',
            },
            '& .MuiDialogContentText-root': {
              margin: 0,
              minHeight: '57px',
              fontSize: '0.875rem',
              fontWeight: 400,
              color: '#596780',
              lineHeight: 1.36,
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            },
            '& > .MuiDialogActions-root': {
              padding: 0,
              margin: '0 auto',
              width: '100%',
              maxWidth: '409px',
              minHeight: '52px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '15px',
              [theme.breakpoints.down('sm')]: {
                gap: '10px',
              },
            },
          }),
        },
      ],
    },

    // ─── Select Menus ────────────────────────────────────────
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
          '& fieldset': {
            borderColor: colors.borderInput,
            borderWidth: '1.2px',
            transition: 'border-color 0.2s ease, border-width 0.2s ease',
          },
          '&:hover': {
            backgroundColor: '#fffdfcff',
            '& fieldset': {
              borderColor: '#FFE0D4 !important',
              borderWidth: '2px !important',
            },
          },
          '&.Mui-focused': {
            backgroundColor: '#fffdfcff',
            boxShadow: 'none',
            '& fieldset': {
              borderColor: '#FFE0D4 !important',
              borderWidth: '2px !important',
            },
          },
        },
        select: ({ theme }) => ({
          fontSize: '0.875rem',
          color: theme.palette.text.dark,
        }),
      },
      variants: [
        {
          props: { size: 'pill' },
          style: ({ theme }) => ({
            borderRadius: '9999px',
            height: '46px',
            backgroundColor: theme.palette.text.white,
            transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
            '& .MuiSelect-select': {
              padding: '10px 38px 10px 20px',
              fontSize: '14px',
              color: '#0b192c',
            },
            '& fieldset': {
              border: `1.2px solid ${colors.borderInput}`,
              transition: 'border-color 0.2s ease, border-width 0.2s ease',
            },
            '&:hover': {
              backgroundColor: '#fffdfcff',
              '& fieldset': {
                borderColor: '#FFE0D4 !important',
                borderWidth: '2px !important',
              },
            },
            '&.Mui-focused': {
              backgroundColor: '#fffdfcff',
              '& fieldset': {
                borderColor: '#FFE0D4 !important',
                borderWidth: '2px !important',
                boxShadow: 'none',
              },
            },
          }),
        },
      ],
    },

    // ─── Menus & Menu Items ──────────────────────────────────
    MuiMenu: {
      defaultProps: {
        disableScrollLock: true,
      },
      styleOverrides: {
        root: {
          '& .MuiBackdrop-root': {
            backgroundColor: 'transparent !important',
            backdropFilter: 'none !important',
            WebkitBackdropFilter: 'none !important',
          },
        },
        paper: {
          borderRadius: '14px',
          border: `1px solid ${colors.borderLight}`,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
          padding: '6px',
        },
      },
    },
    MuiPopover: {
      defaultProps: {
        disableScrollLock: true,
      },
      styleOverrides: {
        root: {
          '& .MuiBackdrop-root.MuiBackdrop-invisible': {
            backgroundColor: 'transparent !important',
            backdropFilter: 'none !important',
            WebkitBackdropFilter: 'none !important',
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          padding: '7px 12px',
          borderRadius: '8px',
          color: '#596279',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.15s ease',
          '&:hover': {
            backgroundColor: '#fbeeec',
            color: '#DB5942',
            '& svg:not(.flag-icon):not([data-preserve-colors="true"]) path': {
              fill: '#DB5942',
            },
          },
          '&:active, &.active, &.Mui-selected': {
            backgroundColor: '#DB5942 !important',
            color: '#ffffff !important',
            borderRadius: '8px !important',
            '& svg:not(.flag-icon):not([data-preserve-colors="true"]) path': {
              fill: '#ffffff !important',
            },
          },
        },
      },
    },

    // ─── Chips & Status Badges ───────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: '50px',
        },
      },
      variants: [
        createStatusChipVariant('statusPending', colors.badgePendingBg, colors.warning),
        createStatusChipVariant('statusCompleted', colors.badgeCompletedBg, colors.success),
        createStatusChipVariant('statusInProgress', colors.badgeInProgressBg, colors.info),
        createStatusChipVariant('statusDanger', colors.badgeDangerBg, colors.badgeDangerText),
        createStockBadgeVariant('inStock', colors.badgeInStockBg, colors.badgeInStockText),
        createBlurTagVariant('homeMade', colors.badgeHomemadeBg),
        createBlurTagVariant('bought', colors.badgeBoughtBg),
      ],
    },

    // ─── Progress Bar ────────────────────────────────────────
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: '8px',
          borderRadius: '12px',
          backgroundColor: '#B7EDCA',
        },
        bar: {
          borderRadius: '12px',
          backgroundColor: colors.success,
        },
      },
    },

    // ─── Table Cells ─────────────────────────────────────────
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #f1f5f9',
          padding: '16px 8px',
          fontSize: '0.8125rem',
          color: colors.grey,
          whiteSpace: 'nowrap',
          verticalAlign: 'middle',
        },
        head: {
          color: colors.lightGrey,
          fontSize: '0.75rem',
          fontWeight: 600,
          borderBottom: `1px dashed ${colors.borderLight}`,
          padding: '8px 8px 12px 8px',
          whiteSpace: 'nowrap',
          backgroundColor: 'transparent',
          lineHeight: 1.2,
        },
        body: {
          color: colors.grey,
        },
      },
    },
  },
});

export default theme;
