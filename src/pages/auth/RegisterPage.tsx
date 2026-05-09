import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Ticket, Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export default function RegisterPage({ onNavigate }: RegisterPageProps) {
  const { register } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error('Password tidak cocok!');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password minimal 6 karakter!');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
    setLoading(false);
    if (result.success) {
      toast.success('Registrasi berhasil! Silakan masuk 🎉');
      onNavigate('login');
    } else {
      toast.error(result.message);
    }
  };

  const benefits = [
    'Akses ribuan event eksklusif',
    'E-Tiket digital langsung dikirim',
    'Riwayat pembelian tersimpan aman',
    'Support 24/7 dari tim kami',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center px-4 pt-16 pb-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative w-full max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Benefits */}
          <div className="hidden lg:block">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/50">
                <Ticket className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-white font-black text-2xl">Event</span>
                <span className="text-purple-400 font-black text-2xl">Ku</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">Bergabung dengan<br />komunitas kami</h2>
            <p className="text-gray-400 mb-8">Daftar sekarang dan dapatkan akses ke ratusan event terbaik di Indonesia.</p>
            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <div className="text-center lg:text-left mb-6 lg:hidden">
              <div className="inline-flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-white font-black text-xl">Event</span>
                  <span className="text-purple-400 font-black text-xl">Ku</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/80 backdrop-blur-xl border border-purple-700/30 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6">Buat Akun Baru</h3>
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1.5">Nama Lengkap</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Nama lengkap Anda"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="email@example.com"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1.5">No. HP</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="08xxxxxxxxxx"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        name="password"
                        type={showPass ? 'text' : 'password'}
                        value={form.password}
                        onChange={handleChange}
                        required
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Konfirmasi</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        name="confirm"
                        type={showPass ? 'text' : 'password'}
                        value={form.confirm}
                        onChange={handleChange}
                        required
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 bg-slate-700/50 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mt-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Daftar Sekarang <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </form>

              <p className="text-center text-gray-400 text-sm mt-5">
                Sudah punya akun?{' '}
                <button
                  onClick={() => onNavigate('login')}
                  className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                >
                  Masuk di sini
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
