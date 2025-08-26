'use client'

import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { getToken } from '../services/auth'

export default function AuthInitializer() {
  const { setToken, clearAuth } = useAuthStore()

  useEffect(() => {
    // 在应用启动时检查localStorage中的token
    const token = getToken()
    if (token) {
      // 如果有token，设置到store中（setToken会自动检查是否过期）
      setToken(token)
    }
  }, [setToken])

  // 定期检查token是否过期
  useEffect(() => {
    const checkTokenExpiry = () => {
      const token = getToken()
      if (token) {
        // 检查token是否过期
        try {
          const payload = JSON.parse(atob(token.split('.')[1]))
          const currentTime = Math.floor(Date.now() / 1000)
          
          if (payload.exp && payload.exp < currentTime) {
            // token已过期，清除认证状态
            clearAuth()
            console.log('Token已过期，已自动登出')
          }
        } catch (error) {
          // token格式错误，清除认证状态
          clearAuth()
          console.log('Token格式错误，已自动登出')
        }
      }
    }

    // 每分钟检查一次token是否过期
    const interval = setInterval(checkTokenExpiry, 60000)
    
    return () => clearInterval(interval)
  }, [clearAuth])

  // 监听token过期事件
  useEffect(() => {
    const handleTokenExpired = () => {
      clearAuth()
      console.log('收到token过期事件，已清除认证状态')
    }

    window.addEventListener('tokenExpired', handleTokenExpired)
    
    return () => {
      window.removeEventListener('tokenExpired', handleTokenExpired)
    }
  }, [clearAuth])

  return null // 这个组件不渲染任何内容
}
