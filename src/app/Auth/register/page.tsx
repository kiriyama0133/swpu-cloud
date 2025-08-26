'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import LockIcon from '@mui/icons-material/Lock'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import { register } from '../../services/auth'
import { useAuthStore } from '../../store/authStore'
import './index.css'

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        confirmPassword: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState<{[key: string]: string}>({})
    const router = useRouter()
    const { setLoginState } = useAuthStore()

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        // 清除对应字段的错误
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validateForm = () => {
        const newErrors: {[key: string]: string} = {}

        // 验证邮箱
        if (!formData.email) {
            newErrors.email = '请输入邮箱地址'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = '请输入有效的邮箱地址'
        }

        // 验证用户名
        if (!formData.username) {
            newErrors.username = '请输入用户名'
        } else if (formData.username.length < 3) {
            newErrors.username = '用户名至少需要3个字符'
        }

        // 验证密码
        if (!formData.password) {
            newErrors.password = '请输入密码'
        } else if (formData.password.length < 6) {
            newErrors.password = '密码至少需要6个字符'
        }

        // 验证确认密码
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = '请确认密码'
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = '两次输入的密码不一致'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        setIsLoading(true)
        
        try {
            // 调用真实的注册 API
            const response = await register({
                username: formData.username,
                email: formData.email,
                password: formData.password
            })
            
            // 更新store中的登录状态
            setLoginState(response)
            
            // 显示成功消息
            alert('注册成功！')
            
            // 注册成功后跳转到首页
            router.push('/home')
            
        } catch (error: any) {
            // 显示错误消息
            alert(`注册失败: ${error.message}`)
            
        } finally {
            setIsLoading(false)
        }
    }

    const handleLogin = () => {
        router.push('/Auth/login')
    }

    return (
        <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* 注册卡片 */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    {/* 标题 */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-mono select-none font-semibold text-gray-800 mb-2">SWPU-CLOUD</h1>
                        <p className="text-gray-600">创建您的账户</p>
                    </div>

                    {/* 注册表单 */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* 邮箱输入框 */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <EmailIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`block w-full pl-10 pr-3 py-3 border rounded-lg 
                                focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200
                                ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'}`}
                                placeholder="邮箱地址"
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        {/* 用户名输入框 */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <PersonIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                className={`block w-full pl-10 pr-3 py-3 border rounded-lg 
                                focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200
                                ${errors.username ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'}`}
                                placeholder="用户名"
                                required
                            />
                            {errors.username && (
                                <p className="mt-1 text-sm text-red-600">{errors.username}</p>
                            )}
                        </div>

                        {/* 密码输入框 */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <LockIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className={`block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 
                                focus:ring-gray-500 focus:border-transparent transition-all duration-200
                                ${errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'}`}
                                placeholder="密码"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            >
                                {showPassword ? (
                                    <VisibilityOffIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                ) : (
                                    <VisibilityIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                )}
                            </button>
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                            )}
                        </div>

                        {/* 确认密码输入框 */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <LockIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className={`block w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 
                                focus:ring-gray-500 focus:border-transparent transition-all duration-200
                                ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'}`}
                                placeholder="确认密码"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            >
                                {showConfirmPassword ? (
                                    <VisibilityOffIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                ) : (
                                    <VisibilityIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                )}
                            </button>
                            {errors.confirmPassword && (
                                <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                            )}
                        </div>

                        {/* 注册按钮 */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 hover:-translate-y-1 rounded-lg font-medium focus:outline-none focus:ring-2 
                            focus:ring-gray-500 focus:ring-offset-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ backgroundColor: '#e2dcde', color: '#333' }}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    注册中...
                                </div>
                            ) : (
                                '注册'
                            )}
                        </button>
                    </form>

                    {/* 底部链接 */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            已有账户？{' '}
                            <button
                                onClick={handleLogin}
                                className="text-gray-600 hover:text-gray-800 transition-colors duration-200 font-medium"
                            >
                                立即登录
                            </button>
                        </p>
                    </div>
                </div>

                {/* 装饰性元素 */}
                <div className="mt-8 text-center">
                    <div className="flex select-none justify-center space-x-4 opacity-30">
                        <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                        <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                        <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
