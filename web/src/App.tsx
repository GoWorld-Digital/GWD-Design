import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useCatalog } from './lib/catalog';
import { AppShell } from './components/layout/AppShell';
import { AiDesignPage } from './pages/AiDesignPage';
import { BackgroundsPage } from './pages/BackgroundsPage';
import { BlocksPage } from './pages/BlocksPage';
import { ComponentDetailPage } from './pages/ComponentDetailPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { DesignSystemsPage } from './pages/DesignSystemsPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { OriginalsPage } from './pages/OriginalsPage';

function AppRoutes() {
  const { catalog } = useCatalog();

  return (
    <AppShell catalog={catalog}>
      <Routes>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/components/:id" element={<ComponentDetailPage />} />
        <Route path="/catalog/:id" element={<ComponentDetailPage />} />
        <Route path="/backgrounds" element={<BackgroundsPage />} />
        <Route path="/blocks" element={<BlocksPage />} />
        <Route path="/design-systems" element={<DesignSystemsPage />} />
        <Route path="/ai-design" element={<AiDesignPage />} />
        <Route path="/originals" element={<OriginalsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
