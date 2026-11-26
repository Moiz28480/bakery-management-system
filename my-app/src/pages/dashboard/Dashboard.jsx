import { Box, Grid } from '@mui/material';
import OrdersThisMonthCard from '../../components/dashboard-components/OrdersThisMonthCard';
import NewCustomersCard from '../../components/dashboard-components/NewCustomersCard';
import SalesChartCard from '../../components/dashboard-components/SalesChartCard';
import RecentOrdersCard from '../../components/dashboard-components/RecentOrdersCard';
import StockAlertsCard from '../../components/dashboard-components/StockAlertsCard';

export default function Dashboard() {
  return (
    <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
      {/* ── Top Row: Left (Orders + Customers) | Right (Sales Chart) ── */}
      <Grid container spacing="20px" sx={{ mb: '20px', alignItems: 'stretch' }}>
        {/* Left Side: 6 columns on LG/XL */}
        <Grid size={{ xs: 12, lg: 6, xl: 6 }} sx={{ display: 'flex', flexDirection: 'column' }}>
          <Grid container spacing="20px" sx={{ flexGrow: 1, alignItems: 'stretch' }}>
            {/* Card 1: Orders This Month */}
            <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex' }}>
              <OrdersThisMonthCard />
            </Grid>

            {/* Card 2: New Customers This Month */}
            <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex' }}>
              <NewCustomersCard />
            </Grid>
          </Grid>
        </Grid>

        {/* Right Side: 6 columns on LG/XL */}
        <Grid size={{ xs: 12, lg: 6, xl: 6 }} sx={{ display: 'flex', flexDirection: 'column' }}>
          <SalesChartCard />
        </Grid>
      </Grid>

      {/* ── Bottom Row: Left (Recent Orders) | Right (Stock Alerts) ── */}
      <Grid container spacing="20px" sx={{ alignItems: 'stretch' }}>
        {/* Card 4: Recent Orders Table (8 cols on LG/XL) */}
        <Grid size={{ xs: 12, lg: 8, xl: 8 }} sx={{ display: 'flex', flexDirection: 'column' }}>
          <RecentOrdersCard />
        </Grid>

        {/* Card 5: Stock Alerts Table (4 cols on LG/XL) */}
        <Grid size={{ xs: 12, lg: 4, xl: 4 }} sx={{ display: 'flex', flexDirection: 'column' }}>
          <StockAlertsCard />
        </Grid>
      </Grid>
    </Box>
  );
}
