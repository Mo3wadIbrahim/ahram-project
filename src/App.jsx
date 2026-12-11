import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const ItemsList = lazy(() => import('./pages/items/ItemsList'));
const ItemForm = lazy(() => import('./pages/items/ItemForm'));
const ItemDetail = lazy(() => import('./pages/items/ItemDetail'));
const BranchesList = lazy(() => import('./pages/branches/BranchesList'));
const BranchForm = lazy(() => import('./pages/branches/BranchForm'));
const BranchDetail = lazy(() => import('./pages/branches/BranchDetail'));
const MapPage = lazy(() => import('./pages/MapPage'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20" role="status" aria-label="Loading page">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="items" element={<ItemsList />} />
            <Route path="items/new" element={<ItemForm />} />
            <Route path="items/edit/:id" element={<ItemForm />} />
            <Route path="items/:id" element={<ItemDetail />} />
            <Route path="stores" element={<BranchesList />} />
            <Route path="stores/new" element={<BranchForm />} />
            <Route path="stores/edit/:id" element={<BranchForm />} />
            <Route path="stores/:id" element={<BranchDetail />} />
            <Route path="map" element={<MapPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
