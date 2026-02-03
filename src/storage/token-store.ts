import { create } from 'zustand'

interface TokenState {
  access_token: string | null
  refresh_token: string | null
  token_type: string | null
  setTokens: (tokens: {
    access_token: string
    refresh_token: string
    token_type: string
  }) => void
  resetTokens: () => void
}

const loadTokens = () => {
  try {
    const stored = localStorage.getItem('token-storage')
    if (stored) {
      return JSON.parse(stored)
    }
  } catch {
    return null
  }
  return null
}

const saveTokens = (tokens: { access_token: string | null; refresh_token: string | null; token_type: string | null }) => {
  localStorage.setItem('token-storage', JSON.stringify(tokens))
}

const initialTokens = loadTokens()

export const useTokenStore = create<TokenState>((set) => ({
  access_token: initialTokens?.access_token || null,
  refresh_token: initialTokens?.refresh_token || null,
  token_type: initialTokens?.token_type || null,
  setTokens: (tokens) => {
    const tokenData = {
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token,
      token_type: tokens.token_type,
    }
    saveTokens(tokenData)
    set(tokenData)
  },
  resetTokens: () => {
    localStorage.removeItem('token-storage')
    set({
      access_token: null,
      refresh_token: null,
      token_type: null,
    })
  },
}))

