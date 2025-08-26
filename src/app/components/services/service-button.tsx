'use client'

import { GitHub, Storage } from '@mui/icons-material'

function ServiceButton({ icon, title, description, onClick }: {
    icon: React.ReactNode
    title: string
    description: string
    onClick?: () => void
}) {
    return (
        <div 
            className="bg-gray-50 rounded-lg p-4 cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:shadow-md"
            onClick={onClick}
        >
            <div className="flex items-start space-x-3">
                <div className="bg-gray-200 rounded-lg p-2 flex-shrink-0">
                    {icon}
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
                    <p className="text-gray-600 text-xs mt-1 leading-relaxed">{description}</p>
                </div>
            </div>
        </div>
    )
}

export default function ServiceButtons({ 
    onGitHubClick, 
    onDockerClick,
    githubDescription = "Connect, build and deploy your code from a GitHub repository",
    dockerDescription = "Deploy docker images from any public or private registries"
}: {
    onGitHubClick?: () => void
    onDockerClick?: () => void
    githubDescription?: string
    dockerDescription?: string
}) {
    return (
        <div className="flex space-x-4">
            <ServiceButton
                icon={<GitHub className="w-5 h-5 text-gray-700" />}
                title="GitHub"
                description={githubDescription}
                onClick={onGitHubClick}
            />
            <ServiceButton
                icon={<Storage className="w-5 h-5 text-gray-700" />}
                title="Docker"
                description={dockerDescription}
                onClick={onDockerClick}
            />
        </div>
    )
}
