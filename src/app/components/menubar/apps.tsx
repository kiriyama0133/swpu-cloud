'use client'

import { DockSharp, FolderCopy } from '@mui/icons-material'
import { Domain } from '@mui/icons-material'
import { Key } from '@mui/icons-material'
import { Folder } from '@mui/icons-material'
import { useRouter } from 'next/navigation'

export default function Apps() {
    const router = useRouter()

    const handleServicesClick = () => {
        router.push('/apps/services')
    }

    const handleSecretsClick = () => {
        router.push('/apps/secrets')
    }

    const handleDomainClick = () => {
        router.push('/apps/domains')
    }

    return (
        <div className="flex w-full h-full flex-col p-4">
            <h3 className="text-lg font-semibold mb-6 text-center">应用列表</h3>
            <div className="flex-1 space-y-3 overflow-y-auto">

                <div onClick={handleServicesClick} className="p-3 bg-white rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="flex items-center">
                        <div className="w-8 h-8 rounded-lg mr-3">
                            <FolderCopy />
                        </div>
                        <div>
                            <div className="font-medium">服务</div>
                            <div className="text-sm text-gray-500">创建和使用服务</div>
                        </div>
                    </div>
                </div>

                <div onClick={handleDomainClick} className="p-3 bg-white rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="flex items-center">
                        <div className="w-8 h-8 rounded-lg mr-3">
                            <Domain />
                        </div>
                        <div>
                            <div className="font-medium">域名</div>
                            <div className="text-sm text-gray-500">管理域名</div>
                        </div>
                    </div>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="flex items-center">
                        <div className="w-8 h-8 rounded-lg mr-3">
                            <Key />
                        </div>
                        <div>
                            <div className="font-medium">密钥</div>
                            <div className="text-sm text-gray-500">管理密钥</div>
                        </div>
                    </div>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="flex items-center">
                        <div className="w-8 h-8 rounded-lg mr-3">
                            <Folder />
                        </div>
                        <div>
                            <div className="font-medium">数据卷</div>
                            <div className="text-sm text-gray-500">创建数据卷</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}