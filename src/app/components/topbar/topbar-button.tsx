// 含有图标和文字插槽
export default function TopbarButton({
    icon, 
    text, 
    onClick
}: {
    icon: React.ReactNode, 
    text: string, 
    onClick?: () => void
}) {
    return (
        <div 
            className="flex flex-row rounded-full bg-gray-200 p-2
            shadow-md hover:cursor-pointer hover:bg-gray-300 transition-all duration-300"
            onClick={onClick}
        >
            {icon}
            <div className="flex flex-row font-mono">
                {text && <text className="topbar-text select-none ">{text}</text>}
            </div>
        </div>
    )
}