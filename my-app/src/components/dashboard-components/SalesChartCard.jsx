import { useEffect, useRef, useMemo } from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import ApexCharts from 'apexcharts';
import { useDashboardContext } from '../../context/DashboardContext';

const DEFAULT_SERIES = [15.5, 18, 15.5, 20.5, 18, 15.5, 18, 15.5, 18, 20.5];
const DEFAULT_CATEGORIES = ['Apr 04', '', 'Apr 07', '', 'Apr 10', '', 'Apr 13', '', '', 'Apr 16'];

export default function SalesChartCard({
  title = 'Sales This Month',
  subtitle = 'rack sales trends and progress',
  seriesData: propSeriesData,
  categories: propCategories,
}) {
  const context = useDashboardContext();
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  // Fallback gracefully to live API data, then to original default series
  const seriesData = useMemo(() => {
    if (Array.isArray(propSeriesData) && propSeriesData.length > 0) return propSeriesData;
    if (Array.isArray(context?.salesData) && context.salesData.length > 0) return context.salesData;
    return DEFAULT_SERIES;
  }, [propSeriesData, context?.salesData]);

  const categories = useMemo(() => {
    if (Array.isArray(propCategories) && propCategories.length > 0) return propCategories;
    if (Array.isArray(context?.salesLabels) && context.salesLabels.length > 0) return context.salesLabels;
    return DEFAULT_CATEGORIES;
  }, [propCategories, context?.salesLabels]);

  const seriesDataKey = useMemo(() => JSON.stringify(seriesData), [seriesData]);
  const categoriesKey = useMemo(() => JSON.stringify(categories), [categories]);

  useEffect(() => {
    if (!chartRef.current) return;

    // Safely destroy existing chart instance
    if (chartInstanceRef.current) {
      try {
        chartInstanceRef.current.destroy();
      } catch (e) {
        // Ignore destroy error on unmounted chart
      }
      chartInstanceRef.current = null;
    }

    // Clear DOM container to ensure no duplicate SVG nodes exist
    chartRef.current.innerHTML = '';

    // Calculate dynamic max value for y-axis so chart scales gracefully
    const maxVal = Math.max(...(seriesData.length ? seriesData : [0]));
    const dynamicMax = maxVal > 0 ? Math.max(24, Math.ceil(maxVal * 1.15)) : 24;

    const annotationX = categories.length > 0 && categories[0] ? categories[0] : 'Apr 04';

    const options = {
      series: [
        {
          name: 'Sales',
          data: seriesData,
        },
      ],
      chart: {
        type: 'area',
        height: 410,
        toolbar: { show: false },
        zoom: { enabled: false },
        parentHeightOffset: 0,
        animations: {
          enabled: false,
        },
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      },
      colors: ['#00c853'],
      stroke: {
        curve: 'smooth',
        width: 2.5,
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.3,
          opacityTo: 0.03,
          stops: [0, 90, 100],
        },
      },
      xaxis: {
        categories: categories,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: { colors: '#94a3b8', fontSize: '11px', fontFamily: 'Inter' },
        },
      },
      yaxis: {
        min: 0,
        max: dynamicMax,
        tickAmount: 6,
        labels: {
          offsetX: -16,
          formatter: function (val) {
            if (val >= 1000) {
              return '$' + (val / 1000).toFixed(1) + 'K';
            }
            return '$' + (Number.isInteger(val) ? val : parseFloat(val.toFixed(1)));
          },
          style: { colors: '#94a3b8', fontSize: '11px', fontFamily: 'Inter' },
        },
      },
      grid: {
        show: true,
        borderColor: '#e8ebf2',
        strokeDashArray: 4,
        padding: {
          top: -15,
          right: -1,
          bottom: -5,
          left: -6,
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: true,
          },
        },
      },
      annotations: {
        xaxis: annotationX
          ? [
              {
                x: annotationX,
                borderColor: '#00c853',
                strokeDashArray: 3,
                label: {
                  borderWidth: 0,
                  text: '',
                },
              },
            ]
          : [],
      },
      markers: {
        size: 0,
        discrete:
          seriesData.length > 0
            ? [
                {
                  seriesIndex: 0,
                  dataPointIndex: 0,
                  fillColor: '#00c853',
                  strokeColor: '#faf8f8',
                  size: 6,
                },
              ]
            : [],
      },
      dataLabels: { enabled: false },
      tooltip: { enabled: true },
    };

    let chart = null;
    try {
      chart = new ApexCharts(chartRef.current, options);
      chart.render().catch(() => {});
      chartInstanceRef.current = chart;
    } catch (err) {
      console.error('ApexCharts render error:', err);
    }

    return () => {
      if (chart) {
        try {
          chart.destroy();
        } catch (e) {}
      }
      if (chartInstanceRef.current === chart) {
        chartInstanceRef.current = null;
      }
    };
  }, [seriesDataKey, categoriesKey]);

  return (
    <Paper
      variant="dashboardCard"
      elevation={0}
      sx={{
        padding: '24px 15px 15px 15px !important',
        minHeight: { xs: '320px', lg: '500px' },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Stack spacing="2px" sx={{ mb: '8px', pl: '9px' }}>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 700,
            color: 'text.primary',
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            color: 'text.secondary',
            fontWeight: 400,
            lineHeight: 1.3,
          }}
        >
          {subtitle}
        </Typography>
      </Stack>

      <Box
        ref={chartRef}
        sx={{
          m: 0,
          p: 0,
          width: '100%',
          flexGrow: 1,
          '& .apexcharts-canvas': {
            width: '100% !important',
          },
        }}
      />
    </Paper>
  );
}
