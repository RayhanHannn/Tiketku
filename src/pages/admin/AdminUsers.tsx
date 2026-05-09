import { useState } from 'react';
import { useStore, User } from '../../store/useStore';
import { Search, Plus, Edit, Trash2, X, Shield, UserIcon } from 'lucide-react';
import { formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const { users, orders, addUser, updateUser, deleteUser } = useStore();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', role: 'user' as 'admin' | 'user', password: '',
  });

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setForm({ name: '', email: '', phone: '', role: 'user', password: '' });
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (user: User) => {
    setForm({ name: user.name, email: user.email, phone: user.phone || '', role: user.role, password: '' });
    setEditingId(user.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      toast.error('Nama dan email wajib diisi');
      return;
    }
    if (!editingId && !form.password) {
      toast.error('Password wajib diisi untuk user baru');
      return;
    }

    if (editingId) {
      updateUser(editingId, { name: form.name, email: form.email, phone: form.phone, role: form.role });
      toast.success('User berhasil diperbarui!');
    } else {
      addUser({ name: form.name, email: form.email, phone: form.phone, role: form.role, password: form.password });
      toast.success('User berhasil ditambahkan!');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user?.role === 'admin') {
      toast.error('Tidak dapat menghapus akun admin!');
      setDeleteConfirm(null);
      return;
    }
    deleteUser(id);
    setDeleteConfirm(null);
    toast.success('User berhasil dihapus');
  };

  const getUserOrderCount = (userId: string) => orders.filter(o => o.userId === userId).length;

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Kelola Pengguna</h1>
            <p className="text-gray-400 text-sm mt-1">{users.length} pengguna terdaftar</p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            Tambah User
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total User', value: users.length, color: 'text-purple-400' },
            { label: 'Admin', value: users.filter(u => u.role === 'admin').length, color: 'text-blue-400' },
            { label: 'User Aktif', value: users.filter(u => u.role === 'user').length, color: 'text-green-400' },
            { label: 'Punya Pesanan', value: new Set(orders.map(o => o.userId)).size, color: 'text-pink-400' },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800 border border-slate-700 rounded-2xl p-4 text-center">
              <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari pengguna berdasarkan nama atau email..."
            className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
          />
        </div>

        {/* Users Table */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left px-6 py-4 text-gray-400 text-sm font-medium">Pengguna</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium">Role</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden md:table-cell">Pesanan</th>
                  <th className="text-left px-4 py-4 text-gray-400 text-sm font-medium hidden lg:table-cell">Bergabung</th>
                  <th className="text-right px-6 py-4 text-gray-400 text-sm font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filtered.map(user => (
                  <tr key={user.id} className="hover:bg-slate-700/30 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${
                          user.role === 'admin' ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                        }`}>
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">{user.name}</p>
                          <p className="text-gray-400 text-xs">{user.email}</p>
                          {user.phone && <p className="text-gray-500 text-xs">{user.phone}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                        user.role === 'admin'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {user.role === 'admin' ? <Shield className="w-3 h-3" /> : <UserIcon className="w-3 h-3" />}
                        {user.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <p className="text-white text-sm">{getUserOrderCount(user.id)} pesanan</p>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <p className="text-gray-400 text-sm">{formatDateTime(user.createdAt)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(user)}
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(user.id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                          disabled={user.role === 'admin'}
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
        </div>
      </div>

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-red-500/30 rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-white font-bold text-lg mb-2">Hapus User?</h3>
            <p className="text-gray-400 text-sm mb-6">Akun pengguna ini akan dihapus permanen.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-xl">Batal</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl">Hapus</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-white font-bold">{editingId ? 'Edit Pengguna' : 'Tambah Pengguna'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-gray-300 text-sm mb-1.5">Nama Lengkap *</label>
                <input
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Nama lengkap"
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm mb-1.5">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="email@example.com"
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm mb-1.5">No. HP</label>
                <input
                  value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="08xxxxxxxxxx"
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm mb-1.5">Role</label>
                <select
                  value={form.role}
                  onChange={e => setForm(p => ({ ...p, role: e.target.value as 'admin' | 'user' }))}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white outline-none"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {!editingId && (
                <div>
                  <label className="block text-gray-300 text-sm mb-1.5">Password *</label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                    placeholder="Minimal 6 karakter"
                    className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 outline-none"
                  />
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-700 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-xl">Batal</button>
              <button onClick={handleSave} className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl">
                {editingId ? 'Simpan' : 'Tambah User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
