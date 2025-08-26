'use client'

import { CheckCircle, RadioButtonUnchecked } from '@mui/icons-material'

interface InstanceCardProps {
  title: string
  isSelected: boolean
  onSelect: () => void
  cpu: string
  memory: string
  disk: string
  pricePerHour: string
  pricePerMonth: string
  regions: Array<{
    name: string
    flag: string
    latency: string
    isSelected: boolean
    onSelect: () => void
  }>
  icon?: React.ReactNode
  className?: string
}

export default function InstanceCard({
  title,
  isSelected,
  onSelect,
  cpu,
  memory,
  disk,
  pricePerHour,
  pricePerMonth,
  regions,
  icon,
  className = ''
}: InstanceCardProps) {
  return (
    <div 
      className={`border rounded-lg p-3 cursor-pointer transition-all duration-200 ${
        isSelected 
          ? 'border-[#673AB7] bg-[#E8EAF6]' 
          : 'border-gray-200 hover:border-[#D1C4E9] hover:bg-gray-50'
      } ${className}`}
      onClick={onSelect}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {isSelected ? (
            <CheckCircle className="w-4 h-4 text-[#673AB7]" />
          ) : (
            <RadioButtonUnchecked className="w-4 h-4 text-gray-500" />
          )}
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
          {icon && <span className="text-gray-400">{icon}</span>}
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">{pricePerHour}</div>
          <div className="text-sm font-medium text-gray-900">{pricePerMonth}</div>
        </div>
      </div>

      {/* Specifications */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="text-xs">
          <div className="text-gray-500">CPU</div>
          <div className="font-medium text-gray-900">{cpu}</div>
        </div>
        <div className="text-xs">
          <div className="text-gray-500">内存</div>
          <div className="font-medium text-gray-900">{memory}</div>
        </div>
        <div className="text-xs">
          <div className="text-gray-500">磁盘</div>
          <div className="font-medium text-gray-900">{disk}</div>
        </div>
      </div>

      {/* Regions */}
      {regions.length > 0 && (
        <div className="border-t border-gray-100 pt-2">
          <div className="text-xs text-gray-500 mb-1">可用地区</div>
          <div className="flex flex-wrap gap-1">
            {regions.map((region, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  region.onSelect()
                }}
                className={`flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors ${
                  region.isSelected
                    ? 'bg-[#D1C4E9] text-[#673AB7] border border-[#673AB7]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{region.flag}</span>
                <span>{region.name}</span>
                <span className="text-gray-400">({region.latency})</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
