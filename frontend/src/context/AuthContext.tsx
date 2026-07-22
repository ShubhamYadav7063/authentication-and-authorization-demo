/* oxlint-disable react/only-export-components */
'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api } from '../lib/api'

export type Role = 'Admin' | 'Manager' | 'Employee'
export type User = { id: number; name: string; email: string; role: Role }

type RegisterInput = Omit<User, 'id'> & { password: string }
type AuthContextValue = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<User>
  register: (input: RegisterInput) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (!token) {
      setLoading(false)
      return
    }
    api.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem('auth_token'))
      .finally(() => setLoading(false))
  }, [])

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('auth_token', data.token)
    setUser(data.user)
    return data.user as User
  }

  async function register(input: RegisterInput) {
    await api.post('/auth/register', input)
  }

  async function logout() {
    try { await api.post('/auth/logout') } finally {
      localStorage.removeItem('auth_token')
      setUser(null)
    }
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export function homeForRole(role: Role) {
  return role === 'Admin' ? '/admin' : role === 'Manager' ? '/manager' : '/employee'
}
