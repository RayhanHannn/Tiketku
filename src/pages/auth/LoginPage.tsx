import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Ticket, Mail, Lock, Eye, EyeOff, ArrowRight, Shield, User } from 'lucide-react';
import toast from 'react-hot-toast';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      toast.success('Selamat datang kembali! 🎉');
      const { currentUser } = useStore.getState();
      onNavigate(currentUser?.role === 'admin' ? 'admin-dashboard' : 'home');
    } else {
      toast.error(result.message);
    }
  };

  const fillDemo = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setEmail('admin@eventku.com');
      setPassword('admin123');
    } else {
      setEmail('budi@example.com');
      setPassword('user123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center px-4 pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/50">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-white font-black text-2xl">Event</span>
              <span className="text-purple-400 font-black text-2xl">Ku</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white">Selamat Datang</h2>
          <p className="text-gray-400 mt-1">Masuk ke akun EventKu Anda</p>
        </div>

        {/* Demo Accounts */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => fillDemo('admin')}
            className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-purple-900/50 hover:bg-purple-800/60 border border-purple-700/50 rounded-xl text-sm text-purple-300 transition-all hover:scale-105"
          >
            <Shield className="w-4 h-4" />
            <div className="text-left">
              <p className="font-semibold">Admin Demo</p>
              <p className="text-xs text-purple-400">admin@eventku.com</p>
            </div>
          </button>
          <button
            onClick={() => fillDemo('user')}
            className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-blue-900/50 hover:bg-blue-800/60 border border-blue-700/50 rounded-xl text-sm text-blue-300 transition-all hover:scale-105"
          >
            <User className="w-4 h-4" />
            <div className="text-left">
              <p className="font-semibold">User Demo</p>
              <p className="text-xs text-blue-400">budi@example.com</p>
            </div>
          </button>
        </div>

        {/* Form */}
        <div className="bg-slate-800/80 backdrop-blur-xl border border-purple-700/30 rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="email@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Masuk <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            Belum punya akun?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
            >
              Daftar sekarang
            </button>
          </p>
        </div>

        <button
          onClick={() => onNavigate('home')}
          className="w-full text-center text-gray-500 hover:text-gray-300 text-sm mt-4 transition-colors"
        >
          ← Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}
