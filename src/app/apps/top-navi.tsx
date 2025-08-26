'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FolderCopy } from '@mui/icons-material'
import { Domain } from '@mui/icons-material'
import { Key } from '@mui/icons-material'
import { Folder } from '@mui/icons-material'
import { ChevronRight } from '@mui/icons-material'

export default function TopNavi() {
    const pathname = usePathname()
    const [currentPath, setCurrentPath] = useState(pathname)

    useEffect(() => {
        setCurrentPath(pathname)
    }, [pathname])

    const handlePathChange = (path: string) => {
        setCurrentPath(path)
    }

    // 如果是create页面，不显示导航
    if (currentPath.includes('apps/services/create')) {
        return null
    }

    // 通过currentPath判断是哪个页面，然后显示对应的图标和
    const currentPathIcon = () => {
        if (currentPath.includes('apps/services')) {
            return <FolderCopy />
        }
        if (currentPath.includes('apps/secrets')) {
            return <Key />
        }
        if (currentPath.includes('apps/data-volume')) {
            return <Folder />
        }
        if (currentPath.includes('apps/domains')) {
            return <Domain />
        }
    }

    const currentPathText = () => {
        if (currentPath.includes('apps/services')) {
            return '服务'
        }
        if (currentPath.includes('apps/secrets')) {
            return '密钥'
        }
        if (currentPath.includes('apps/data-volume')) {
            return '数据卷'
        }
        if ( currentPath.includes('apps/domains') ) {
            return '域名'
        }
    }

    return (
        <div className="flex p-2 select-none">
            <div className="flex items-center justify-center">
                <div className="text-lg font-semibold flex items-center">
                    <ChevronRight />
                    <div className="rounded-lg">
                        {currentPathIcon()}
                    </div>
                    <span className="ml-2">{currentPathText()}</span>
                </div>
            </div>
        </div>
    )
}