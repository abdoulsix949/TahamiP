import { create } from 'zustand';
import { Coach } from '../types';

interface AuthState {
  coach: Coach | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setCoach: (coach: Coach | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  coach: null,
  isAuthenticated: false,
  isLoading: true,
  setCoach: (coach) => set({ coach }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (isLoading) => set({ isLoading }),
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    set({ coach: null, isAuthenticated: false });
  },
}));
