// Auth Store - pure state container (no business logic)
// Laravel equivalent: Session state / Auth guard state
//
// IMPORTANT: All login/logout/register logic is handled by AuthService.
// This store ONLY holds state. The useAuth hook is the entry point for components.

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AuthState, User, Tenant } from '@/src/types'

interface AuthStore extends AuthState {
  setUser: (user: User) => void
  setTenant: (tenant: Tenant) => void
  setLoading: (loading: boolean) => void
  setError: (error?: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      tenant: null,
      isAuthenticated: false,
      isLoading: false,
      error: undefined,

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },

      setTenant: (tenant: Tenant) => {
        set({ tenant })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setError: (error?: string) => {
        set({ error })
      },

      logout: () => {
        set({
          user: null,
          tenant: null,
          isAuthenticated: false,
          error: undefined,
        })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        tenant: state.tenant,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
