import { useState } from 'react';
import { useStore, Event, TicketType } from '../../store/useStore';
import { Plus, Edit, Trash2, Search, Eye, Calendar, X, CheckCircle } from 'lucide-react';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

interface AdminEventsProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const emptyTicketType = (): Omit<TicketType, 'id'> => ({
  name: '',
  price: 0,
  quantity: 100,
  sold: 0,
  description: '',
  benefits: [''],
});

const emptyForm = {
  title: '',
  description: '',
  category: 'Musik',
  date: '',
  time: '',
  endTime: '',
  location: '',
  address: '',
  image: '/images/event1.jpg',
  organizer: '',
  status: 'upcoming' as Event['status'],
  featured: false,
  totalCapacity: 0,
  tags: [] as string[],
  tagInput: '',
  ticketTypes: [{ ...emptyTicketType(), id: `tt-${Date.now()}` }] as TicketType[],
};

export default function AdminEvents({ onNavigate }: AdminEventsProps) {
  const { events, addEvent, updateEvent, deleteEvent } = useStore();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.location.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (event: Event) => {
    setForm({
      ...emptyForm,
      ...event,
      endTime: event.endTime || '',
      tagInput: '',
      ticketTypes: event.ticketTypes,
    });
    setEditingId(event.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.title || !form.date || !form.location || !form.organizer) {
      toast.error('Mohon lengkapi semua field wajib');
      return;
    }
    if (form.ticketTypes.some(t => !t.name || t.price < 0)) {
      toast.error('Mohon lengkapi data tiket dengan benar');
      return;
    }

    const totalCap = form.ticketTypes.reduce((sum, t) => sum + t.quantity, 0);
    const eventData = {
      title: form.title,
      description: form.description,
      category: form.category,
      date: form.date,
      time: form.time,
      endTime: form.endTime,
      location: form.location,
      address: form.address,
      image: form.image,
      organizer: form.organizer,
      status: form.status,
      featured: form.featured,
      totalCapacity: totalCap,
      tags: form.tags,
      ticketTypes: form.ticketTypes,
    };

    if (editingId) {
      updateEvent(editingId, eventData);
      toast.success('Event berhasil diperbarui!');
    } else {
      addEvent(eventData);
      toast.success('Event berhasil ditambahkan!');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    deleteEvent(id);
    setDeleteConfirm(null);
    toast.success('Event berhasil dihapus');
  };

  const updateTicket = (index: number, field: keyof TicketType, value: unknown) => {
    const updated = [...form.ticketTypes];
    updated[index] = { ...updated[index], [field]: value };
    setForm(prev => ({ ...prev, ticketTypes: updated }));
  };

  const addTicketType = () => {
    setForm(prev => ({
      ...prev,
      ticketTypes: [...prev.ticketTypes, { ...emptyTicketType(), id: `tt-${Date.now()}` }],
    }));
  };

  const removeTicketType = (index: number) => {
    if (form.ticketTypes.length <= 1) return;
    setForm(prev => ({ ...prev, ticketTypes: prev.ticketTypes.filter((_, i) => i !== index) }));
  };

  const addTag = () => {
    if (form.tagInput && !form.tags.includes(form.tagInput.toLowerCase())) {
      setForm(prev => ({ ...prev, tags: [...prev.tags, prev.tagInput.toLowerCase()], tagInput: '' }));
    }
  };

  const removeTag = (tag: string) => {
    setForm(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
  };

  const categories = ['Musik', 'Teknologi', 'Budaya', 'Olahraga', 'Bisnis', 'Edukasi', 'Hiburan', 'Lainnya'];
  const images = ['/images/event1.jpg', '/images/event2.jpg', '/images/event3.jpg', '/images/event4.jpg'];

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Kelola Event</h1>
            <p className="text-gray-400 text-sm mt-1">{events.length} event terdaftar</p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl shadow-lg transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            Tambah Event
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari event..."
            className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
          />
        </div>

        {/* Events Table */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/80">
                  <th className="text-left px-6 py-4 text-gray-400 text-sm font-medium">Event</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden md:table-cell">Kategori</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden md:table-cell">Tanggal</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden lg:table-cell">Tiket</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium">Status</th>
                  <th className="text-right px-6 py-4 text-gray-400 text-sm font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filtered.map(event => (
                  <tr key={event.id} className="hover:bg-slate-700/30 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={event.image} alt={event.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                        <div>
                          <p className="text-white font-medium text-sm line-clamp-1">{event.title}</p>
                          <p className="text-gray-500 text-xs">{event.organizer}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-lg">{event.category}</span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                        <Calendar className="w-3.5 h-3.5 text-purple-400" />
                        {formatDate(event.date)}
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="text-sm">
                        <p className="text-white">{event.soldTickets}/{event.totalCapacity}</p>
                        <div className="w-20 bg-slate-700 rounded-full h-1 mt-1">
                          <div
                            className="h-1 bg-purple-500 rounded-full"
                            style={{ width: `${event.totalCapacity > 0 ? (event.soldTickets / event.totalCapacity) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs px-2 py-1 rounded-lg font-medium ${
                        event.status === 'upcoming' ? 'bg-green-500/20 text-green-400' :
                        event.status === 'ongoing' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {event.status === 'upcoming' ? 'Mendatang' :
                         event.status === 'ongoing' ? 'Berlangsung' : 'Selesai'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onNavigate('event-detail', event.id)}
                          className="p-2 text-gray-400 hover:text-white hover:bg-slate-600 rounded-lg transition-all"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEdit(event)}
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(event.id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Calendar className="w-12 h-12 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-400">Tidak ada event ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-red-500/30 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-white font-bold text-lg mb-2">Hapus Event?</h3>
            <p className="text-gray-400 text-sm mb-6">Event yang dihapus tidak dapat dikembalikan. Semua data terkait akan hilang.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-xl transition-all"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-2xl w-full my-8">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-white font-bold text-lg">{editingId ? 'Edit Event' : 'Tambah Event Baru'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-gray-300 text-sm mb-1.5">Judul Event *</label>
                  <input
                    value={form.title}
                    onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                    placeholder="Nama event..."
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Kategori *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Penyelenggara *</label>
                  <input
                    value={form.organizer}
                    onChange={e => setForm(p => ({ ...p, organizer: e.target.value }))}
                    placeholder="Nama penyelenggara"
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Tanggal *</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">Mulai</label>
                    <input
                      type="time"
                      value={form.time}
                      onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">Selesai</label>
                    <input
                      type="time"
                      value={form.endTime}
                      onChange={e => setForm(p => ({ ...p, endTime: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Venue *</label>
                  <input
                    value={form.location}
                    onChange={e => setForm(p => ({ ...p, location: e.target.value }))}
                    placeholder="Nama venue"
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-gray-300 text-sm mb-1.5">Alamat Lengkap</label>
                  <input
                    value={form.address}
                    onChange={e => setForm(p => ({ ...p, address: e.target.value }))}
                    placeholder="Alamat lengkap venue"
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-gray-300 text-sm mb-1.5">Deskripsi</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                    rows={3}
                    placeholder="Deskripsi event..."
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none resize-none"
                  />
                </div>
              </div>

              {/* Image & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Gambar Event</label>
                  <div className="flex gap-2 flex-wrap">
                    {images.map(img => (
                      <button
                        key={img}
                        onClick={() => setForm(p => ({ ...p, image: img }))}
                        className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${form.image === img ? 'border-purple-500' : 'border-slate-600'}`}
                      >
                        <img src={img} className="w-full h-full object-cover" />
                        {form.image === img && (
                          <div className="absolute inset-0 bg-purple-500/30 flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">Status</label>
                    <select
                      value={form.status}
                      onChange={e => setForm(p => ({ ...p, status: e.target.value as any }))}
                      className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                    >
                      <option value="upcoming">Mendatang</option>
                      <option value="ongoing">Sedang Berlangsung</option>
                      <option value="completed">Selesai</option>
                      <option value="cancelled">Dibatalkan</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => setForm(p => ({ ...p, featured: !p.featured }))}
                      className={`w-10 h-6 rounded-full transition-colors ${form.featured ? 'bg-purple-600' : 'bg-slate-600'} relative`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${form.featured ? 'left-5' : 'left-1'}`} />
                    </div>
                    <span className="text-gray-300 text-sm">Event Unggulan</span>
                  </label>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-gray-300 text-sm mb-1.5">Tags</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {form.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-lg">
                      #{tag}
                      <button onClick={() => removeTag(tag)}><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={form.tagInput}
                    onChange={e => setForm(p => ({ ...p, tagInput: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Tambah tag..."
                    className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none text-sm"
                  />
                  <button onClick={addTag} className="px-3 py-2 bg-purple-600 text-white rounded-xl text-sm">+</button>
                </div>
              </div>

              {/* Ticket Types */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-gray-300 text-sm font-medium">Jenis Tiket *</label>
                  <button onClick={addTicketType} className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm">
                    <Plus className="w-4 h-4" /> Tambah
                  </button>
                </div>
                <div className="space-y-4">
                  {form.ticketTypes.map((ticket, idx) => (
                    <div key={ticket.id} className="bg-slate-700/50 border border-slate-600 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-400 text-sm font-medium">Tiket #{idx + 1}</span>
                        {form.ticketTypes.length > 1 && (
                          <button onClick={() => removeTicketType(idx)} className="text-red-400 hover:text-red-300">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-gray-400 text-xs mb-1 block">Nama Tiket *</label>
                          <input
                            value={ticket.name}
                            onChange={e => updateTicket(idx, 'name', e.target.value)}
                            placeholder="cth. VIP Pass"
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-lg text-white placeholder-gray-500 outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-gray-400 text-xs mb-1 block">Harga (Rp) *</label>
                          <input
                            type="number"
                            value={ticket.price}
                            onChange={e => updateTicket(idx, 'price', Number(e.target.value))}
                            placeholder="0"
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-lg text-white placeholder-gray-500 outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-gray-400 text-xs mb-1 block">Kuota</label>
                          <input
                            type="number"
                            value={ticket.quantity}
                            onChange={e => updateTicket(idx, 'quantity', Number(e.target.value))}
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-lg text-white outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-gray-400 text-xs mb-1 block">Deskripsi</label>
                          <input
                            value={ticket.description}
                            onChange={e => updateTicket(idx, 'description', e.target.value)}
                            placeholder="Deskripsi singkat"
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-lg text-white placeholder-gray-500 outline-none text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-700 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-xl transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl shadow-lg transition-all"
              >
                {editingId ? 'Simpan Perubahan' : 'Tambah Event'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
