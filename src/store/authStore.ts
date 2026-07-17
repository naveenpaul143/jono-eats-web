import { create } from 'zustand';

export interface UserAddress {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  address: string;
  isDefault?: boolean;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  walletBalance: number;
  transactions: WalletTransaction[];
  addresses: UserAddress[];
}

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string) => void;
  logout: () => void;
  addWalletFunds: (amount: number) => void;
  deductWalletFunds: (amount: number) => boolean;
  addAddress: (address: Omit<UserAddress, 'id'>) => void;
  setDefaultAddress: (id: string) => void;
}

const initialUser: UserProfile = {
  name: 'Alex Mercer',
  email: 'alex.mercer@jono.io',
  phone: '+1 (555) 321-9876',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  walletBalance: 120.50,
  transactions: [
    {
      id: 'tx-1',
      type: 'credit',
      amount: 150.00,
      description: 'Initial Wallet Top Up',
      date: '2026-07-10 14:32'
    },
    {
      id: 'tx-2',
      type: 'debit',
      amount: 29.50,
      description: 'Order from Gourmet Truffle Bistro',
      date: '2026-07-11 12:15'
    }
  ],
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      address: '742 Evergreen Terrace, Cyber City, CC 90210',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Work',
      address: 'Suite 404, Tech Plaza tower, Neo Metropolis',
      isDefault: false
    }
  ]
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initialUser,
  isAuthenticated: true, // Auto-login for seamless demo
  login: (email, name = 'Alex Mercer') => set({
    user: {
      ...initialUser,
      email,
      name,
    },
    isAuthenticated: true
  }),
  logout: () => set({ user: null, isAuthenticated: false }),
  addWalletFunds: (amount) => set((state) => {
    if (!state.user) return {};
    const newTx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'credit',
      amount,
      description: 'Wallet Top Up',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    return {
      user: {
        ...state.user,
        walletBalance: state.user.walletBalance + amount,
        transactions: [newTx, ...state.user.transactions]
      }
    };
  }),
  deductWalletFunds: (amount) => {
    const { user } = get();
    if (!user || user.walletBalance < amount) return false;
    set((state) => {
      if (!state.user) return {};
      const newTx: WalletTransaction = {
        id: `tx-${Date.now()}`,
        type: 'debit',
        amount,
        description: 'Food Order Payment',
        date: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      return {
        user: {
          ...state.user,
          walletBalance: state.user.walletBalance - amount,
          transactions: [newTx, ...state.user.transactions]
        }
      };
    });
    return true;
  },
  addAddress: (address) => set((state) => {
    if (!state.user) return {};
    const newAddr: UserAddress = {
      ...address,
      id: `addr-${Date.now()}`,
      isDefault: state.user.addresses.length === 0 ? true : false
    };
    return {
      user: {
        ...state.user,
        addresses: [...state.user.addresses, newAddr]
      }
    };
  }),
  setDefaultAddress: (id) => set((state) => {
    if (!state.user) return {};
    return {
      user: {
        ...state.user,
        addresses: state.user.addresses.map((a) => ({
          ...a,
          isDefault: a.id === id
        }))
      }
    };
  })
}));
