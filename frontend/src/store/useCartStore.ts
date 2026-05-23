import { create } from 'zustand';
import Cookies from 'js-cookie';

const API_URL = 'http://127.0.0.1:8000/api/storefront';

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    slug: string;
    price: string;
    category?: { name: string, slug: string };
  };
}

export interface CartData {
  id: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

interface CartState {
  cart: CartData | null;
  itemCount: number;
  isLoading: boolean;
  initCart: () => Promise<void>;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  mergeCart: () => Promise<void>;
  clearCart: () => void;
}

const getHeaders = () => {
  const token = Cookies.get('tps_token');
  let sessionId = Cookies.get('tps_session_id');
  
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    Cookies.set('tps_session_id', sessionId, { expires: 30 });
  }

  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'X-Cart-Session': sessionId
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  itemCount: 0,
  isLoading: false,

  initCart: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/cart`, { headers: getHeaders() });
      if (res.ok) {
        const cart: CartData = await res.json();
        const itemCount = cart.items.reduce((acc, item) => acc + Number(item.quantity), 0);
        set({ cart, itemCount });
      }
    } catch (e) {
      console.error('Error fetching cart', e);
    } finally {
      set({ isLoading: false });
    }
  },

  addItem: async (productId: number, quantity: number = 1) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ product_id: productId, quantity })
      });
      if (res.ok) {
        const cart: CartData = await res.json();
        const itemCount = cart.items.reduce((acc, item) => acc + Number(item.quantity), 0);
        set({ cart, itemCount });
      }
    } catch (e) {
      console.error('Error adding item', e);
    } finally {
      set({ isLoading: false });
    }
  },

  updateItem: async (itemId: number, quantity: number) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/cart/${itemId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ quantity })
      });
      if (res.ok) {
        const cart: CartData = await res.json();
        const itemCount = cart.items.reduce((acc, item) => acc + Number(item.quantity), 0);
        set({ cart, itemCount });
      }
    } catch (e) {
      console.error('Error updating item', e);
    } finally {
      set({ isLoading: false });
    }
  },

  removeItem: async (itemId: number) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_URL}/cart/${itemId}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      if (res.ok) {
        const cart: CartData = await res.json();
        const itemCount = cart.items.reduce((acc, item) => acc + Number(item.quantity), 0);
        set({ cart, itemCount });
      }
    } catch (e) {
      console.error('Error removing item', e);
    } finally {
      set({ isLoading: false });
    }
  },

  mergeCart: async () => {
    const sessionId = Cookies.get('tps_session_id');
    const token = Cookies.get('tps_token');
    
    if (sessionId && token) {
      try {
        const res = await fetch(`${API_URL}/cart/merge`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ session_id: sessionId })
        });
        if (res.ok) {
          const cart: CartData = await res.json();
          const itemCount = cart.items.reduce((acc, item) => acc + Number(item.quantity), 0);
          set({ cart, itemCount });
        }
      } catch (e) {
        console.error('Error merging cart', e);
      }
    }
  },

  clearCart: () => {
    set({ cart: null, itemCount: 0 });
  }
}));
