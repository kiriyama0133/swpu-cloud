import './index.css'
import { useMenuStore } from '../../store/menuStore'

export default function MenubarButton({
    icon, 
    text, 
    onClick,
    isActive = false,
    onMouseEnter,
    onMouseLeave
}: {
    icon: React.ReactNode, 
    text: string, 
    onClick?: () => void,
    isActive?: boolean,
    onMouseEnter?: () => void,
    onMouseLeave?: () => void
}) {
    const { isSelected, toggleSelected } = useMenuStore()
    
    const handleClick = () => {
        onClick?.()
        toggleSelected()
    }
    
    return (
        <div 
            className="flex hover:cursor-pointer button-container flex-col overflow-hidden group" 
            onClick={handleClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="flex flex-col p-2 h-24 items-center justify-center">
                <div className={`icon-container ${isActive ? 'selected' : ''} rounded-full flex items-center justify-center w-15 h-10 
                group-hover:bg-gray-300 
                p-2 transition-colors duration-200`}>
                    {icon && <div className="menu-icon">{icon}</div>}
                </div>
                <div className="font-mono mt-2 text-xs">
                    {text && <text className="menubar-text select-none text-s">{text}</text>}
                </div>
            </div>
        </div>
    )
}
