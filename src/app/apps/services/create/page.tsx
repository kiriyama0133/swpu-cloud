'use client'

import { ArrowBack, KeyboardArrowDown, GitHub, Info } from '@mui/icons-material'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import InstanceCard from './components/instance-card'
import InstanceTypeTabs from './components/instance-type-tabs'

// 这是一个客户端组件，接收 searchParams
export default function CreateServicePage({ searchParams }: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const router = useRouter()
  const [imageUrl, setImageUrl] = useState('docker.io/koyeb/demo:latest')
  const [registry, setRegistry] = useState('No credential (optional)')
  const [githubUrl, setGithubUrl] = useState('https://github.com/koyeb/example-golang')

  // 使用 async/await 来处理 searchParams
  const [params, setParams] = useState<{ [key: string]: string | string[] | undefined }>({})
  
  // 在组件挂载时解析 searchParams
  useEffect(() => {
    searchParams.then(resolvedParams => {
      setParams(resolvedParams)
    })
  }, [searchParams])

  const step = params['step'] as string || 'importProject'
  const serviceType = params['service_type'] as string || 'web'
  const deploymentType = params['type'] as string || 'github'

  const getStepTitle = () => {
    switch (step) {
      case 'importProject':
        return '导入项目'
      case 'configureService':
        return '选择实例和地区'
      case 'deploy':
        return '部署'
      default:
        return '步骤'
    }
  }

  const getStepDescription = () => {
    switch (step) {
      case 'importProject':
        if (deploymentType === 'github') {
          return '导入您想要部署的GitHub仓库或使用现有的公共仓库'
        } else {
          return '部署Docker镜像'
        }
      case 'configureService':
        return '选择实例和地区进行部署'
      case 'deploy':
        return '部署您的服务'
      default:
        return ''
    }
  }

  const getCurrentStep = () => {
    switch (step) {
      case 'importProject':
        return 1
      case 'configureService':
        return 2
      case 'deploy':
        return 3
      default:
        return 1
    }
  }

  // 处理下一步逻辑
  const handleNextStep = () => {
    const currentStep = step
    const nextStep = getNextStep(currentStep)
    
    if (nextStep) {
      const newUrl = `/apps/services/create?step=${nextStep}&service_type=${serviceType}&type=${deploymentType}`
      router.push(newUrl)
    } else {
      // 如果是最后一步，执行部署逻辑
      console.log('Deploying service...')
      // 这里可以添加实际的部署逻辑
    }
  }

  // 处理返回逻辑
  const handleBackStep = () => {
    const currentStep = step
    const prevStep = getPrevStep(currentStep)
    
    if (prevStep) {
      const newUrl = `/apps/services/create?step=${prevStep}&service_type=${serviceType}&type=${deploymentType}`
      router.push(newUrl)
    } else {
      // 如果是第一步，返回服务选择页面
      router.push('/apps/services')
    }
  }

  // 获取下一步
  const getNextStep = (currentStep: string) => {
    switch (currentStep) {
      case 'importProject':
        return 'configureService'
      case 'configureService':
        return 'deploy'
      case 'deploy':
        return null // 最后一步
      default:
        return 'importProject'
    }
  }

  // 获取上一步
  const getPrevStep = (currentStep: string) => {
    switch (currentStep) {
      case 'importProject':
        return null // 第一步
      case 'configureService':
        return 'importProject'
      case 'deploy':
        return 'configureService'
      default:
        return 'importProject'
    }
  }

  // 获取下一步按钮文本
  const getNextButtonText = () => {
    switch (step) {
      case 'importProject':
        return '下一步'
      case 'configureService':
        return '下一步'
      case 'deploy':
        return '部署'
      default:
        return '下一步'
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">创建新服务</h1>
          <p className="text-gray-600">{getStepDescription()}</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center mb-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#673AB7] transition-all duration-300"
                style={{ width: `${(getCurrentStep() / 3) * 100}%` }}
              ></div>
            </div>
          </div>
          <p className="text-sm text-gray-600">{getStepTitle()} {getCurrentStep()} / 3</p>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* 条件渲染：根据 step 和 deploymentType 的值显示不同的内容 */}
          {step === 'importProject' && deploymentType === 'github' && (
            <GitHubImportComponent 
              githubUrl={githubUrl}
              setGithubUrl={setGithubUrl}
              serviceType={serviceType}
            />
          )}
          {step === 'importProject' && deploymentType === 'docker' && (
            <DockerImportComponent 
              imageUrl={imageUrl}
              setImageUrl={setImageUrl}
              registry={registry}
              setRegistry={setRegistry}
              serviceType={serviceType}
            />
          )}
          {step === 'configureService' && <ConfigureServiceComponent serviceType={serviceType} />}
          {step === 'deploy' && <DeployComponent serviceType={serviceType} deploymentType={deploymentType} />}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button 
              className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
              onClick={handleBackStep}
            >
              <ArrowBack className="w-4 h-4 mr-2" />
              {getPrevStep(step) ? '返回' : '取消'}
            </button>
            <button 
              className="px-6 py-2 text-white bg-[#673AB7] rounded-lg hover:bg-[#5E35B1] transition-colors"
              onClick={handleNextStep}
            >
              {getNextButtonText()}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// GitHub导入组件
const GitHubImportComponent = ({ 
  githubUrl, 
  setGithubUrl, 
  serviceType 
}: {
  githubUrl: string
  setGithubUrl: (value: string) => void
  serviceType: string
}) => {
  return (
    <div className="space-y-8">
      {/* Connect to GitHub */}
      <div className="border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">连接到GitHub</h3>
        <p className="text-gray-600 mb-6 text-center">
          安装GitHub应用程序以允许Koyeb访问并部署您的GitHub仓库
        </p>
        <div className="flex justify-center">
          <button className="flex items-center px-6 py-3 bg-[#673AB7] text-white rounded-lg hover:bg-[#5E35B1] transition-colors">
            <GitHub className="w-5 h-5 mr-2" />
            安装GitHub应用程序
          </button>
        </div>
      </div>

      {/* Public GitHub repository */}
      <div className="border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">公共GitHub仓库</h3>
        <p className="text-gray-600 mb-4">
          使用公共仓库通过输入下面的URL。使用公共仓库时，自动部署等功能不可用。
        </p>
        <div className="flex space-x-3">
          <input
            type="text"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#673AB7] focus:border-transparent"
            placeholder="https://github.com/koyeb/example-golang"
          />
          <button className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors">
            导入
          </button>
        </div>
      </div>
    </div>
  )
}

// Docker导入组件
const DockerImportComponent = ({ 
  imageUrl, 
  setImageUrl, 
  registry, 
  setRegistry, 
  serviceType 
}: {
  imageUrl: string
  setImageUrl: (value: string) => void
  registry: string
  setRegistry: (value: string) => void
  serviceType: string
}) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">部署Docker镜像</h2>
      
      <div className="space-y-6">
        {/* Image Input Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image
          </label>
          <p className="text-sm text-gray-600 mb-3">
            您想要部署的Docker镜像和标签
          </p>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#673AB7] focus:border-transparent"
            placeholder="docker.io/koyeb/demo:latest"
          />
        </div>

        {/* Registry Input Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            注册表
          </label>
          <p className="text-sm text-gray-600 mb-3">
            如果您的镜像私有，创建或选择注册表配置密钥以允许Koyeb拉取您的镜像
          </p>
          <div className="relative">
            <select
              value={registry}
              onChange={(e) => setRegistry(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#673AB7] focus:border-transparent appearance-none bg-white"
            >
              <option value="No credential (optional)">无凭证 (可选)</option>
              <option value="Docker Hub">Docker Hub</option>
              <option value="GitHub Container Registry">GitHub Container Registry</option>
              <option value="Google Container Registry">Google Container Registry</option>
            </select>
            <KeyboardArrowDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  )
}

// 第二步：配置服务组件
const ConfigureServiceComponent = ({ serviceType }: { serviceType: string }) => {
  const [activeTab, setActiveTab] = useState('cpu-eco')
  const [selectedInstance, setSelectedInstance] = useState('free')
  const [selectedRegion, setSelectedRegion] = useState('frankfurt')

  // 实例数据
  const instances = {
    'cpu-eco': [
      {
        id: 'free',
        title: 'Free',
        cpu: '0.1 vCPU',
        memory: '512 MB RAM',
        disk: '2 GB Disk',
        pricePerHour: '$0.00/h',
        pricePerMonth: '$0.00/month',
        regions: [
          {
            name: 'Frankfurt',
            flag: '🇩🇪',
            latency: '1,576ms',
            isSelected: selectedRegion === 'frankfurt',
            onSelect: () => setSelectedRegion('frankfurt')
          },
          {
            name: 'Washington, D.C',
            flag: '🇺🇸',
            latency: '608ms',
            isSelected: selectedRegion === 'washington',
            onSelect: () => setSelectedRegion('washington')
          }
        ]
      },
      {
        id: 'enano',
        title: 'eNano',
        cpu: '0.1 vCPU',
        memory: '256 MB RAM',
        disk: '2 GB Disk',
        pricePerHour: '$0.0022/h',
        pricePerMonth: '$1.61/month',
        regions: []
      },
      {
        id: 'emicro',
        title: 'eMicro',
        cpu: '0.25 vCPU',
        memory: '512 MB RAM',
        disk: '4 GB Disk',
        pricePerHour: '$0.0036/h',
        pricePerMonth: '$2.68/month',
        regions: []
      }
    ]
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">选择实例和地区</h2>
      
      {/* Information Banner */}
      {/* <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-800">
            Free实例可以部署在Frankfurt或Washington, D.C，不支持扩展。选择其他实例以访问更多功能和地区。
          </p>
        </div>
      </div> */}

      {/* Instance Type Tabs */}
      <InstanceTypeTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Instance Cards */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {instances[activeTab as keyof typeof instances]?.map((instance) => (
          <InstanceCard
            key={instance.id}
            title={instance.title}
            isSelected={selectedInstance === instance.id}
            onSelect={() => setSelectedInstance(instance.id)}
            cpu={instance.cpu}
            memory={instance.memory}
            disk={instance.disk}
            pricePerHour={instance.pricePerHour}
            pricePerMonth={instance.pricePerMonth}
            regions={instance.regions}
          />
        ))}
      </div>
    </div>
  )
}

// 第三步：部署组件
const DeployComponent = ({ serviceType, deploymentType }: { serviceType: string; deploymentType: string }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">部署您的服务</h2>
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-medium text-gray-900 mb-2">部署总结</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p>服务类型: {serviceType}</p>
          <p>部署类型: {deploymentType}</p>
          <p>环境: 生产环境</p>
          <p>Region: US East (N. Virginia)</p>
        </div>
      </div>
    </div>
  )
}
