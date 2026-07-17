import { create } from 'zustand';
import { CartItem } from './cartStore';

export type DeliveryStatus = 'Preparing' | 'Cooking' | 'Packed' | 'Picked Up' | 'Near You' | 'Delivered';

export interface OrderRider {
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  vehicle: string;
}

export interface ActiveOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  status: DeliveryStatus;
  timestamp: string;
  deliveryAddress: string;
  paymentMethod: string;
  rider: OrderRider | null;
  eta: number; // minutes remaining
}

interface OrderState {
  activeOrder: ActiveOrder | null;
  pastOrders: ActiveOrder[];
  placeOrder: (items: CartItem[], total: number, subtotal: number, address: string, paymentMethod: string) => void;
  updateOrderStatus: (status: DeliveryStatus) => void;
  advanceStatus: () => void;
  cancelActiveOrder: () => void;
}

const mockRider: OrderRider = {
  name: 'Marcus Vance',
  phone: '+1 (555) 789-2244',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop',
  rating: 4.9,
  vehicle: 'Veloce Neo-Electric Scooter (Orange #88)'
};

export const useOrderStore = create<OrderState>((set, get) => ({
  activeOrder: null,
  pastOrders: [
    {
      id: 'ord-9821',
      items: [
        {
          id: 'food-2',
          name: 'Smoked Salmon Carpaccio',
          price: 24.50,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=256&auto=format&fit=crop',
          restaurantId: 'rest-1',
          restaurantName: 'Gourmet Truffle Bistro'
        }
      ],
      subtotal: 24.50,
      total: 29.50,
      status: 'Delivered',
      timestamp: '2026-07-11 12:15',
      deliveryAddress: '742 Evergreen Terrace, Cyber City, CC 90210',
      paymentMethod: 'Jono Wallet',
      rider: mockRider,
      eta: 0
    }
  ],

  placeOrder: (items, total, subtotal, address, paymentMethod) => {
    const newOrder: ActiveOrder = {
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      items,
      subtotal,
      total,
      status: 'Preparing',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      deliveryAddress: address,
      paymentMethod,
      rider: null, // assigned when picked up
      eta: 25
    };
    set({ activeOrder: newOrder });
  },

  updateOrderStatus: (status) => set((state) => {
    if (!state.activeOrder) return {};
    let rider = state.activeOrder.rider;
    let eta = state.activeOrder.eta;

    // Assign rider when cooking starts or food is packed
    if ((status === 'Cooking' || status === 'Packed' || status === 'Picked Up') && !rider) {
      rider = mockRider;
    }

    if (status === 'Preparing') eta = 25;
    else if (status === 'Cooking') eta = 20;
    else if (status === 'Packed') eta = 15;
    else if (status === 'Picked Up') eta = 10;
    else if (status === 'Near You') eta = 3;
    else if (status === 'Delivered') eta = 0;

    const updatedOrder = {
      ...state.activeOrder,
      status,
      rider,
      eta
    };

    const pastOrders = [...state.pastOrders];
    if (status === 'Delivered') {
      pastOrders.unshift(updatedOrder);
    }

    return {
      activeOrder: status === 'Delivered' ? null : updatedOrder,
      pastOrders
    };
  }),

  advanceStatus: () => {
    const { activeOrder } = get();
    if (!activeOrder) return;
    const statuses: DeliveryStatus[] = ['Preparing', 'Cooking', 'Packed', 'Picked Up', 'Near You', 'Delivered'];
    const currentIndex = statuses.indexOf(activeOrder.status);
    if (currentIndex < statuses.length - 1) {
      get().updateOrderStatus(statuses[currentIndex + 1]);
    }
  },

  cancelActiveOrder: () => set({ activeOrder: null })
}));
