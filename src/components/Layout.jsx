import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function getPageTitle(pathname) {
  if (pathname === '/' || pathname === '/dashboard') return 'Dashboard — Drinkies Egypt';
  if (pathname === '/items/new') return 'New Item — Drinkies Egypt';
  if (pathname.startsWith('/items/edit/')) return 'Edit Item — Drinkies Egypt';
  if (pathname.startsWith('/items/')) return 'Item Details — Drinkies Egypt';
  if (pathname === '/items') return 'Items Inventory — Drinkies Egypt';
  if (pathname === '/stores/new') return 'New Branch — Drinkies Egypt';
  if (pathname.startsWith('/stores/edit/')) return 'Edit Branch — Drinkies Egypt';
  if (pathname.startsWith('/stores/')) return 'Branch Details — Drinkies Egypt';
  if (pathname === '/stores') return 'Branches & Stores — Drinkies Egypt';
  if (pathname === '/map') return 'Branch Locations Map — Drinkies Egypt';
  return 'Drinkies Egypt';
}

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getPageTitle(pathname);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-100 transition-colors">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
