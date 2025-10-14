import { create } from 'zustand';
import { User, AuthState } from '../types';
import { authService } from '../services/auth';

interface AuthStore extends AuthState {
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signOut: () => Promise<void>;
  initialize: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  // Initial state
  user: null,
  isLoading: true,
  isAuthenticated: false,

  // Actions
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user,
    isLoading: false 
  }),

  setLoading: (isLoading) => set({ isLoading }),

  signIn: async (email: string, password: string) => {
    try {
      set({ isLoading: true });
      await authService.signIn(email, password);
      const user = await authService.getCurrentUser();
      set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  signUp: async (email: string, password: string, username: string) => {
    try {
      set({ isLoading: true });
      await authService.signUp(email, password, username);
      const user = await authService.getCurrentUser();
      set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  signOut: async () => {
    try {
      set({ isLoading: true });
      await authService.signOut();
      set({ 
        user: null, 
        isAuthenticated: false,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  initialize: async () => {
    console.log('Auth store initializing...');
    
    // Check for existing session first
    try {
      const user = await authService.getCurrentUser();
      console.log('Initial auth check - user:', user ? 'Logged in' : 'Not logged in');
      set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      });
    } catch (error) {
      console.error('Error checking initial auth state:', error);
      set({ 
        user: null, 
        isAuthenticated: false,
        isLoading: false 
      });
    }
    
    // Set up auth state listener for future changes
    authService.onAuthStateChange((user) => {
      console.log('Auth state changed - user:', user ? 'Logged in' : 'Not logged in');
      set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      });
    });
  },
}));
