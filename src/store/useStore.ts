import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  endTime?: string;
  location: string;
  address: string;
  image: string;
  organizer: string;
  ticketTypes: TicketType[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  featured: boolean;
  totalCapacity: number;
  soldTickets: number;
  createdAt: string;
  tags: string[];
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sold: number;
  description: string;
  benefits: string[];
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  ticketTypeId: string;
  ticketTypeName: string;
  ticketPrice: number;
  quantity: number;
  totalAmount: number;
  status: 'pending' | 'paid' | 'confirmed' | 'cancelled';
  paymentMethod?: string;
  paymentProof?: string;
  eTicketCode?: string;
  createdAt: string;
  paidAt?: string;
  confirmedAt?: string;
}

interface AppState {
  currentUser: User | null;
  users: User[];
  events: Event[];
  orders: Order[];
  
  // Auth
  login: (email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  register: (data: { name: string; email: string; password: string; phone: string }) => { success: boolean; message: string };
  
  // Events CRUD (Admin)
  addEvent: (event: Omit<Event, 'id' | 'createdAt' | 'soldTickets'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  
  // Orders
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'eTicketCode'>) => { success: boolean; orderId: string };
  updateOrderPayment: (orderId: string, paymentMethod: string, paymentProof: string) => void;
  confirmOrder: (orderId: string) => void;
  cancelOrder: (orderId: string) => void;
  
  // Users CRUD (Admin)
  addUser: (user: Omit<User, 'id' | 'createdAt'> & { password: string }) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

// Seeded Data
const adminUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Administrator',
    email: 'admin@eventku.com',
    role: 'admin',
    phone: '08123456789',
    createdAt: '2024-01-01T00:00:00Z',
  }
];

const regularUsers: User[] = [
  {
    id: 'user-1',
    name: 'Budi Santoso',
    email: 'budi@example.com',
    role: 'user',
    phone: '081234567890',
    createdAt: '2024-03-15T10:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Siti Rahayu',
    email: 'siti@example.com',
    role: 'user',
    phone: '082345678901',
    createdAt: '2024-03-20T10:00:00Z',
  }
];

const seedPasswords: Record<string, string> = {
  'admin@eventku.com': 'admin123',
  'budi@example.com': 'user123',
  'siti@example.com': 'user123',
};

