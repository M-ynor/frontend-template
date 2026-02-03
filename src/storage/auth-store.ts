import { create } from 'zustand'

export interface AuthUser {
  user_id?: number | null
  first_name?: string
  last_name?: string
  phone_number?: string | null
  address?: string | null
  country?: string | null
  city?: string | null
  state?: string | null
  uuid?: string
  email?: string
  is_two_factor_enabled?: boolean | null
  role?: string
  is_active?: boolean
  needsSetup?: boolean
  isAccountNew?: boolean
  requiresVerification?: boolean
  first_time_user?: boolean
}

interface AuthState {
  user: AuthUser | null
  setUser: (user: AuthUser | null) => void
  resetUser: () => void
  logout: () => void
}

const loadUser = (): AuthUser | null => {
  try {
    const stored = localStorage.getItem('auth-storage')
    if (stored) {
      return JSON.parse(stored)
    }
  } catch {
    return null
  }
  return null
}

const saveUser = (user: AuthUser | null) => {
  if (user) {
    localStorage.setItem('auth-storage', JSON.stringify(user))
  } else {
    localStorage.removeItem('auth-storage')
  }
}

const initialUser = loadUser()

export const useAuthStore = create<AuthState>((set) => ({
  user: initialUser,
  setUser: (user) => {
    saveUser(user)
    set({ user })
  },
  resetUser: () => {
    localStorage.removeItem('auth-storage')
    set({ user: null })
  },
  logout: () => {
    localStorage.clear()
    sessionStorage.clear()
    set({ user: null })
    window.location.href = '/login'
  },
}))
