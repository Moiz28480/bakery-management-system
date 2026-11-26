/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo } from 'react';
import flagUsa from '../assets/image/dashboard/flag-usa.png';
import FlagNetherlandsIcon from '../assets/image/svgs/flag-netherlands.svg?react';
import FlagFranceIcon from '../assets/image/svgs/flag-france.svg?react';
import userAvatar from '../assets/image/dashboard/user-avatar.png';
import { useDashboardSummary } from '../services/dashboard/useDashboardQueries';
import { useProfile } from '../services/auth/useAuthQueries';
import { getUser } from '../services/client/sessionManager';
import { getAssetUrl } from '../services/client/createApiClient';

const DashboardContext = createContext(null);

export const languageOptions = [
  { name: 'English', flag: flagUsa },
  { name: 'Dutch', FlagIcon: FlagNetherlandsIcon },
  { name: 'French', FlagIcon: FlagFranceIcon },
];

// Initial clean fallbacks while API data is loading
export const initialOrders = [];
export const initialStockAlerts = [];

const DEFAULT_STATS = {
  ordersThisMonth: '0',
  ordersChange: '0%',
  goalText: '0 to Goal',
  goalPercentage: 0,
  newCustomers: '0',
  heroes: [],
  heroesExtra: '',
};

export function DashboardProvider({ children }) {
  const [selectedLanguage, setSelectedLanguage] = useState(languageOptions[0]);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [pageTitle, setPageTitle] = useState('');
  const [pageBreadcrumb, setPageBreadcrumb] = useState(null);

  // Fetch live current user profile from API (with session storage fallback)
  const sessionUser = getUser();
  const { data: profileData } = useProfile();

  // Fetch live dashboard aggregated summary from API
  const {
    data: dashboardData,
    isLoading: isDashboardLoading,
    isError: isDashboardError,
    error: dashboardError,
    refetch: refetchDashboard,
  } = useDashboardSummary();

  // Compute active user profile details
  const activeUser = useMemo(() => {
    const name = profileData?.fullName || sessionUser?.fullName || 'Darrell Steward';
    const role = profileData?.role || sessionUser?.role || 'UI/UX Designer';
    const email = profileData?.email || sessionUser?.email || 'darrell.steward@example.com';
    const avatarUrl = profileData?.profileImageUrl || sessionUser?.profileImageUrl;
    const avatar = avatarUrl ? getAssetUrl(avatarUrl) : userAvatar;

    return {
      name,
      role,
      email,
      avatar,
    };
  }, [profileData, sessionUser]);

  // Compute live KPI stats from live API summary
  const stats = useMemo(() => {
    if (!dashboardData) {
      return DEFAULT_STATS;
    }

    const rawOrders = dashboardData.ordersThisMonth;
    const ordersCount = rawOrders !== undefined && rawOrders !== null ? Number(rawOrders) : null;
    const ordersChangeVal = dashboardData.ordersChangePercent;
    const goalCurrent = dashboardData.ordersGoalCurrent;
    const goalPercent = dashboardData.ordersGoalPercent;
    const newCust = dashboardData.newCustomersThisMonth;

    // Convert hero avatars safely to an array of uppercase initials
    const sanitizedHeroes = Array.isArray(dashboardData.todaysHeroes)
      ? dashboardData.todaysHeroes
          .map((hero) => {
            if (typeof hero === 'string') return hero;
            if (hero && typeof hero === 'object') {
              return hero.initialLetter || hero.letter || hero.name || '';
            }
            return String(hero ?? '');
          })
          .filter(Boolean)
      : [];

    return {
      ordersThisMonth:
        ordersCount !== null ? ordersCount.toLocaleString() : '0',
      ordersChange:
        ordersChangeVal !== undefined && ordersChangeVal !== null
          ? `${ordersChangeVal}%`
          : '0%',
      goalText:
        goalCurrent !== undefined && goalCurrent !== null
          ? `${Number(goalCurrent).toLocaleString()} to Goal`
          : '0 to Goal',
      goalPercentage:
        goalPercent !== undefined && goalPercent !== null && !isNaN(Number(goalPercent))
          ? Math.min(100, Math.max(0, Number(goalPercent)))
          : 0,
      newCustomers:
        newCust !== undefined && newCust !== null
          ? Number(newCust) >= 1000
            ? `${(Number(newCust) / 1000).toFixed(1)}k`
            : Number(newCust).toLocaleString()
          : '0',
      heroes: sanitizedHeroes,
      heroesExtra:
        dashboardData.extraHeroesCount && Number(dashboardData.extraHeroesCount) > 0
          ? `+${dashboardData.extraHeroesCount}`
          : '',
    };
  }, [dashboardData]);

  // Compute live sales chart series & categories from database
  const salesLabels = useMemo(() => {
    if (Array.isArray(dashboardData?.salesLabels) && dashboardData.salesLabels.length > 0) {
      return dashboardData.salesLabels;
    }
    return [];
  }, [dashboardData]);

  const salesData = useMemo(() => {
    if (Array.isArray(dashboardData?.salesData) && dashboardData.salesData.length > 0) {
      return dashboardData.salesData;
    }
    return [];
  }, [dashboardData]);

  // Compute live recent orders list from database
  const recentOrders = useMemo(() => {
    if (Array.isArray(dashboardData?.recentOrders)) {
      return dashboardData.recentOrders.map((order) => ({
        id: String(order.orderId || order.id || ''),
        date: typeof order.date === 'string' ? order.date : String(order.date || ''),
        customer:
          typeof order.customer === 'string'
            ? order.customer
            : order.customer?.name || order.customer?.fullName || String(order.customer || 'Unknown Customer'),
        items:
          typeof order.items === 'string'
            ? order.items
            : Array.isArray(order.items)
            ? order.items.map((i) => i.name || i.itemName || String(i)).join(', ')
            : String(order.items || '—'),
        deadline: typeof order.deadline === 'string' ? order.deadline : String(order.deadline || '—'),
        status: typeof order.status === 'string' ? order.status : String(order.status || 'Pending'),
      }));
    }
    return [];
  }, [dashboardData]);

  // Compute live stock alerts list from database
  const stockAlerts = useMemo(() => {
    if (Array.isArray(dashboardData?.stockAlerts)) {
      return dashboardData.stockAlerts.map((item) => ({
        name:
          typeof (item.itemName || item.name) === 'string'
            ? item.itemName || item.name
            : String(item.itemName || item.name || '—'),
        type: typeof item.type === 'string' ? item.type : String(item.type || '—'),
        inStock:
          item.inStock !== undefined && item.inStock !== null ? `${item.inStock} kg` : '0 kg',
        required:
          item.required !== undefined && item.required !== null ? `${item.required} kg` : '0 kg',
      }));
    }
    return [];
  }, [dashboardData]);

  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
  };

  const value = useMemo(
    () => ({
      selectedLanguage,
      selectLanguage,
      languageOptions,
      user: activeUser,
      activeNav,
      setActiveNav,
      pageTitle,
      setPageTitle,
      pageBreadcrumb,
      setPageBreadcrumb,
      recentOrders,
      stockAlerts,
      salesLabels,
      salesData,
      stats,
      isLoading: isDashboardLoading,
      isError: isDashboardError,
      error: dashboardError,
      refetch: refetchDashboard,
    }),
    [
      selectedLanguage,
      activeUser,
      activeNav,
      pageTitle,
      pageBreadcrumb,
      recentOrders,
      stockAlerts,
      salesLabels,
      salesData,
      stats,
      isDashboardLoading,
      isDashboardError,
      dashboardError,
      refetchDashboard,
    ],
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboardContext() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboardContext must be used within a DashboardProvider');
  }
  return ctx;
}
