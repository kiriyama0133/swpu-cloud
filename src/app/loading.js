'use client'

import { useEffect, useState } from 'react'

export default function Loading() {
    const [showContent, setShowContent] = useState(false)

    useEffect(() => {
        // 确保最少显示0.5秒
        const timer = setTimeout(() => {
            setShowContent(true)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    if (!showContent) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="w-12 select-none h-12 border-4 border-gray-200 border-t-gray-500 rounded-full animate-spin"></div>
            </div>
        )
    }

    return null
}