import { axiosChain } from "./axios"
import type { LoginRequest, RigsterRequest, RigserResponse } from "../types/auth"

// 错误响应接口
interface ErrorResponse {
  detail: string | { loc: string[]; msg: string; type: string }[]
}

// 登录方法
export const login = async (data: LoginRequest): Promise<RigserResponse> => {
  try {
    const response = await axiosChain()
      .api('/test/login')
      .method('post')
      .data(data)
      .request()
    
    // 检查响应中的 success 字段
    if (response.data && response.data.success === false) {
      throw new Error(response.data.message || '登录失败')
    }
    
    // 验证响应数据是否完整
    if (!response.data || !response.data.token || !response.data.user) {
      throw new Error('登录响应数据不完整')
    }
    
    // 保存 token 到 localStorage
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    
    return response.data
  } catch (error: any) {
    // 如果错误是我们自己抛出的（比如 success: false），直接重新抛出
    if (error.message && error.message !== '网络错误，请稍后重试') {
      throw error
    }
    
    if (error.response) {
      const errorData = error.response.data as ErrorResponse

      // 处理 422 错误
      if (error.response.status === 422) {
        if (Array.isArray(errorData.detail)) {
          // 处理验证错误
          const errorMessages = errorData.detail.map(err => {
            const field = err.loc[err.loc.length - 1]
            return `${field}: ${err.msg}`
          }).join('\n')
          throw new Error(errorMessages)
        } else if (typeof errorData.detail === 'string') {
          throw new Error(errorData.detail)
        }
      }

      throw new Error(errorData.detail?.toString() || '登录失败')
    }
    throw new Error('网络错误，请稍后重试')
  }
}

// 注册方法
export const register = async (data: RigsterRequest): Promise<RigserResponse> => {
  try {
    const response = await axiosChain()
      .api('/test/register')
      .method('post')
      .data(data)
      .request()
    
    // 检查响应中的 success 字段
    if (response.data && response.data.success === false) {
      throw new Error(response.data.message || '注册失败')
    }
    
    // 验证响应数据是否完整
    if (!response.data) {
      throw new Error('注册响应数据为空')
    }
    
    if (!response.data.token) {
      throw new Error('注册响应中缺少token')
    }
    
    if (!response.data.user) {
      throw new Error('注册响应中缺少用户信息')
    }
    
    // 保存 token 到 localStorage
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    
    return response.data
  } catch (error: any) {
    // 如果错误是我们自己抛出的（比如 success: false），直接重新抛出
    if (error.message && error.message !== '网络错误，请稍后重试') {
      throw error
    }
    
    if (error.response) {
      const errorData = error.response.data as ErrorResponse

      // 处理 422 错误
      if (error.response.status === 422) {
        if (Array.isArray(errorData.detail)) {
          // 处理验证错误
          const errorMessages = errorData.detail.map(err => {
            const field = err.loc[err.loc.length - 1]
            return `${field}: ${err.msg}`
          }).join('\n')
          throw new Error(errorMessages)
        } else if (typeof errorData.detail === 'string') {
          throw new Error(errorData.detail)
        }
      }

      throw new Error(errorData.detail?.toString() || '注册失败')
    }
    throw new Error('网络错误，请稍后重试')
  }
}

// 验证注册数据
export const validateRegisterData = (data: RigsterRequest): { isValid: boolean; message: string } => {
  // 验证必填字段
  if (!data.password || !data.email || !data.username) {
    return {
      isValid: false,
      message: '请填写完整的注册信息'
    }
  }

  // 验证密码长度
  if (data.password.length < 6) {
    return {
      isValid: false,
      message: '密码长度至少需要6个字符'
    }
  }

  // 验证用户名长度
  if (data.username.length < 3) {
    return {
      isValid: false,
      message: '用户名长度至少需要3个字符'
    }
  }

  // 验证邮箱格式
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (!emailRegex.test(data.email)) {
    return {
      isValid: false,
      message: '请输入有效的邮箱地址'
    }
  }

  return {
    isValid: true,
    message: ''
  }
}

// 验证登录数据
export const validateLoginData = (data: LoginRequest): { isValid: boolean; message: string } => {
  // 验证必填字段
  if (!data.password || !data.username) {
    return {
      isValid: false,
      message: '请填写用户名和密码'
    }
  }

  // 验证密码长度
  if (data.password.length < 1) {
    return {
      isValid: false,
      message: '请输入密码'
    }
  }

  // 验证用户名长度
  if (data.username.length < 1) {
    return {
      isValid: false,
      message: '请输入用户名'
    }
  }

  return {
    isValid: true,
    message: ''
  }
}

// 登出方法
export const logout = (): void => {
  localStorage.removeItem('token')
}

// 获取当前用户 token
export const getToken = (): string | null => {
  return localStorage.getItem('token')
}

// 检查是否已登录
export const isLoggedIn = (): boolean => {
  return !!getToken()
}
