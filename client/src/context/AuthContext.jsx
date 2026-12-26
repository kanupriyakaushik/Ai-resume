
import { createContext, useContext, useState, useEffect } from 'react'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const t =
        localStorage.getItem('rz_token') ||
        localStorage.getItem('token')

      const u =
        localStorage.getItem('rz_user') ||
        localStorage.getItem('user')

      if (t && u) {
        setToken(t)
        setUser(JSON.parse(u))
      } else {
        localStorage.removeItem('rz_token')
        localStorage.removeItem('rz_user')
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    } catch (error) {
      console.error('Auth restoration error:', error)
      localStorage.removeItem('rz_token')
      localStorage.removeItem('rz_user')
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    } finally {
      setReady(true)
    }
  }, [])

  const login = (userData, jwt) => {
    if (!jwt) {
      console.error('Login failed: JWT token missing')
      return
    }

    setUser(userData)
    setToken(jwt)

    localStorage.setItem('rz_user', JSON.stringify(userData))
    localStorage.setItem('rz_token', jwt)

    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const logout = () => {
    setUser(null)
    setToken(null)

    localStorage.removeItem('rz_user')
    localStorage.removeItem('rz_token')
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <Ctx.Provider value={{ user, token, login, logout, ready }}>
      {children}
    </Ctx.Provider>
  )
}

export const useAuth = () => useContext(Ctx)