const seedEvents: Event[] = [
  {
    id: 'evt-1',
    title: 'Java Jazz Festival 2025',
    description: 'Festival musik jazz terbesar di Asia Tenggara yang menghadirkan musisi jazz ternama dari dalam dan luar negeri. Nikmati pengalaman musik yang tak terlupakan di bawah bintang-bintang malam Jakarta.',
    category: 'Musik',
    date: '2025-03-15',
    time: '16:00',
    endTime: '23:00',
    location: 'Jakarta Convention Center',
    address: 'Jl. Gatot Subroto, Senayan, Jakarta Pusat 10270',
    image: '/images/event1.jpg',
    organizer: 'Java Festival Production',
    ticketTypes: [
      { id: 'tt-1a', name: 'Festival Pass', price: 350000, quantity: 1000, sold: 780, description: 'Akses ke semua panggung', benefits: ['Akses semua panggung', 'Souvenir kit', 'Free parking'] },
      { id: 'tt-1b', name: 'VIP Pass', price: 750000, quantity: 200, sold: 150, description: 'Area VIP eksklusif', benefits: ['Akses area VIP', 'Lounge khusus', 'Meet & greet', 'Souvenir premium'] },
      { id: 'tt-1c', name: 'VVIP Pass', price: 1500000, quantity: 50, sold: 35, description: 'Pengalaman terlengkap', benefits: ['Semua fasilitas VIP', 'Backstage access', 'Dinner eksklusif', 'Gift eksklusif'] },
    ],
    status: 'upcoming',
    featured: true,
    totalCapacity: 1250,
    soldTickets: 965,
    createdAt: '2024-12-01T00:00:00Z',
    tags: ['jazz', 'musik', 'festival', 'jakarta'],
  },
  {
    id: 'evt-2',
    title: 'Tech Summit Indonesia 2025',
    description: 'Konferensi teknologi terdepan yang menghadirkan para inovator, entrepreneur, dan pemimpin industri teknologi. Pelajari tren terbaru AI, blockchain, dan digital transformation untuk masa depan Indonesia.',
    category: 'Teknologi',
    date: '2025-04-20',
    time: '08:00',
    endTime: '17:00',
    location: 'Bali Nusa Dua Convention Center',
    address: 'Kawasan ITDC Nusa Dua, Bali 80363',
    image: '/images/event2.jpg',
    organizer: 'TechID Foundation',
    ticketTypes: [
      { id: 'tt-2a', name: 'General Admission', price: 500000, quantity: 500, sold: 320, description: 'Akses konferensi penuh', benefits: ['Akses semua sesi', 'Lunch & coffee break', 'Sertifikat digital'] },
      { id: 'tt-2b', name: 'Professional', price: 1200000, quantity: 150, sold: 89, description: 'Termasuk workshop', benefits: ['Semua fasilitas GA', 'Workshop eksklusif', 'Networking dinner', 'Akses rekaman'] },
    ],
    status: 'upcoming',
    featured: true,
    totalCapacity: 650,
    soldTickets: 409,
    createdAt: '2024-12-15T00:00:00Z',
    tags: ['teknologi', 'ai', 'konferensi', 'bali'],
  },
  {
    id: 'evt-3',
    title: 'Festival Budaya Nusantara 2025',
    description: 'Merayakan keindahan dan keragaman budaya Indonesia melalui pertunjukan seni tari, musik tradisional, pameran batik, kuliner nusantara, dan berbagai workshop budaya yang menarik.',
    category: 'Budaya',
    date: '2025-05-10',
    time: '10:00',
    endTime: '22:00',
    location: 'Taman Ismail Marzuki',
    address: 'Jl. Cikini Raya No.73, Jakarta Pusat 10330',
    image: '/images/event3.jpg',
    organizer: 'Kementerian Pariwisata',
    ticketTypes: [
      { id: 'tt-3a', name: 'Tiket Harian', price: 75000, quantity: 2000, sold: 1250, description: 'Akses satu hari penuh', benefits: ['Akses semua area', 'Satu voucher kuliner'] },
      { id: 'tt-3b', name: 'Tiket Family', price: 250000, quantity: 500, sold: 280, description: 'Paket keluarga (4 orang)', benefits: ['4 akses harian', '4 voucher kuliner', 'Workshop batik gratis'] },
    ],
    status: 'upcoming',
    featured: false,
    totalCapacity: 2500,
    soldTickets: 1530,
    createdAt: '2025-01-10T00:00:00Z',
    tags: ['budaya', 'seni', 'tradisional', 'nusantara'],
  },
  {
    id: 'evt-4',
    title: 'Liga Futsal Championship 2025',
    description: 'Kompetisi futsal paling bergengsi di Indonesia yang menghadirkan tim-tim terbaik dari seluruh penjuru tanah air. Saksikan aksi luar biasa para pemain profesional dalam pertandingan yang menegangkan.',
    category: 'Olahraga',
    date: '2025-06-01',
    time: '13:00',
    endTime: '21:00',
    location: 'GOR Istora Senayan',
    address: 'Jl. Pintu VI GBK, Senayan, Jakarta Pusat',
    image: '/images/event4.jpg',
    organizer: 'PSSI & Liga Futsal Indonesia',
    ticketTypes: [
      { id: 'tt-4a', name: 'Tribun Umum', price: 50000, quantity: 3000, sold: 2100, description: 'Kursi tribune biasa', benefits: ['Akses tribun umum', 'Free poster'] },
      { id: 'tt-4b', name: 'Tribun VIP', price: 150000, quantity: 500, sold: 380, description: 'Kursi VIP nyaman', benefits: ['Kursi VIP bernomor', 'Akses lounge', 'Snack & minuman'] },
    ],
    status: 'upcoming',
    featured: true,
    totalCapacity: 3500,
    soldTickets: 2480,
    createdAt: '2025-01-20T00:00:00Z',
    tags: ['futsal', 'olahraga', 'championship', 'jakarta'],
  },
];

