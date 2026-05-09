import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, ChevronRight, Star, Shield, Clock, Zap, Calendar, MapPin, Users, TrendingUp, Music, Cpu, Heart, Trophy } from 'lucide-react';
import { formatRupiah, formatDate } from '../../utils/format';

interface HomePageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const categoryIcons: Record<string, React.ReactElement> = {
  'Musik': <Music className="w-5 h-5" />,
  'Teknologi': <Cpu className="w-5 h-5" />,
  'Budaya': <Heart className="w-5 h-5" />,
  'Olahraga': <Trophy className="w-5 h-5" />,
};

const categoryColors: Record<string, string> = {
  'Musik': 'from-pink-500 to-rose-600',
  'Teknologi': 'from-blue-500 to-cyan-600',
  'Budaya': 'from-amber-500 to-orange-600',
  'Olahraga': 'from-green-500 to-emerald-600',
};

export default function HomePage({ onNavigate }: HomePageProps) {
  const { events } = useStore();
  const [search, setSearch] = useState('');

  const featuredEvents = events.filter(e => e.featured && e.status === 'upcoming').slice(0, 3);
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 6);
  const categories = [...new Set(events.map(e => e.category))];

  const stats = [
    { label: 'Event Aktif', value: events.filter(e => e.status === 'upcoming').length + '+', icon: <Calendar className="w-6 h-6" /> },
    { label: 'Tiket Terjual', value: '50K+', icon: <TrendingUp className="w-6 h-6" /> },
    { label: 'Pengguna', value: '25K+', icon: <Users className="w-6 h-6" /> },
    { label: 'Kota', value: '50+', icon: <MapPin className="w-6 h-6" /> },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('events');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-950" />

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-1/6 w-64 h-64 bg-pink-600/20 rounded-full blur-3xl animate-pulse delay-700" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">Platform Tiket Event #1 di Indonesia</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Temukan Event
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Impianmu
            </span>
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Ribuan event seru menanti kamu — dari konser musik, seminar teknologi, festival budaya, hingga kompetisi olahraga. Pesan tiket sekarang!
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="flex gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Cari event, konser, seminar..."
                  className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:scale-105 transition-all shadow-lg shadow-purple-500/30"
              >
                Cari Event
              </button>
            </div>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 text-center hover:bg-white/10 transition-all">
                <div className="flex justify-center mb-2 text-purple-400">{stat.icon}</div>
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Jelajahi Kategori</h2>
              <p className="text-gray-400 text-sm mt-1">Temukan event sesuai minat kamu</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onNavigate('events')}
                className={`group relative overflow-hidden bg-gradient-to-br ${categoryColors[cat] || 'from-purple-500 to-indigo-600'} rounded-2xl p-6 text-left hover:scale-105 transition-all shadow-lg`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
                <div className="relative">
                  <div className="text-white mb-3">{categoryIcons[cat] || <Star className="w-5 h-5" />}</div>
                  <p className="text-white font-bold">{cat}</p>
                  <p className="text-white/70 text-xs mt-1">
                    {events.filter(e => e.category === cat).length} event
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white">Event Unggulan</h2>
                <p className="text-gray-400 text-sm mt-1">Event pilihan editor yang tidak boleh dilewatkan</p>
              </div>
              <button
                onClick={() => onNavigate('events')}
                className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
              >
                Lihat Semua <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredEvents.map(event => (
                <EventCard key={event.id} event={event} onNavigate={onNavigate} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Events */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Event Mendatang</h2>
              <p className="text-gray-400 text-sm mt-1">Segera dapatkan tiketmu sebelum habis!</p>
            </div>
            <button
              onClick={() => onNavigate('events')}
              className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
            >
              Semua Event <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Mengapa Pilih EventKu?</h2>
            <p className="text-gray-400">Platform terpercaya untuk semua kebutuhan tiket event Anda</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'Aman & Terpercaya', desc: 'Transaksi dijamin aman dengan sistem enkripsi terbaik. E-tiket terverifikasi otomatis.', color: 'from-purple-500/20 to-purple-600/20', border: 'border-purple-500/30' },
              { icon: <Zap className="w-8 h-8" />, title: 'Cepat & Mudah', desc: 'Pesan tiket dalam hitungan menit. E-tiket langsung diterima setelah pembayaran dikonfirmasi.', color: 'from-pink-500/20 to-rose-600/20', border: 'border-pink-500/30' },
              { icon: <Clock className="w-8 h-8" />, title: '24/7 Support', desc: 'Tim customer support kami siap membantu Anda kapan saja. Jangan ragu untuk menghubungi kami.', color: 'from-blue-500/20 to-cyan-600/20', border: 'border-blue-500/30' },
            ].map((item, i) => (
              <div key={i} className={`bg-gradient-to-br ${item.color} border ${item.border} rounded-2xl p-6 text-center hover:scale-105 transition-all`}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4 text-purple-400">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function EventCard({ event, onNavigate, featured = false }: { event: any; onNavigate: any; featured?: boolean }) {
  const availability = event.totalCapacity > 0
    ? Math.round(((event.totalCapacity - event.soldTickets) / event.totalCapacity) * 100)
    : 0;
  const minPrice = Math.min(...event.ticketTypes.map((t: any) => t.price));

  return (
    <div
      onClick={() => onNavigate('event-detail', event.id)}
      className={`group cursor-pointer bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 ${featured ? 'ring-1 ring-purple-500/30' : ''}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        {featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            <Star className="w-3 h-3" /> Featured
          </div>
        )}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-lg">
          {event.category}
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              availability > 30 ? 'bg-green-500/80 text-white' :
              availability > 10 ? 'bg-amber-500/80 text-white' :
              'bg-red-500/80 text-white'
            }`}>
              {availability > 0 ? `${availability}% tersedia` : 'HABIS TERJUAL'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-bold text-base mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
          {event.title}
        </h3>
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            {formatDate(event.date)} • {event.time}
          </div>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <MapPin className="w-3.5 h-3.5 text-purple-400" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
          <div>
            <span className="text-xs text-gray-500">Mulai dari</span>
            <p className="text-purple-400 font-bold">{formatRupiah(minPrice)}</p>
          </div>
          <button className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-semibold rounded-lg hover:scale-105 transition-all shadow-md shadow-purple-500/20">
            Beli Tiket
          </button>
        </div>
      </div>
    </div>
  );
}
