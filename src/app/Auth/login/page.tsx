'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import PersonIcon from '@mui/icons-material/Person'
import LockIcon from '@mui/icons-material/Lock'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import { login } from '../../services/auth'
import { useAuthStore } from '../../store/authStore'
import './index.css'

export default function LoginPage() {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const { setLoginState } = useAuthStore()

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        
        try {
            // 调用真实的登录 API
            const response = await login({
                username: formData.username,
                password: formData.password
            })

            if (response.token) {
                // 更新store中的登录状态
                setLoginState(response)
                // 登录成功后跳转到首页
                router.push('/home')
            } else {
                alert('登录失败！请检查用户名和密码')
            }
        } catch (error: any) {
            // 显示错误消息
            console.log(error)
            alert(`登录失败: ${error.message}`)
            
        } finally {
            setIsLoading(false)
        }
    }

    const handleForgotPassword = () => {
        // 处理忘记密码
        console.log('忘记密码')
    }

    const handleRegister = () => {
        router.push('/Auth/register')
    }

    return (
        <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* 登录卡片 */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    {/* 标题 */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-mono select-none font-semibold text-gray-800 mb-2">SWPU-CLOUD</h1>
                        <p className="text-gray-600">请登录您的账户</p>
                    </div>

                    {/* 登录表单 */}
                    <form onSubmit={handleSubmit} className="space-y-6">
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
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg 
                                focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200"
                                placeholder="用户名或邮箱"
                                required
                            />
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
                                className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 
                                focus:ring-gray-500 focus:border-transparent transition-all duration-200"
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
                        </div>

                        {/* 登录按钮 */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-4 rounded-lg font-medium focus:outline-none focus:ring-2 
                            focus:ring-gray-500 focus:ring-offset-1 hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ backgroundColor: '#e2dcde', color: '#333' }}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    登录中...
                                </div>
                            ) : (
                                '登录'
                            )}
                        </button>
                    </form>

                    {/* 底部链接 */}
                    <div className="mt-6 flex items-center justify-between">
                        <button
                            onClick={handleForgotPassword}
                            className="text-sm text-gray-600 hover:text-blue-800 transition-colors duration-200"
                        >
                            忘记密码？
                        </button>
                        <button
                            onClick={handleRegister}
                            className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
                        >
                            注册账户
                        </button>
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