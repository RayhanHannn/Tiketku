import { useStore } from '../../store/useStore';
import { Ticket, Users, Calendar, CheckCircle, Clock, XCircle, AlertCircle, ArrowRight, DollarSign } from 'lucide-react';
import { formatRupiah, formatDateTime } from '../../utils/format';

interface AdminDashboardProps {
  onNavigate: (page: string, data?: unknown) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { events, orders, users } = useStore();

  const totalRevenue = orders.filter(o => o.status === 'confirmed' || o.status === 'paid').reduce((sum, o) => sum + o.totalAmount, 0);
  const totalTickets = orders.reduce((sum, o) => sum + o.quantity, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const paidOrders = orders.filter(o => o.status === 'paid').length;
  const confirmedOrders = orders.filter(o => o.status === 'confirmed').length;
  const activeEvents = events.filter(e => e.status === 'upcoming').length;
  const normalUsers = users.filter(u => u.role === 'user').length;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = [
    { label: 'Total Pendapatan', value: formatRupiah(totalRevenue), icon: <DollarSign className="w-6 h-6" />, color: 'from-green-500 to-emerald-600', sub: `${orders.filter(o => o.status === 'confirmed').length} transaksi` },
    { label: 'Event Aktif', value: activeEvents, icon: <Calendar className="w-6 h-6" />, color: 'from-blue-500 to-cyan-600', sub: `${events.length} total event` },
    { label: 'Total Pengguna', value: normalUsers, icon: <Users className="w-6 h-6" />, color: 'from-purple-500 to-violet-600', sub: 'user terdaftar' },
    { label: 'Tiket Terjual', value: totalTickets, icon: <Ticket className="w-6 h-6" />, color: 'from-pink-500 to-rose-600', sub: `${orders.length} pesanan` },
  ];

  const orderStatusStats = [
    { label: 'Pending', count: pendingOrders, icon: <Clock className="w-4 h-4" />, color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/30' },
    { label: 'Perlu Konfirmasi', count: paidOrders, icon: <AlertCircle className="w-4 h-4" />, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30' },
    { label: 'Dikonfirmasi', count: confirmedOrders, icon: <CheckCircle className="w-4 h-4" />, color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30' },
    { label: 'Dibatalkan', count: orders.filter(o => o.status === 'cancelled').length, icon: <XCircle className="w-4 h-4" />, color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard Admin</h1>
          <p className="text-gray-400 mt-1">Selamat datang! Berikut ringkasan sistem EventKu.</p>
        </div>

        {paidOrders > 0 && (
          <div className="bg-blue-900/30 border border-blue-700/50 rounded-2xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-blue-300 font-semibold">Ada {paidOrders} pesanan menunggu konfirmasi!</p>
                <p className="text-blue-400/70 text-sm">Segera konfirmasi pembayaran untuk mengaktifkan e-tiket pengguna.</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('admin-orders')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-all"
            >
              Konfirmasi Sekarang
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-black text-white">{stat.value}</p>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              <p className="text-gray-600 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {orderStatusStats.map((stat, i) => (
            <div key={i} className={`border rounded-xl p-4 ${stat.bg}`}>
              <div className={`flex items-center gap-2 ${stat.color} mb-2`}>
                {stat.icon}
                <span className="text-xs font-medium">{stat.label}</span>
              </div>
              <p className={`text-2xl font-black ${stat.color}`}>{stat.count}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-white font-bold">Pesanan Terbaru</h2>
              <button
                onClick={() => onNavigate('admin-orders')}
                className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm"
              >
                Lihat Semua <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-slate-700">
              {recentOrders.length === 0 ? (
                <div className="p-6 text-center text-gray-500 text-sm">Belum ada pesanan</div>
              ) : (
                recentOrders.map(order => (
                  <div key={order.id} className="p-4 hover:bg-slate-700/30 transition-all">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{order.userName}</p>
                        <p className="text-gray-400 text-xs truncate">{order.eventTitle}</p>
                        <p className="text-gray-600 text-xs mt-0.5">{formatDateTime(order.createdAt)}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-white font-medium text-sm">{formatRupiah(order.totalAmount)}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          order.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                          order.status === 'paid' ? 'bg-blue-500/20 text-blue-400' :
                          order.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {order.status === 'confirmed' ? 'Konfirmasi' :
                           order.status === 'paid' ? 'Perlu Verif.' :
                           order.status === 'pending' ? 'Pending' : 'Batal'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-white font-bold">Performa Event</h2>
              <button
                onClick={() => onNavigate('admin-events')}
                className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm"
              >
                Kelola <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-slate-700">
              {events.slice(0, 5).map(event => {
                const pct = event.totalCapacity > 0 ? Math.round((event.soldTickets / event.totalCapacity) * 100) : 0;
                const revenue = orders.filter(o => o.eventId === event.id && (o.status === 'confirmed' || o.status === 'paid')).reduce((sum, o) => sum + o.totalAmount, 0);

                return (
                  <div key={event.id} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white text-sm font-medium truncate flex-1">{event.title}</p>
                      <span className="text-gray-400 text-xs ml-2">{pct}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-1.5 mb-1">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          pct > 70 ? 'bg-green-500' : pct > 40 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{event.soldTickets}/{event.totalCapacity} tiket</span>
                      <span>{formatRupiah(revenue)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            { label: 'Tambah Event', page: 'admin-events', icon: '📅', color: 'from-purple-600 to-violet-600' },
            { label: 'Konfirmasi Tiket', page: 'admin-orders', icon: '✅', color: 'from-blue-600 to-cyan-600' },
            { label: 'Kelola User', page: 'admin-users', icon: '👥', color: 'from-pink-600 to-rose-600' },
            { label: 'Laporan', page: 'admin-orders', icon: '📊', color: 'from-green-600 to-emerald-600' },
          ].map((action, i) => (
            <button
              key={i}
              onClick={() => onNavigate(action.page)}
              className={`bg-gradient-to-br ${action.color} rounded-2xl p-5 text-left hover:scale-105 transition-all shadow-lg`}
            >
              <span className="text-2xl mb-2 block">{action.icon}</span>
              <p className="text-white font-semibold text-sm">{action.label}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
