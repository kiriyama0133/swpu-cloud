'use client'

import { Park, Star, RocketLaunch } from '@mui/icons-material'

interface InstanceTypeTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function InstanceTypeTabs({ activeTab, onTabChange }: InstanceTypeTabsProps) {
  const tabs = [
    { id: 'cpu-eco', label: 'CPU Eco', icon: <Park className="w-4 h-4" /> },
    { id: 'cpu-standard', label: 'CPU Standard', icon: <Star className="w-4 h-4" /> },
    { id: 'gpu', label: 'GPU', icon: <RocketLaunch className="w-4 h-4" /> }
  ]

  return (
    <div className="border-b border-gray-200 mb-6">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === tab.id
                ? 'border-[#673AB7] text-[#673AB7]'
                : 'border-transparent text-gray-500 hover:text-[#673AB7] hover:border-[#D1C4E9]'
            }`}
          >
            <span className={activeTab === tab.id ? 'text-[#673AB7]' : 'text-gray-500'}>
              {tab.icon}
            </span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
