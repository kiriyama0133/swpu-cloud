import { create } from 'zustand'
import type { RigserResponse } from '../types/auth'
import { logout as logoutService } from '../services/auth'

interface AuthState {
  isLoggedIn: boolean
  user: any | null
  token: string | null
  setLoginState: (data: RigserResponse) => void
  logout: () => void
  setToken: (token: string) => void
  clearAuth: () => void
}

// 从token中解码用户信息
const decodeToken = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return {
      username: payload.username || payload.sub || '用户',
      email: payload.email || '',
      exp: payload.exp
    }
  } catch (error) {
    return null
  }
}

// 检查token是否过期
const isTokenExpired = (token: string): boolean => {
  try {
    // 解析JWT token
    const payload = JSON.parse(atob(token.split('.')[1]))
    const currentTime = Math.floor(Date.now() / 1000)
    
    // 检查exp字段（过期时间）
    if (payload.exp && payload.exp < currentTime) {
      return true
    }
    
    return false
  } catch (error) {
    // 如果解析失败，认为token无效
    return true
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  token: null,
  setLoginState: (data: RigserResponse) => {
    // 从token中解码用户信息
    const userInfo = decodeToken(data.token)
    
    set({
      isLoggedIn: true,
      user: userInfo,
      token: data.token
    })
  },
  logout: () => {
    // 调用服务层的logout方法
    logoutService()
    // 更新store状态
    set({
      isLoggedIn: false,
      user: null,
      token: null
    })
  },
  setToken: (token: string) => {
    // 检查token是否过期
    if (isTokenExpired(token)) {
      // 如果过期，清除认证状态
      logoutService()
      set({
        isLoggedIn: false,
        user: null,
        token: null
      })
      return
    }
    
    // 从token中解码用户信息
    const userInfo = decodeToken(token)
    
    set({ 
      token, 
      isLoggedIn: true,
      user: userInfo
    })
  },
  clearAuth: () => {
    logoutService()
    set({
      isLoggedIn: false,
      user: null,
      token: null
    })
  }
}))
