import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { ChevronLeft, CreditCard, Building, Smartphone, CheckCircle, Upload, AlertCircle, Clock } from 'lucide-react';
import { formatRupiah, formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

interface PaymentPageProps {
  orderId: string;
  onNavigate: (page: string, data?: unknown) => void;
}

const paymentMethods = [
  {
    id: 'bca', name: 'Transfer Bank BCA', category: 'bank',
    icon: <Building className="w-5 h-5" />,
    detail: '1234567890 a.n. EventKu Indonesia',
    color: 'from-blue-600 to-blue-700',
  },
  {
    id: 'mandiri', name: 'Transfer Bank Mandiri', category: 'bank',
    icon: <Building className="w-5 h-5" />,
    detail: '0987654321 a.n. EventKu Indonesia',
    color: 'from-yellow-600 to-yellow-700',
  },
  {
    id: 'gopay', name: 'GoPay', category: 'ewallet',
    icon: <Smartphone className="w-5 h-5" />,
    detail: '08123456789 (EventKu)',
    color: 'from-green-600 to-emerald-700',
  },
  {
    id: 'ovo', name: 'OVO', category: 'ewallet',
    icon: <Smartphone className="w-5 h-5" />,
    detail: '08123456789 (EventKu)',
    color: 'from-purple-600 to-violet-700',
  },
  {
    id: 'dana', name: 'DANA', category: 'ewallet',
    icon: <Smartphone className="w-5 h-5" />,
    detail: '08123456789 (EventKu)',
    color: 'from-sky-600 to-blue-700',
  },
];

export default function PaymentPage({ orderId, onNavigate }: PaymentPageProps) {
  const { orders, updateOrderPayment } = useStore();
  const order = orders.find(o => o.id === orderId);
  const [selectedMethod, setSelectedMethod] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [proofPreview, setProofPreview] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white">Pesanan tidak ditemukan</p>
          <button onClick={() => onNavigate('my-tickets')} className="mt-4 text-purple-400">
            Lihat Tiket Saya
          </button>
        </div>
      </div>
    );
  }

  if (order.status === 'paid' || order.status === 'confirmed') {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-green-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Pembayaran Diterima!</h2>
          <p className="text-gray-400 mb-6">
            {order.status === 'confirmed'
              ? 'Pembayaran Anda telah dikonfirmasi. E-tiket sudah tersedia!'
              : 'Bukti pembayaran sedang diverifikasi oleh admin kami.'}
          </p>
          <button
            onClick={() => onNavigate('my-tickets')}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl"
          >
            Lihat E-Tiket Saya
          </button>
        </div>
      </div>
    );
  }

  const handleFileSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = `https://payment-proof-${Date.now()}.jpg`;
      setProofUrl(fakeUrl);
      setProofPreview(URL.createObjectURL(file));
    }
  };

  const selectedMethodData = paymentMethods.find(m => m.id === selectedMethod);

  const handleSubmitPayment = async () => {
    if (!selectedMethod) {
      toast.error('Pilih metode pembayaran terlebih dahulu');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    updateOrderPayment(orderId, selectedMethodData?.name || selectedMethod, proofUrl || 'manual-upload');
    setLoading(false);
    setSubmitted(true);
    toast.success('Bukti pembayaran berhasil dikirim! Menunggu konfirmasi admin.');
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-950 pt-20 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-amber-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Clock className="w-10 h-10 text-amber-400 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Menunggu Konfirmasi</h2>
          <p className="text-gray-400 mb-2">Bukti pembayaran Anda sedang diverifikasi.</p>
          <p className="text-gray-500 text-sm mb-6">Proses verifikasi biasanya memakan waktu 1x24 jam. E-tiket akan tersedia setelah dikonfirmasi.</p>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 mb-6 text-left">
            <p className="text-gray-400 text-xs mb-2">Detail Pesanan</p>
            <p className="text-white font-semibold">{order.eventTitle}</p>
            <p className="text-gray-400 text-sm">{order.ticketTypeName} × {order.quantity}</p>
            <p className="text-purple-400 font-bold mt-2">{formatRupiah(order.totalAmount)}</p>
          </div>

          <button
            onClick={() => onNavigate('my-tickets')}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl"
          >
            Lihat Status Pesanan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button onClick={() => onNavigate('my-tickets')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Kembali
        </button>

        <h1 className="text-2xl font-bold text-white mb-2">Pembayaran</h1>
        <p className="text-gray-400 mb-8">Selesaikan pembayaran untuk mendapatkan e-tiket Anda</p>

        {/* Order Summary */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6">
          <h2 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wide">Ringkasan Pesanan</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Event</span>
              <span className="text-white text-right max-w-[200px]">{order.eventTitle}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Tanggal</span>
              <span className="text-white">{formatDate(order.eventDate)} • {order.eventTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Tiket</span>
              <span className="text-white">{order.ticketTypeName} × {order.quantity}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">No. Pesanan</span>
              <span className="text-white font-mono text-xs">{order.id}</span>
            </div>
            <div className="border-t border-slate-700 pt-3 flex justify-between">
              <span className="text-white font-bold">Total Pembayaran</span>
              <span className="text-purple-400 font-black text-xl">{formatRupiah(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6">
          <h2 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wide">Pilih Metode Pembayaran</h2>

          <div className="mb-4">
            <p className="text-gray-500 text-xs mb-2 uppercase tracking-wide">Transfer Bank</p>
            <div className="space-y-2">
              {paymentMethods.filter(m => m.category === 'bank').map(method => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                    selectedMethod === method.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <div className={`w-9 h-9 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{method.name}</p>
                    <p className="text-gray-400 text-xs">{method.detail}</p>
                  </div>
                  {selectedMethod === method.id && <CheckCircle className="w-5 h-5 text-purple-400" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-gray-500 text-xs mb-2 uppercase tracking-wide">Dompet Digital</p>
            <div className="space-y-2">
              {paymentMethods.filter(m => m.category === 'ewallet').map(method => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                    selectedMethod === method.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <div className={`w-9 h-9 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{method.name}</p>
                    <p className="text-gray-400 text-xs">{method.detail}</p>
                  </div>
                  {selectedMethod === method.id && <CheckCircle className="w-5 h-5 text-purple-400" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Instructions & Proof */}
        {selectedMethod && (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6">
            <h2 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wide">Instruksi Pembayaran</h2>
            <div className="bg-blue-900/20 border border-blue-700/50 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-300 font-medium text-sm">Transfer ke:</p>
                  <p className="text-white font-bold mt-1">{selectedMethodData?.name}</p>
                  <p className="text-blue-200 font-mono text-sm mt-1">{selectedMethodData?.detail}</p>
                  <p className="text-blue-300/80 text-xs mt-2">Nominal: <span className="font-bold text-white">{formatRupiah(order.totalAmount)}</span></p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-gray-400 text-sm font-medium">Upload Bukti Pembayaran</p>
              <label className="block w-full border-2 border-dashed border-slate-600 hover:border-purple-500 rounded-xl p-6 text-center cursor-pointer transition-all group">
                <input type="file" accept="image/*" onChange={handleFileSimulate} className="hidden" />
                {proofPreview ? (
                  <div>
                    <img src={proofPreview} alt="Bukti" className="max-h-32 mx-auto rounded-lg mb-2" />
                    <p className="text-green-400 text-sm">✓ Bukti pembayaran terupload</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-500 group-hover:text-purple-400 mx-auto mb-2 transition-colors" />
                    <p className="text-gray-400 text-sm">Klik untuk upload bukti transfer</p>
                    <p className="text-gray-600 text-xs">PNG, JPG hingga 5MB</p>
                  </>
                )}
              </label>
            </div>
          </div>
        )}

        {/* Warning */}
        <div className="bg-amber-900/20 border border-amber-700/50 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-amber-400/80 text-xs">
              Pastikan Anda mentransfer ke nomor rekening yang benar dengan jumlah yang tepat. 
              E-tiket akan dikirim setelah admin mengkonfirmasi pembayaran (maksimal 1×24 jam).
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmitPayment}
          disabled={!selectedMethod || loading}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-lg shadow-purple-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>Saya Sudah Bayar - Kirim Bukti</>
          )}
        </button>
      </div>
    </div>
  );
}
