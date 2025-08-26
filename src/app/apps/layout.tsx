'use client'

import TopNavi from './top-navi'

export default function AppsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col h-full">
            <TopNavi />
            {children}
        </div>
    )
}