'use client'

import { Code, Language, Settings, Storage } from '@mui/icons-material'
import { Divider } from '@mui/material'
import { useState } from 'react'
import ServiceButtons from '@/app/components/services/service-button'
import { useRouter } from 'next/navigation'
import './index.css'

export default function ServicesPage() {
    const [selectedService, setSelectedService] = useState('web')
    const router = useRouter()

    const handleServiceClick = (serviceType: string) => {
        setSelectedService(serviceType)
    }

    const handleCreateService = (deploymentType: string) => {
        // 跳转到创建服务页面
        router.push(`/apps/services/create?step=importProject&service_type=${selectedService}&type=${deploymentType}`)
    }

    // 根据选中的服务返回对应的按钮配置
    const getServiceButtons = () => {
        switch (selectedService) {
            case 'web':
                return (
                    <div className="p-4">
                        <span className="text-gray-700 font-medium"> 网页服务 </span>
                        <ServiceButtons 
                            onGitHubClick={() => handleCreateService('github')}
                            onDockerClick={() => handleCreateService('docker')}
                            githubDescription="连接, 构建和部署你的代码从GitHub仓库" 
                            dockerDescription="部署docker镜像从任何公共或私有仓库"
                        />
                    </div>
                )
            case 'private':
                return (
                    <div className="p-4">
                        <h3 className="text-lg font-semibold mb-4">私有服务配置</h3>
                        <p className="text-gray-600 mb-4">私有服务的配置选项将在这里显示</p>
                        <div className="flex space-x-4">
                            <button 
                                onClick={() => handleCreateService('github')}
                                className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                            >
                                从GitHub创建
                            </button>
                            <button 
                                onClick={() => handleCreateService('docker')}
                                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                从Docker创建
                            </button>
                        </div>
                    </div>
                )
            case 'worker':
                return (
                    <div className="p-4">
                        <h3 className="text-lg font-semibold mb-4">工作器配置</h3>
                        <p className="text-gray-600 mb-4">工作器的配置选项将在这里显示</p>
                        <div className="flex space-x-4">
                            <button 
                                onClick={() => handleCreateService('github')}
                                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                            >
                                从GitHub创建
                            </button>
                            <button 
                                onClick={() => handleCreateService('docker')}
                                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                            >
                                从Docker创建
                            </button>
                        </div>
                    </div>
                )
            case 'database':
                return (
                    <div className="p-4">
                        <h3 className="text-lg font-semibold mb-4">数据库配置</h3>
                        <p className="text-gray-600 mb-4">数据库的配置选项将在这里显示</p>
                        <div className="flex space-x-4">
                            <button 
                                onClick={() => handleCreateService('github')}
                                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                            >
                                从GitHub创建
                            </button>
                            <button 
                                onClick={() => handleCreateService('docker')}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                从Docker创建
                            </button>
                        </div>
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div className="flex h-full p-5">
            <div className="p-2 border-2 border-gray-300 rounded-lg w-full">
                <div className="p-2 h-full flex flex-row w-full">

                    <div className="flex flex-row w-full">
                        <div className="flex flex-col h-full w-80">
                            <span className="text-md text-gray-700 font-semibold mb-3">创建服务</span>
                            
                            <div className="flex flex-col space-y-2">
                                {/* Web Service */}
                                <div 
                                    className={`service-item flex items-center p-3 rounded-lg cursor-pointer ${selectedService === 'web' ? 'selected' : ''}`}
                                    onClick={() => handleServiceClick('web')}
                                >
                                    <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center mr-3">
                                        <Code className="text-white text-sm" />
                                    </div>
                                    <span className="text-gray-700 font-medium">网页服务</span>
                                </div>

                                {/* Private Service */}
                                <div 
                                    className={`service-item flex items-center p-3 rounded-lg cursor-pointer ${selectedService === 'private' ? 'selected' : ''}`}
                                    onClick={() => handleServiceClick('private')}
                                >
                                    <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center mr-3">
                                        <Language className="text-white text-sm" />
                                    </div>
                                    <span className="text-gray-700 font-medium">私有服务</span>
                                </div>

                                {/* Worker */}
                                <div 
                                    className={`service-item flex items-center p-3 rounded-lg cursor-pointer ${selectedService === 'worker' ? 'selected' : ''}`}
                                    onClick={() => handleServiceClick('worker')}
                                >
                                    <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center mr-3">
                                        <Settings className="text-white text-sm" />
                                    </div>
                                    <span className="text-gray-700 font-medium">工作</span>
                                </div>

                                {/* Database */}
                                <div 
                                    className={`service-item flex items-center p-3 rounded-lg cursor-pointer ${selectedService === 'database' ? 'selected' : ''}`}
                                    onClick={() => handleServiceClick('database')}
                                >
                                    <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center mr-3">
                                        <Storage className="text-white text-sm" />
                                    </div>
                                    <span className="text-gray-700 font-medium">数据库</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-full w-1">
                            {/* 竖线 */}
                            <Divider orientation="vertical" />
                        </div>

                        <div className="h-full p-5 w-full">
                            <div className="border-2 border-gray-300 rounded-lg p-2 w-full h-full">
                                {getServiceButtons()}
                            </div>
                        </div>  
                    </div>

                </div>
            </div>
        </div>
    )
}
