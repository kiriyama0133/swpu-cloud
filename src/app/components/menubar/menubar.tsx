'use client'

import './index.css'
import MenubarButton from './menubar-button'
import HomeIcon from '@mui/icons-material/Home'
import AppsIcon from '@mui/icons-material/Apps'
import { useRouter } from 'next/navigation'
import Avatar from './avatar'
import { useState } from 'react'
import Apps from './apps'

export default function Menubar() {
    const router = useRouter()
    const [activeButton, setActiveButton] = useState<string>('home')
    const [showApps, setShowApps] = useState(false)
    
    const handleHomeClick = () => {
        setActiveButton('home')
        router.push('/')
    }
    
    const handleAppsClick = () => {
        setActiveButton('apps')
        // 这里可以添加Apps页面的路由
    }
    
    return (
        <div className="menu w-24 h-full flex flex-col relative overflow-hidden">
            <div className='flex flex-col items-center gap-2 p-2 overflow-y-auto overflow-x-hidden flex-1'>
                <MenubarButton 
                    icon={<HomeIcon className="w-6 h-6" />} 
                    text="Home"
                    onClick={handleHomeClick}
                    isActive={activeButton === 'home'}
                />
                <div className="relative">
                    <MenubarButton 
                        icon={<AppsIcon className="w-6 h-6 AppsButton" />} 
                        text="Apps"
                        onClick={handleAppsClick}
                        isActive={activeButton === 'apps'}
                        onMouseEnter={() => setShowApps(true)}
                        onMouseLeave={() => setShowApps(false)}
                    />
                    <div 
                        className={`Apps-Container ${showApps ? 'show' : ''}`}
                        onMouseEnter={() => setShowApps(true)}
                        onMouseLeave={() => setShowApps(false)}
                    >
                        <Apps />
                    </div>
                </div>
            </div>
            {/* 头像区域，可以注册和登录 */}
            <div className='flex items-center justify-center mb-5 flex-shrink-0'>
                <Avatar />
            </div>
        </div>
    )
}