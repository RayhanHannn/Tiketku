import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, CheckCircle, XCircle, Eye, Filter, X } from 'lucide-react';
import { formatRupiah, formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

interface AdminOrdersProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/30' },
  paid: { label: 'Perlu Konfirmasi', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30' },
  confirmed: { label: 'Dikonfirmasi', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30' },
  cancelled: { label: 'Dibatalkan', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30' },
};

export default function AdminOrders({ onNavigate: _onNavigate }: AdminOrdersProps) {
  const { orders, confirmOrder, cancelOrder } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const filtered = orders
    .filter(o => {
      const matchSearch = o.userName.toLowerCase().includes(search.toLowerCase()) ||
        o.eventTitle.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !statusFilter || o.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const selectedOrderData = orders.find(o => o.id === selectedOrder);

  const handleConfirm = (id: string) => {
    confirmOrder(id);
    toast.success('Pesanan berhasil dikonfirmasi! E-tiket telah aktif.');
    setSelectedOrder(null);
  };

  const handleCancel = (id: string) => {
    cancelOrder(id);
    toast.success('Pesanan telah dibatalkan.');
    setSelectedOrder(null);
  };

  const orderCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    paid: orders.filter(o => o.status === 'paid').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Kelola Tiket & Pesanan</h1>
          <p className="text-gray-400 text-sm mt-1">Verifikasi pembayaran dan konfirmasi tiket pengguna</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: '', label: 'Semua', count: orderCounts.all },
            { id: 'pending', label: 'Pending', count: orderCounts.pending },
            { id: 'paid', label: 'Perlu Konfirmasi', count: orderCounts.paid },
            { id: 'confirmed', label: 'Dikonfirmasi', count: orderCounts.confirmed },
            { id: 'cancelled', label: 'Dibatalkan', count: orderCounts.cancelled },
          ].map(tab => (
            <button
              key={tab.id || 'all'}
              onClick={() => setStatusFilter(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-800 text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  statusFilter === tab.id ? 'bg-white/20' : 'bg-slate-700 text-gray-500'
                }`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari berdasarkan nama, event, atau ID pesanan..."
            className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Orders Table */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/80">
                  <th className="text-left px-6 py-4 text-gray-400 text-sm font-medium">Pemesan</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden md:table-cell">Event & Tiket</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden lg:table-cell">Total</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium">Status</th>
                  <th className="text-right px-6 py-4 text-gray-400 text-sm font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filtered.map(order => {
                  const status = statusConfig[order.status];
                  return (
                    <tr key={order.id} className="hover:bg-slate-700/30 transition-all">
                      <td className="px-6 py-4">
                        <p className="text-white font-medium text-sm">{order.userName}</p>
                        <p className="text-gray-500 text-xs">{order.userEmail}</p>
                        <p className="text-gray-600 text-xs font-mono">{order.id}</p>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <p className="text-white text-sm line-clamp-1">{order.eventTitle}</p>
                        <p className="text-gray-400 text-xs">{order.ticketTypeName} × {order.quantity}</p>
                        <p className="text-gray-600 text-xs">{formatDateTime(order.createdAt)}</p>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <p className="text-purple-400 font-bold">{formatRupiah(order.totalAmount)}</p>
                        {order.paymentMethod && (
                          <p className="text-gray-500 text-xs">{order.paymentMethod}</p>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${status.bg} ${status.color}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                            className="p-2 text-gray-400 hover:text-white hover:bg-slate-600 rounded-lg transition-all"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {order.status === 'paid' && (
                            <button
                              onClick={() => handleConfirm(order.id)}
                              className="p-2 text-green-400 hover:text-green-300 hover:bg-green-500/10 rounded-lg transition-all"
                              title="Konfirmasi"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {(order.status === 'pending' || order.status === 'paid') && (
                            <button
                              onClick={() => handleCancel(order.id)}
                              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                              title="Batalkan"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Filter className="w-12 h-12 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-400">Tidak ada pesanan ditemukan</p>
            </div>
          )}
        </div>

        {/* Order Detail Panel */}
        {selectedOrder && selectedOrderData && (
          <div className="mt-6 bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold text-lg">Detail Pesanan</h2>
              <button onClick={() => setSelectedOrder(null)} className="p-2 text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="text-gray-400 text-xs uppercase tracking-wide font-medium">Info Pemesan</h3>
                <div>
                  <p className="text-gray-500 text-xs">Nama</p>
                  <p className="text-white font-medium">{selectedOrderData.userName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="text-white">{selectedOrderData.userEmail}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">No. HP</p>
                  <p className="text-white">{selectedOrderData.userPhone || '-'}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-gray-400 text-xs uppercase tracking-wide font-medium">Info Pesanan</h3>
                <div>
                  <p className="text-gray-500 text-xs">No. Pesanan</p>
                  <p className="text-white font-mono text-sm">{selectedOrderData.id}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Event</p>
                  <p className="text-white">{selectedOrderData.eventTitle}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Tiket</p>
                  <p className="text-white">{selectedOrderData.ticketTypeName} × {selectedOrderData.quantity}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Total</p>
                  <p className="text-purple-400 font-bold text-lg">{formatRupiah(selectedOrderData.totalAmount)}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-gray-400 text-xs uppercase tracking-wide font-medium">Info Pembayaran</h3>
                <div>
                  <p className="text-gray-500 text-xs">Metode</p>
                  <p className="text-white">{selectedOrderData.paymentMethod || '-'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Waktu Pesan</p>
                  <p className="text-white">{formatDateTime(selectedOrderData.createdAt)}</p>
                </div>
                {selectedOrderData.paidAt && (
                  <div>
                    <p className="text-gray-500 text-xs">Waktu Bayar</p>
                    <p className="text-white">{formatDateTime(selectedOrderData.paidAt)}</p>
                  </div>
                )}
                {selectedOrderData.confirmedAt && (
                  <div>
                    <p className="text-gray-500 text-xs">Waktu Konfirmasi</p>
                    <p className="text-white">{formatDateTime(selectedOrderData.confirmedAt)}</p>
                  </div>
                )}
                {selectedOrderData.eTicketCode && (
                  <div>
                    <p className="text-gray-500 text-xs">Kode E-Tiket</p>
                    <p className="text-green-400 font-mono">{selectedOrderData.eTicketCode}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-700">
                  {selectedOrderData.status === 'paid' && (
                    <button
                      onClick={() => handleConfirm(selectedOrderData.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl text-sm transition-all"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Konfirmasi
                    </button>
                  )}
                  {(selectedOrderData.status === 'pending' || selectedOrderData.status === 'paid') && (
                    <button
                      onClick={() => handleCancel(selectedOrderData.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl text-sm transition-all"
                    >
                      <XCircle className="w-4 h-4" />
                      Batalkan
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
