import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Ticket, Calendar, MapPin, Clock, CheckCircle, XCircle, AlertCircle, QrCode, Download, Eye } from 'lucide-react';
import { formatRupiah, formatDate, formatDateTime } from '../../utils/format';
import { QRCodeSVG } from 'qrcode.react';

interface MyTicketsPageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const statusConfig = {
  pending: { label: 'Menunggu Pembayaran', color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/30', icon: <Clock className="w-4 h-4" /> },
  paid: { label: 'Menunggu Konfirmasi', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30', icon: <AlertCircle className="w-4 h-4" /> },
  confirmed: { label: 'Dikonfirmasi', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30', icon: <CheckCircle className="w-4 h-4" /> },
  cancelled: { label: 'Dibatalkan', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', icon: <XCircle className="w-4 h-4" /> },
};

export default function MyTicketsPage({ onNavigate }: MyTicketsPageProps) {
  const { currentUser, orders, events } = useStore();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'paid' | 'confirmed' | 'cancelled'>('all');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 flex items-center justify-center">
        <div className="text-center">
          <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-white text-xl mb-2">Masuk untuk melihat tiket Anda</p>
          <button onClick={() => onNavigate('login')} className="mt-2 px-6 py-3 bg-purple-600 text-white rounded-xl">
            Masuk Sekarang
          </button>
        </div>
      </div>
    );
  }

  const myOrders = orders.filter(o => o.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const filtered = activeTab === 'all' ? myOrders : myOrders.filter(o => o.status === activeTab);

  const tabs = [
    { id: 'all', label: 'Semua', count: myOrders.length },
    { id: 'pending', label: 'Pending', count: myOrders.filter(o => o.status === 'pending').length },
    { id: 'paid', label: 'Menunggu', count: myOrders.filter(o => o.status === 'paid').length },
    { id: 'confirmed', label: 'Aktif', count: myOrders.filter(o => o.status === 'confirmed').length },
    { id: 'cancelled', label: 'Batal', count: myOrders.filter(o => o.status === 'cancelled').length },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Tiket Saya</h1>
            <p className="text-gray-400 text-sm mt-1">Kelola semua tiket event Anda</p>
          </div>
          <button
            onClick={() => onNavigate('events')}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl text-sm hover:scale-105 transition-all"
          >
            + Beli Tiket
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-800 text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-700 text-gray-500'
                }`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Ticket className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Tidak ada tiket di sini</p>
            <button
              onClick={() => onNavigate('events')}
              className="mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all"
            >
              Jelajahi Event
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(order => {
              const status = statusConfig[order.status];
              const isSelected = selectedOrder === order.id;

              return (
                <div key={order.id} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      {/* Event Image */}
                      {events.find(e => e.id === order.eventId) && (
                        <img
                          src={events.find(e => e.id === order.eventId)?.image}
                          alt={order.eventTitle}
                          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                        />
                      )}

                      {/* Order Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-white font-bold line-clamp-1">{order.eventTitle}</h3>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium flex-shrink-0 ${status.bg} ${status.color}`}>
                            {status.icon}
                            {status.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-2">
                          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                            <Calendar className="w-3.5 h-3.5 text-purple-400" />
                            {formatDate(order.eventDate)} • {order.eventTime}
                          </div>
                          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                            <MapPin className="w-3.5 h-3.5 text-purple-400" />
                            {order.eventLocation}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-gray-400 text-xs">{order.ticketTypeName} × {order.quantity}</span>
                          <span className="text-purple-400 font-bold text-sm">{formatRupiah(order.totalAmount)}</span>
                        </div>
                        <p className="text-gray-600 text-xs mt-1 font-mono">{order.id}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="px-5 pb-5 flex items-center gap-3">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => onNavigate('payment', order.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold rounded-xl hover:scale-105 transition-all"
                      >
                        Bayar Sekarang
                      </button>
                    )}
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => setSelectedOrder(isSelected ? null : order.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold rounded-xl transition-all"
                      >
                        <QrCode className="w-4 h-4" />
                        {isSelected ? 'Tutup E-Tiket' : 'Lihat E-Tiket'}
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedOrder(isSelected ? null : order.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-gray-300 text-sm rounded-xl transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      Detail
                    </button>
                  </div>

                  {/* E-Ticket Display */}
                  {isSelected && (
                    <div className="border-t border-slate-700 p-5 bg-slate-900/50">
                      {order.status === 'confirmed' ? (
                        <div className="max-w-sm mx-auto">
                          {/* E-Ticket Card */}
                          <div className="bg-gradient-to-br from-purple-900 to-slate-900 border border-purple-500/50 rounded-2xl overflow-hidden shadow-2xl">
                            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 text-center">
                              <p className="text-white/80 text-xs uppercase tracking-widest">E-Tiket Resmi</p>
                              <p className="text-white font-black text-lg">EventKu</p>
                            </div>

                            <div className="p-5">
                              <h3 className="text-white font-bold text-base text-center mb-4 line-clamp-2">
                                {order.eventTitle}
                              </h3>

                              <div className="space-y-2 mb-5">
                                <div className="flex items-center gap-2 text-gray-300 text-sm">
                                  <Calendar className="w-4 h-4 text-purple-400" />
                                  {formatDate(order.eventDate)}
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 text-sm">
                                  <Clock className="w-4 h-4 text-purple-400" />
                                  {order.eventTime}
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 text-sm">
                                  <MapPin className="w-4 h-4 text-purple-400" />
                                  {order.eventLocation}
                                </div>
                              </div>

                              <div className="bg-slate-800/60 rounded-xl p-3 mb-4 text-center">
                                <p className="text-gray-400 text-xs mb-1">Jenis Tiket</p>
                                <p className="text-purple-400 font-bold">{order.ticketTypeName}</p>
                                <p className="text-white text-sm">× {order.quantity} tiket</p>
                              </div>

                              {/* QR Code */}
                              <div className="flex flex-col items-center gap-3">
                                <div className="bg-white p-3 rounded-xl">
                                  <QRCodeSVG
                                    value={`EVENTKU:${order.eTicketCode}:${order.id}:${order.userId}`}
                                    size={140}
                                    level="H"
                                  />
                                </div>
                                <p className="text-gray-500 text-xs font-mono">{order.eTicketCode}</p>
                              </div>

                              <div className="mt-4 pt-4 border-t border-slate-700/50 text-center">
                                <p className="text-gray-400 text-xs">{order.userName}</p>
                                <p className="text-gray-500 text-xs">{order.userEmail}</p>
                              </div>
                            </div>
                          </div>

                          <button className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 bg-slate-700 hover:bg-slate-600 text-gray-300 text-sm rounded-xl transition-all">
                            <Download className="w-4 h-4" />
                            Simpan E-Tiket
                          </button>
                        </div>
                      ) : (
                        /* Order Detail for non-confirmed */
                        <div className="space-y-4">
                          <h4 className="text-white font-semibold">Detail Pesanan</h4>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="text-gray-500">Pesanan Dibuat</span>
                              <p className="text-white">{formatDateTime(order.createdAt)}</p>
                            </div>
                            {order.paidAt && (
                              <div>
                                <span className="text-gray-500">Pembayaran</span>
                                <p className="text-white">{formatDateTime(order.paidAt)}</p>
                              </div>
                            )}
                            {order.paymentMethod && (
                              <div>
                                <span className="text-gray-500">Metode</span>
                                <p className="text-white">{order.paymentMethod}</p>
                              </div>
                            )}
                            <div>
                              <span className="text-gray-500">Total</span>
                              <p className="text-purple-400 font-bold">{formatRupiah(order.totalAmount)}</p>
                            </div>
                          </div>

                          {order.status === 'pending' && (
                            <div className="bg-amber-900/20 border border-amber-700/50 rounded-xl p-3">
                              <p className="text-amber-400 text-sm">⏰ Selesaikan pembayaran sebelum pesanan dibatalkan</p>
                            </div>
                          )}
                          {order.status === 'paid' && (
                            <div className="bg-blue-900/20 border border-blue-700/50 rounded-xl p-3">
                              <p className="text-blue-400 text-sm">🔍 Admin sedang memverifikasi pembayaran Anda</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
