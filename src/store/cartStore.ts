import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
  customization?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  description: string;
  minSpend: number;
}

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  appliedCoupon: Coupon | null;
  couponError: string | null;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getCartSubtotal: () => number;
  getCartDiscount: () => number;
  getDeliveryFee: () => number;
  getServiceFeeAndTax: () => number;
  getCartTotal: () => number;
}

export const VALID_COUPONS: Coupon[] = [
  {
    code: 'JONOFIRST',
    discountType: 'percentage',
    value: 50,
    description: '50% off on your first premium order (up to $20)',
    minSpend: 20
  },
  {
    code: 'NEOFREE',
    discountType: 'fixed',
    value: 5.99, // covers delivery
    description: 'Free delivery on premium delicacies',
    minSpend: 30
  },
  {
    code: 'PLATINUM20',
    discountType: 'percentage',
    value: 20,
    description: '20% off on luxury foods',
    minSpend: 40
  }
];

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  restaurantId: null,
  restaurantName: null,
  appliedCoupon: null,
  couponError: null,

  addItem: (item) => set((state) => {
    // If the cart has items from a different restaurant, we clear it and set the new restaurant
    const isDifferentRestaurant = state.restaurantId && state.restaurantId !== item.restaurantId;
    const items = isDifferentRestaurant ? [] : [...state.items];
    
    const existingIndex = items.findIndex((i) => i.id === item.id);
    if (existingIndex > -1) {
      items[existingIndex].quantity += 1;
    } else {
      items.push({ ...item, quantity: 1 });
    }

    return {
      items,
      restaurantId: item.restaurantId,
      restaurantName: item.restaurantName,
      // If we changed restaurant, clear any coupon
      appliedCoupon: isDifferentRestaurant ? null : state.appliedCoupon,
      couponError: null,
    };
  }),

  removeItem: (id) => set((state) => {
    const items = state.items.filter((i) => i.id !== id);
    const hasItems = items.length > 0;
    return {
      items,
      restaurantId: hasItems ? state.restaurantId : null,
      restaurantName: hasItems ? state.restaurantName : null,
      appliedCoupon: hasItems ? state.appliedCoupon : null,
      couponError: null
    };
  }),

  updateQuantity: (id, quantity) => set((state) => {
    if (quantity <= 0) {
      const items = state.items.filter((i) => i.id !== id);
      const hasItems = items.length > 0;
      return {
        items,
        restaurantId: hasItems ? state.restaurantId : null,
        restaurantName: hasItems ? state.restaurantName : null,
        appliedCoupon: hasItems ? state.appliedCoupon : null,
      };
    }
    return {
      items: state.items.map((i) => i.id === id ? { ...i, quantity } : i)
    };
  }),

  clearCart: () => set({
    items: [],
    restaurantId: null,
    restaurantName: null,
    appliedCoupon: null,
    couponError: null
  }),

  applyCoupon: (code) => {
    const cleanCode = code.trim().toUpperCase();
    const coupon = VALID_COUPONS.find((c) => c.code === cleanCode);
    const subtotal = get().getCartSubtotal();

    if (!coupon) {
      set({ couponError: 'Invalid coupon code' });
      return false;
    }

    if (subtotal < coupon.minSpend) {
      set({ couponError: `Minimum spend of $${coupon.minSpend.toFixed(2)} required` });
      return false;
    }

    set({ appliedCoupon: coupon, couponError: null });
    return true;
  },

  removeCoupon: () => set({ appliedCoupon: null, couponError: null }),

  getCartSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getCartDiscount: () => {
    const { appliedCoupon } = get();
    if (!appliedCoupon) return 0;
    const subtotal = get().getCartSubtotal();
    
    if (appliedCoupon.discountType === 'percentage') {
      const discount = subtotal * (appliedCoupon.value / 100);
      // Cap first order discount to $20
      if (appliedCoupon.code === 'JONOFIRST') {
        return Math.min(discount, 20);
      }
      return discount;
    } else {
      return Math.min(appliedCoupon.value, subtotal);
    }
  },

  getDeliveryFee: () => {
    const subtotal = get().getCartSubtotal();
    if (subtotal === 0) return 0;
    const { appliedCoupon } = get();
    if (appliedCoupon?.code === 'NEOFREE') return 0;
    if (subtotal > 45) return 0; // Free delivery over $45
    return 4.99;
  },

  getServiceFeeAndTax: () => {
    const subtotal = get().getCartSubtotal();
    if (subtotal === 0) return 0;
    return subtotal * 0.08; // 8% service fee & tax
  },

  getCartTotal: () => {
    const subtotal = get().getCartSubtotal();
    if (subtotal === 0) return 0;
    const discount = get().getCartDiscount();
    const delivery = get().getDeliveryFee();
    const serviceAndTax = get().getServiceFeeAndTax();
    return subtotal - discount + delivery + serviceAndTax;
  }
}));
