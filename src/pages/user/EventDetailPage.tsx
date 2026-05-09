import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Calendar, MapPin, Clock, Users, ChevronLeft, CheckCircle, AlertCircle, Ticket, Tag } from 'lucide-react';
import { formatRupiah, formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

interface EventDetailPageProps {
  eventId: string;
  onNavigate: (page: string, data?: unknown) => void;
}

export default function EventDetailPage({ eventId, onNavigate }: EventDetailPageProps) {
  const { events, currentUser, createOrder } = useStore();
  const event = events.find(e => e.id === eventId);
  const [selectedTicket, setSelectedTicket] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<'detail' | 'checkout'>('detail');

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl">Event tidak ditemukan</p>
          <button onClick={() => onNavigate('events')} className="mt-4 text-purple-400 hover:text-purple-300">
            ← Kembali ke Event
          </button>
        </div>
      </div>
    );
  }

  const selectedTicketData = event.ticketTypes.find(t => t.id === selectedTicket);
  const totalPrice = selectedTicketData ? selectedTicketData.price * quantity : 0;
  const availableQty = selectedTicketData ? selectedTicketData.quantity - selectedTicketData.sold : 0;

  const handleBuyTicket = () => {
    if (!currentUser) {
      toast.error('Silakan masuk terlebih dahulu untuk membeli tiket');
      onNavigate('login');
      return;
    }
    if (!selectedTicket) {
      toast.error('Pilih jenis tiket terlebih dahulu');
      return;
    }
    setStep('checkout');
  };

  const handleCheckout = () => {
    if (!currentUser || !selectedTicketData) return;

    const result = createOrder({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userPhone: currentUser.phone || '',
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventLocation: event.location,
      ticketTypeId: selectedTicketData.id,
      ticketTypeName: selectedTicketData.name,
      ticketPrice: selectedTicketData.price,
      quantity,
      totalAmount: totalPrice,
      status: 'pending',
    });

    if (result.success) {
      toast.success('Pesanan berhasil dibuat! Lakukan pembayaran untuk mendapatkan e-tiket.');
      onNavigate('payment', result.orderId);
    }
  };

  if (step === 'checkout') {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <button onClick={() => setStep('detail')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Kembali ke Detail
          </button>
          <h2 className="text-2xl font-bold text-white mb-6">Konfirmasi Pesanan</h2>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-4">
            <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wide">Detail Event</h3>
            <div className="flex gap-4">
              <img src={event.image} alt={event.title} className="w-20 h-20 rounded-xl object-cover" />
              <div>
                <p className="text-white font-bold">{event.title}</p>
                <p className="text-gray-400 text-sm">{formatDate(event.date)} • {event.time}</p>
                <p className="text-gray-400 text-sm">{event.location}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-4">
            <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wide">Detail Tiket</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Jenis Tiket</span>
                <span className="text-white font-medium">{selectedTicketData?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Harga Satuan</span>
                <span className="text-white">{formatRupiah(selectedTicketData?.price || 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Jumlah</span>
                <span className="text-white">{quantity}x</span>
              </div>
              <div className="border-t border-slate-700 pt-3 flex justify-between">
                <span className="text-white font-semibold">Total Pembayaran</span>
                <span className="text-purple-400 font-bold text-lg">{formatRupiah(totalPrice)}</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-900/20 border border-amber-700/50 rounded-2xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-amber-300 font-medium text-sm">Perhatian</p>
                <p className="text-amber-400/80 text-xs mt-1">
                  Setelah memesan, Anda akan diarahkan ke halaman pembayaran. E-tiket akan dikirim setelah pembayaran dikonfirmasi oleh admin.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Ticket className="w-5 h-5" />
            Konfirmasi & Lanjut ke Pembayaran
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      {/* Hero Image */}
      <div className="relative h-80 md:h-[28rem] overflow-hidden">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <button
            onClick={() => onNavigate('events')}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-4 transition-colors bg-black/30 hover:bg-black/50 px-3 py-1.5 rounded-lg"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </button>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full font-medium">{event.category}</span>
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${
              event.status === 'upcoming' ? 'bg-green-600 text-white' :
              event.status === 'ongoing' ? 'bg-blue-600 text-white' :
              'bg-gray-600 text-white'
            }`}>
              {event.status === 'upcoming' ? 'Mendatang' : event.status === 'ongoing' ? 'Sedang Berlangsung' : 'Selesai'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Event Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: <Calendar className="w-4 h-4" />, label: 'Tanggal', value: formatDate(event.date) },
                { icon: <Clock className="w-4 h-4" />, label: 'Waktu', value: `${event.time} - ${event.endTime || ''}` },
                { icon: <MapPin className="w-4 h-4" />, label: 'Lokasi', value: event.location },
                { icon: <Users className="w-4 h-4" />, label: 'Penyelenggara', value: event.organizer },
              ].map((item, i) => (
                <div key={i} className="bg-slate-800 border border-slate-700 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-purple-400 mb-1.5">{item.icon}<span className="text-xs text-gray-400">{item.label}</span></div>
                  <p className="text-white text-sm font-medium line-clamp-2">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-3">Tentang Event</h2>
              <p className="text-gray-300 leading-relaxed">{event.description}</p>
            </div>

            {/* Address */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <h2 className="text-white font-bold text-lg mb-3">Lokasi Detail</h2>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{event.location}</p>
                  <p className="text-gray-400 text-sm mt-1">{event.address}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {event.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 bg-slate-800 border border-slate-700 text-gray-400 text-xs px-3 py-1 rounded-full">
                  <Tag className="w-3 h-3" />#{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right - Ticket Selector */}
          <div className="space-y-4">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 sticky top-20">
              <h2 className="text-white font-bold text-lg mb-4">Pilih Tiket</h2>

              {event.ticketTypes.map(ticket => {
                const avail = ticket.quantity - ticket.sold;
                const isSelected = selectedTicket === ticket.id;
                const isSoldOut = avail <= 0;

                return (
                  <button
                    key={ticket.id}
                    onClick={() => !isSoldOut && setSelectedTicket(ticket.id)}
                    disabled={isSoldOut}
                    className={`w-full text-left p-4 rounded-xl mb-3 border-2 transition-all ${
                      isSelected
                        ? 'border-purple-500 bg-purple-500/10'
                        : isSoldOut
                        ? 'border-slate-700 bg-slate-700/30 opacity-50 cursor-not-allowed'
                        : 'border-slate-700 hover:border-purple-500/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <p className="text-white font-semibold">{ticket.name}</p>
                        <p className="text-gray-400 text-xs">{ticket.description}</p>
                      </div>
                      <div className="text-right ml-2">
                        <p className="text-purple-400 font-bold">{formatRupiah(ticket.price)}</p>
                        <p className={`text-xs ${avail <= 10 ? 'text-red-400' : 'text-gray-500'}`}>
                          {isSoldOut ? 'Habis' : `Sisa: ${avail}`}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {ticket.benefits.map((b, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                          {b}
                        </div>
                      ))}
                    </div>
                    {isSelected && (
                      <div className="mt-2 flex items-center gap-1.5 text-purple-400 text-xs font-medium">
                        <CheckCircle className="w-4 h-4" /> Dipilih
                      </div>
                    )}
                  </button>
                );
              })}

              {selectedTicket && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Jumlah Tiket</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-lg font-bold transition-all"
                      >−</button>
                      <span className="text-white font-bold w-6 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(availableQty, quantity + 1))}
                        className="w-8 h-8 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-lg font-bold transition-all"
                      >+</button>
                    </div>
                  </div>

                  <div className="border-t border-slate-700 pt-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total</span>
                      <span className="text-purple-400 font-bold text-lg">{formatRupiah(totalPrice)}</span>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleBuyTicket}
                disabled={!selectedTicket}
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                {selectedTicket ? 'Pesan Sekarang' : 'Pilih Tiket Dulu'}
              </button>

              {!currentUser && (
                <p className="text-center text-gray-500 text-xs mt-3">
                  Perlu{' '}
                  <button onClick={() => onNavigate('login')} className="text-purple-400 hover:text-purple-300">
                    masuk
                  </button>
                  {' '}untuk memesan tiket
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
