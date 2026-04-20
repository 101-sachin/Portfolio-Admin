interface User {
  id: string
username: string
role: 'admin' | 'user'
}

interface LoginResponse {
  message: string
  token: string
  user: User
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export type { User, LoginResponse, AuthContextType }