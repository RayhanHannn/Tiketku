import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, Filter, Calendar, MapPin, ChevronDown, Star, X } from 'lucide-react';
import { formatRupiah, formatDate } from '../../utils/format';

interface EventsPageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

export default function EventsPage({ onNavigate }: EventsPageProps) {
  const { events } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('date-asc');
  const [showFilter, setShowFilter] = useState(false);

  const categories = ['', ...new Set(events.map(e => e.category))];

  const filtered = events
    .filter(e => {
      const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.location.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = !category || e.category === category;
      return matchSearch && matchCat;
    })
    .sort((a, b) => {
      if (sort === 'date-asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sort === 'date-desc') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sort === 'price-asc') {
        const minA = Math.min(...a.ticketTypes.map(t => t.price));
        const minB = Math.min(...b.ticketTypes.map(t => t.price));
        return minA - minB;
      }
      if (sort === 'price-desc') {
        const minA = Math.min(...a.ticketTypes.map(t => t.price));
        const minB = Math.min(...b.ticketTypes.map(t => t.price));
        return minB - minA;
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 pt-20 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/50 to-slate-900/50 border-b border-purple-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-bold text-white mb-2">Semua Event</h1>
          <p className="text-gray-400">Temukan dan pesan tiket event favoritmu</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari event, lokasi, atau deskripsi..."
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-purple-500/30"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-4 py-3 bg-slate-800 border border-slate-700 hover:border-purple-500 text-gray-300 rounded-xl transition-all"
          >
            <Filter className="w-4 h-4" />
            Filter
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilter ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Filter Panel */}
        {showFilter && (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-300 text-sm font-medium mb-2 block">Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat || 'all'}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        category === cat
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                      }`}
                    >
                      {cat || 'Semua'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-gray-300 text-sm font-medium mb-2 block">Urutkan</label>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 text-gray-300 rounded-lg outline-none focus:border-purple-500"
                >
                  <option value="date-asc">Tanggal Terdekat</option>
                  <option value="date-desc">Tanggal Terjauh</option>
                  <option value="price-asc">Harga Terendah</option>
                  <option value="price-desc">Harga Tertinggi</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-400 text-sm">
            Menampilkan <span className="text-white font-semibold">{filtered.length}</span> event
          </p>
          {(search || category) && (
            <button
              onClick={() => { setSearch(''); setCategory(''); }}
              className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Hapus filter
            </button>
          )}
        </div>

        {/* Events Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-400 text-lg">Tidak ada event ditemukan</p>
            <p className="text-gray-600 text-sm mt-1">Coba ubah kata kunci pencarian atau filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(event => {
              const minPrice = Math.min(...event.ticketTypes.map(t => t.price));
              const availability = event.totalCapacity > 0
                ? Math.round(((event.totalCapacity - event.soldTickets) / event.totalCapacity) * 100)
                : 0;

              return (
                <div
                  key={event.id}
                  onClick={() => onNavigate('event-detail', event.id)}
                  className="group cursor-pointer bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    {event.featured && (
                      <div className="absolute top-3 left-3 flex items-center gap-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        <Star className="w-3 h-3" /> Unggulan
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-lg">
                      {event.category}
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        availability > 30 ? 'bg-green-500/80 text-white' :
                        availability > 10 ? 'bg-amber-500/80 text-white' :
                        'bg-red-500/80 text-white'
                      }`}>
                        {availability > 0 ? `${availability}% tersedia` : 'HABIS'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-white font-bold text-base mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-3">{event.description}</p>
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
                      <button className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-semibold rounded-lg hover:scale-105 transition-all">
                        Beli Tiket
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
