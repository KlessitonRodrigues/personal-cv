import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import queryClient, { persistOptions } from 'src/config/config.query';
import Router from 'src/pages/routes';
import 'src/utils/utils.i18n';

import AppProviders from './components/common/common.providers';
import { ThemeProvider } from './hooks/hooks.use.theme';

const App = () => {
  return (
    <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
      <ThemeProvider>
        <AppProviders>
          <RouterProvider router={createBrowserRouter(Router)} />
        </AppProviders>
      </ThemeProvider>
    </PersistQueryClientProvider>
  );
};

const rootEl = document.getElementById('root');
if (rootEl) createRoot(rootEl).render(<App />);
