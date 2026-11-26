import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import theme from './context/theme';
import AppRoutes from './routes/AppRoutes';
import { queryClient } from './services/client/queryClient';
import { AppToast } from './components/common-components';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
        <AppToast />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
