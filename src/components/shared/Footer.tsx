import { Ticket, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  const socialLabels = ['IG', 'TW', 'YT', 'FB'];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-purple-800/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-white font-black text-xl">Event</span>
                <span className="text-purple-400 font-black text-xl">Ku</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Platform tiket event terpercaya di Indonesia. Temukan dan beli tiket event favoritmu dengan mudah, aman, dan cepat.
            </p>
            <div className="flex gap-3">
              {socialLabels.map((label) => (
                <button key={label} className="w-8 h-8 bg-white/10 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                  <span className="text-gray-400 hover:text-white text-xs font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Menu</h3>
            <ul className="space-y-2">
              {[
                { label: 'Beranda', page: 'home' },
                { label: 'Semua Event', page: 'events' },
                { label: 'Tiket Saya', page: 'my-tickets' },
                { label: 'Tentang Kami', page: 'home' },
              ].map(item => (
                <li key={item.page + item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-gray-400 hover:text-purple-400 text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kategori</h3>
            <ul className="space-y-2">
              {['Musik', 'Teknologi', 'Budaya', 'Olahraga', 'Bisnis', 'Edukasi'].map(cat => (
                <li key={cat}>
                  <button className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                support@eventku.com
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-purple-400 flex-shrink-0" />
                0800-EVENTKU
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                Jl. Sudirman No. 1, Jakarta Pusat, DKI Jakarta
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-purple-800/30 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-gray-500 text-sm">© 2025 EventKu. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Sistem Informasi Penjualan Tiket Event Online</p>
        </div>
      </div>
    </footer>
  );
}
