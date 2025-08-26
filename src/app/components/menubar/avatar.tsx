'use client'

// 导入头像icon
import { AccountCircle } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../store/authStore";

// 用户信息管理：用户名、头像、权限，这里通过是否登录判断是否显示用户信息

export default function Avatar() {
    const { isLoggedIn, user, logout } = useAuthStore()
    const router = useRouter()

    const handleLogout = () => {
        logout()
        router.push('/Auth/login')
    }

    if (!isLoggedIn) {
        return (
            <div onClick={() => router.push('/Auth/login')} className="flex hover:cursor-pointer group items-center justify-center w-10 h-10 rounded-full flex-col">
                <AccountCircle className="mb-2" />
                <div className="text-xs group-hover:text-gray-500 transition-colors duration-200">
                    <span className="avatar-text select-none group-hover:text-gray-500 transition-colors duration-200">登录</span>
                </div>
            </div>
        )
    }

    return (
        <div className="flex hover:cursor-pointer group items-center justify-center w-10 h-10 rounded-full flex-col relative">
            <AccountCircle className="mb-2" />
            <span className="text-xs select-none">{user?.username}</span>
    
        </div>
    )
}