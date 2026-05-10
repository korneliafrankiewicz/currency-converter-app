import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CurrencyConverterScreen from './src/features/currencyConverter/screens/CurrencyConverterScreen';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 30,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyConverterScreen />
    </QueryClientProvider>
  );
};

export default App;
