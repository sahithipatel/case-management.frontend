import { createContext, useContext, useEffect, useState } from 'react'
import { USERS } from '../data/users'

const AuthContext = createContext(null)
const STORAGE_KEY = 'case-tracker.user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  function login(username, password) {
    const match = USERS.find(
      (u) => u.username === username.trim() && u.password === password,
    )
    if (!match) return false
    const { password: _password, ...safeUser } = match
    setUser(safeUser)
    return true
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
