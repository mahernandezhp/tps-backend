import { create } from 'zustand';
import Cookies from 'js-cookie';

const API_URL = 'http://127.0.0.1:8000/api/storefront';

interface User {
  id: number;
  name: string;
  email: string;
  is_admin?: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (token: string, user: User) => {
    Cookies.set('tps_token', token, { expires: 7 });
    set({ user, token, isAuthenticated: true });
  },

  logout: async () => {
    const token = Cookies.get('tps_token');
    if (token) {
      try {
        await fetch(`${API_URL}/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
      } catch (e) {
        console.error('Logout failed', e);
      }
    }
    Cookies.remove('tps_token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  initAuth: async () => {
    const token = Cookies.get('tps_token');
    if (token) {
      try {
        const res = await fetch(`${API_URL}/me`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });
        if (res.ok) {
          const user = await res.json();
          set({ user, token, isAuthenticated: true });
        } else {
          Cookies.remove('tps_token');
          set({ user: null, token: null, isAuthenticated: false });
        }
      } catch (e) {
        Cookies.remove('tps_token');
        set({ user: null, token: null, isAuthenticated: false });
      }
    }
  }
}));
