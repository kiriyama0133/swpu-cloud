'use client'

import { CloudIcon, CodeBracketIcon, RocketLaunchIcon, ChartBarIcon } from '@heroicons/react/24/outline'

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
            {/* Hero Section */}
            <div className="container mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 rounded-full mb-6">
                        <CloudIcon className="w-10 h-10 text-purple-600" />
                    </div>
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">
                        SWPU-Cloud
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Matrix 计划的子项目，致力于为在校大学生等初级开发者群体提供
                        <span className="font-semibold text-purple-600">低代码、轻量化</span>的云服务平台
                    </p>
                </div>

                {/* Project Background */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                        <CodeBracketIcon className="w-8 h-8 text-purple-600 mr-3" />
                        项目背景
                    </h2>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-gray-700 leading-relaxed mb-6">
                            当前主流云服务对于在校大学生等初级开发者群体存在配置复杂、上手门槛高的问题。
                            SWPU-Cloud 旨在通过简化的操作流程和直观的可视化界面，让每一位开发者都能轻松上手云服务。
                        </p>
                        <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-r-lg">
                            <p className="text-purple-800 font-medium">
                                🎯 我们的使命：让云服务变得简单易用，让每一位开发者都能专注于创造价值
                            </p>
                        </div>
                    </div>
                </div>

                {/* Core Business Goals */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <ChartBarIcon className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">市场目标</h3>
                        <p className="text-gray-600 leading-relaxed">
                            推出一款以"低代码、轻量化"为核心特点的云服务平台，
                            在高校开发者群体中建立品牌认知，成为学生开发者的首选云服务。
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                            <RocketLaunchIcon className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">用户体验目标</h3>
                        <p className="text-gray-600 leading-relaxed">
                            将"新用户从注册到成功部署第一个可用应用"的端到端时长控制在
                            <span className="font-bold text-purple-600">5分钟以内</span>，
                            树立业界领先的用户上手体验标准。
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                            <CloudIcon className="w-6 h-6 text-orange-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">产品差异化目标</h3>
                        <p className="text-gray-600 leading-relaxed">
                            通过提供可视化的实时资源拓扑管理界面（"实时交互蓝图"），
                            作为产品的核心功能和主要差异化亮点，简化用户的资源管理和故障排查难度。
                        </p>
                    </div>
                </div>

                {/* Key Features */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-8 text-white">
                    <h2 className="text-3xl font-bold mb-8 text-center">核心特色</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <span className="text-sm font-bold">1</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-2">低代码开发</h4>
                                    <p className="text-purple-100">通过可视化界面和预设模板，让开发者无需深入复杂的配置即可快速部署应用</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <span className="text-sm font-bold">2</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-2">实时交互蓝图</h4>
                                    <p className="text-purple-100">直观的资源拓扑管理界面，实时监控应用状态，简化故障排查流程</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <span className="text-sm font-bold">3</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-2">5分钟快速上手</h4>
                                    <p className="text-purple-100">从注册到部署第一个应用，全程不超过5分钟，极致简化的用户体验</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                    <span className="text-sm font-bold">4</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-2">轻量化设计</h4>
                                    <p className="text-purple-100">专注于核心功能，去除冗余配置，为开发者提供最纯粹的云服务体验</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-12">
                    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            准备好开始你的云服务之旅了吗？
                        </h3>
                        <p className="text-gray-600 mb-6">
                            加入SWPU-Cloud，体验前所未有的简单云服务
                        </p>
                        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                            立即开始
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}