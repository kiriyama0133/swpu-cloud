"use client"

import HomeIcon from '@mui/icons-material/Home'
import AboutIcon from '@mui/icons-material/Info'
import MenuIcon from '@mui/icons-material/Menu'
import './index.css'
import TopbarButton from '@/app/components/topbar/topbar-button'
import { useMenuStore } from '@/app/store/menuStore'

export default function Topbar() {
    const { isMenuRotated, isMenuExpanded, toggleMenuExpanded } = useMenuStore()

    return(
    <div className={`flex flex-row bg-gray-100 justify-end rounded-full 
    shadow-md menu-bar ${isMenuExpanded ? 'expanded' : 'collapsed'}
    `}>
        <div className={`menu-buttons-container gap-2 mr-5 p-2 ${isMenuExpanded ? 'expanded' : 'collapsed'}`}>
            <TopbarButton icon={<HomeIcon className="w-6 h-6" />} text="Home" />
            <TopbarButton icon={<AboutIcon className="w-6 h-6" />} text="About" />
        </div>
        <div className="flex items-center mr-2">
        <TopbarButton 
            icon={
                <MenuIcon 
                    className={`w-6 h-6 topbar-menu ${isMenuRotated ? 'rotated' : ''}`} 
                />
            } 
            text=""
            onClick={toggleMenuExpanded}
        />
        </div>
    </div>
    )
}