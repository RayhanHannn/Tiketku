import { useState, useRef, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Ticket, LogOut, User, Menu, X, Bell, ChevronDown, Shield, Calendar } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const { currentUser, logout, orders } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const pendingOrders = orders.filter(o => o.userId === currentUser?.id && o.status === 'pending').length;

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    onNavigate('home');
    setDropdownOpen(false);
  };

  const navLinks = currentUser?.role === 'admin'
    ? [
        { label: 'Dashboard', page: 'admin-dashboard' },
        { label: 'Kelola Event', page: 'admin-events' },
        { label: 'Kelola Tiket', page: 'admin-orders' },
        { label: 'Kelola User', page: 'admin-users' },
      ]
    : [
        { label: 'Beranda', page: 'home' },
        { label: 'Event', page: 'events' },
        { label: 'Tiket Saya', page: 'my-tickets' },
      ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 shadow-2xl border-b border-purple-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate(currentUser?.role === 'admin' ? 'admin-dashboard' : 'home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-black text-lg tracking-tight">Event</span>
              <span className="text-purple-400 font-black text-lg">Ku</span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === link.page
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                {/* Notification Bell */}
                {currentUser.role === 'user' && (
                  <button
                    onClick={() => onNavigate('my-tickets')}
                    className="relative p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  >
                    <Bell className="w-5 h-5" />
                    {pendingOrders > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {pendingOrders}
                      </span>
                    )}
                  </button>
                )}

                {/* User Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-white"
                  >
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                      {currentUser.role === 'admin'
                        ? <Shield className="w-4 h-4 text-white" />
                        : <User className="w-4 h-4 text-white" />
                      }
                    </div>
                    <span className="hidden sm:block text-sm font-medium max-w-[100px] truncate">
                      {currentUser.name.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-purple-700/50 rounded-2xl shadow-2xl overflow-hidden z-50">
                      <div className="p-3 border-b border-purple-700/30">
                        <p className="text-white font-semibold text-sm">{currentUser.name}</p>
                        <p className="text-gray-400 text-xs">{currentUser.email}</p>
                        <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          currentUser.role === 'admin'
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {currentUser.role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                          {currentUser.role === 'admin' ? 'Administrator' : 'User'}
                        </span>
                      </div>
                      <div className="p-1">
                        {currentUser.role === 'user' && (
                          <button
                            onClick={() => { onNavigate('my-tickets'); setDropdownOpen(false); }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all"
                          >
                            <Calendar className="w-4 h-4" />
                            Tiket Saya
                          </button>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg text-sm transition-all"
                        >
                          <LogOut className="w-4 h-4" />
                          Keluar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('login')}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Masuk
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl shadow-lg transition-all hover:scale-105"
                >
                  Daftar
                </button>
              </div>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-purple-800/30">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => { onNavigate(link.page); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition-all ${
                  currentPage === link.page
                    ? 'text-purple-400 bg-purple-500/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
