import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useStore } from './store/useStore';

// Shared
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';

// Auth
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// User Pages
import HomePage from './pages/user/HomePage';
import EventsPage from './pages/user/EventsPage';
import EventDetailPage from './pages/user/EventDetailPage';
import PaymentPage from './pages/user/PaymentPage';
import MyTicketsPage from './pages/user/MyTicketsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEvents from './pages/admin/AdminEvents';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';

type PageData = string | undefined;

export default function App() {
  const { currentUser } = useStore();
  const [page, setPage] = useState('home');
  const [pageData, setPageData] = useState<PageData>(undefined);

  const navigate = (newPage: string, data?: unknown) => {
    setPage(newPage);
    setPageData(data as PageData);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route protection
  useEffect(() => {
    if (currentUser?.role === 'admin' && !page.startsWith('admin') && page !== 'event-detail') {
      setPage('admin-dashboard');
    }
    if (!currentUser && (page.startsWith('admin') || page === 'my-tickets' || page === 'payment')) {
      setPage('home');
    }
  }, [currentUser]);

  const showNavbar = !['login', 'register'].includes(page);
  const showFooter = !['login', 'register'].includes(page) && !page.startsWith('admin');

  const renderPage = () => {
    // Auth Pages
    if (page === 'login') return <LoginPage onNavigate={navigate} />;
    if (page === 'register') return <RegisterPage onNavigate={navigate} />;

    // Admin Guard
    if (page.startsWith('admin') && currentUser?.role !== 'admin') {
      return <LoginPage onNavigate={navigate} />;
    }

    // User Guard for protected pages
    if ((page === 'my-tickets' || page === 'payment') && !currentUser) {
      return <LoginPage onNavigate={navigate} />;
    }

    // Admin Pages
    if (page === 'admin-dashboard') return <AdminDashboard onNavigate={navigate} />;
    if (page === 'admin-events') return <AdminEvents onNavigate={navigate} />;
    if (page === 'admin-orders') return <AdminOrders onNavigate={navigate} />;
    if (page === 'admin-users') return <AdminUsers />;

    // User Pages
    if (page === 'events') return <EventsPage onNavigate={navigate} />;
    if (page === 'event-detail' && pageData) return <EventDetailPage eventId={pageData} onNavigate={navigate} />;
    if (page === 'payment' && pageData) return <PaymentPage orderId={pageData} onNavigate={navigate} />;
    if (page === 'my-tickets') return <MyTicketsPage onNavigate={navigate} />;

    // Default: Home
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen bg-slate-950 font-['Inter',sans-serif]">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid #334155',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#a855f7', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />

      {showNavbar && <Navbar onNavigate={navigate} currentPage={page} />}

      <main>{renderPage()}</main>

      {showFooter && <Footer onNavigate={navigate} />}
    </div>
  );
}