const seedOrders: Order[] = [
  {
    id: 'ord-1',
    userId: 'user-1',
    userName: 'Budi Santoso',
    userEmail: 'budi@example.com',
    userPhone: '081234567890',
    eventId: 'evt-1',
    eventTitle: 'Java Jazz Festival 2025',
    eventDate: '2025-03-15',
    eventTime: '16:00',
    eventLocation: 'Jakarta Convention Center',
    ticketTypeId: 'tt-1a',
    ticketTypeName: 'Festival Pass',
    ticketPrice: 350000,
    quantity: 2,
    totalAmount: 700000,
    status: 'confirmed',
    paymentMethod: 'Transfer Bank BCA',
    eTicketCode: 'EVT-JJF-2025-001',
    createdAt: '2025-01-15T10:00:00Z',
    paidAt: '2025-01-15T11:00:00Z',
    confirmedAt: '2025-01-15T14:00:00Z',
  },
  {
    id: 'ord-2',
    userId: 'user-1',
    userName: 'Budi Santoso',
    userEmail: 'budi@example.com',
    userPhone: '081234567890',
    eventId: 'evt-2',
    eventTitle: 'Tech Summit Indonesia 2025',
    eventDate: '2025-04-20',
    eventTime: '08:00',
    eventLocation: 'Bali Nusa Dua Convention Center',
    ticketTypeId: 'tt-2a',
    ticketTypeName: 'General Admission',
    ticketPrice: 500000,
    quantity: 1,
    totalAmount: 500000,
    status: 'paid',
    paymentMethod: 'Transfer Bank Mandiri',
    createdAt: '2025-01-20T10:00:00Z',
    paidAt: '2025-01-20T12:00:00Z',
  },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: [...adminUsers, ...regularUsers],
      events: seedEvents,
      orders: seedOrders,

      login: (email, password) => {
        const storedPasswords = (get() as any)._passwords || seedPasswords;
        const storedPass = storedPasswords[email];
        
        if (!storedPass) {
          return { success: false, message: 'Email tidak ditemukan' };
        }
        if (storedPass !== password) {
          return { success: false, message: 'Password salah' };
        }
        
        const user = get().users.find(u => u.email === email);
        if (!user) return { success: false, message: 'Akun tidak ditemukan' };
        
        set({ currentUser: user });
        return { success: true, message: 'Login berhasil' };
      },

      logout: () => set({ currentUser: null }),

      register: (data) => {
        const existing = get().users.find(u => u.email === data.email);
        if (existing) return { success: false, message: 'Email sudah terdaftar' };
        
        const newUser: User = {
          id: `user-${Date.now()}`,
          name: data.name,
          email: data.email,
          role: 'user',
          phone: data.phone,
          createdAt: new Date().toISOString(),
        };
        
        const currentPasswords = (get() as any)._passwords || { ...seedPasswords };
        set((state: any) => ({
          users: [...state.users, newUser],
          _passwords: { ...currentPasswords, [data.email]: data.password },
        }));
        
        return { success: true, message: 'Registrasi berhasil' };
      },

      addEvent: (eventData) => {
        const newEvent: Event = {
          ...eventData,
          id: `evt-${Date.now()}`,
          soldTickets: 0,
          createdAt: new Date().toISOString(),
        };
        set(state => ({ events: [...state.events, newEvent] }));
      },

      updateEvent: (id, eventData) => {
        set(state => ({
          events: state.events.map(e => e.id === id ? { ...e, ...eventData } : e),
        }));
      },

      deleteEvent: (id) => {
        set(state => ({ events: state.events.filter(e => e.id !== id) }));
      },

      createOrder: (orderData) => {
        const orderId = `ord-${Date.now()}`;
        const eTicketCode = `EVT-${Date.now().toString(36).toUpperCase()}`;
        const newOrder: Order = {
          ...orderData,
          id: orderId,
          eTicketCode,
          createdAt: new Date().toISOString(),
        };
        set(state => ({ orders: [...state.orders, newOrder] }));
        return { success: true, orderId };
      },

      updateOrderPayment: (orderId, paymentMethod, paymentProof) => {
        set(state => ({
          orders: state.orders.map(o =>
            o.id === orderId
              ? { ...o, status: 'paid', paymentMethod, paymentProof, paidAt: new Date().toISOString() }
              : o
          ),
        }));
      },

      confirmOrder: (orderId) => {
        const order = get().orders.find(o => o.id === orderId);
        if (!order) return;
        
        set(state => ({
          orders: state.orders.map(o =>
            o.id === orderId
              ? { ...o, status: 'confirmed', confirmedAt: new Date().toISOString() }
              : o
          ),
          events: state.events.map(e =>
            e.id === order.eventId
              ? { ...e, soldTickets: e.soldTickets + order.quantity }
              : e
          ),
        }));
      },

      cancelOrder: (orderId) => {
        set(state => ({
          orders: state.orders.map(o =>
            o.id === orderId ? { ...o, status: 'cancelled' } : o
          ),
        }));
      },

      addUser: (userData) => {
        const { password, ...userInfo } = userData;
        const newUser: User = {
          ...userInfo,
          id: `user-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const currentPasswords = (get() as any)._passwords || { ...seedPasswords };
        set((state: any) => ({
          users: [...state.users, newUser],
          _passwords: { ...currentPasswords, [newUser.email]: password },
        }));
      },

      updateUser: (id, userData) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, ...userData } : u),
        }));
      },

      deleteUser: (id) => {
        set(state => ({ users: state.users.filter(u => u.id !== id) }));
      },
    }),
    {
      name: 'eventku-storage',
    }
  )
);
