'use client'

import React, { useState } from 'react'
import { SiGo } from 'react-icons/si'
import { TbDatabase, TbWorldWww, TbApi } from 'react-icons/tb'
import { BiServer } from 'react-icons/bi'
import { FaNetworkWired } from 'react-icons/fa'
import IconCardGrid from '../Card/IconCardGrid'

type SectionId = 'all' | 'web' | 'database' | 'grpc'

interface GolangInstrumentationListicleProps {
  category?: SectionId
}

export default function GolangInstrumentationListicle({
  category = 'all',
}: GolangInstrumentationListicleProps) {
  const sections: { id: SectionId; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web Frameworks' },
    { id: 'database', label: 'Databases & Caches' },
    { id: 'grpc', label: 'gRPC' },
  ]

  const [activeSection, setActiveSection] = useState<SectionId>(
    category === 'all' ? 'all' : category
  )

  const NavigationPills = () => (
    <div className="mb-8 flex flex-wrap gap-2">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => setActiveSection(section.id)}
          aria-current={activeSection === section.id ? 'true' : undefined}
          aria-label={`View ${section.label} instrumentation`}
          className={`inline-block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeSection === section.id
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {section.label}
        </button>
      ))}
    </div>
  )

  const renderWebSection = () => (
    <div className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold">Web Frameworks</h2>
      <IconCardGrid
        cards={[
          {
            name: 'net/http',
            href: '/docs/instrumentation/golang/net-http',
            icon: <SiGo className="h-7 w-7 text-cyan-500" />,
            clickName: 'net/http Instrumentation Link',
          },
          {
            name: 'Gin',
            href: '/docs/instrumentation/golang/gin',
            icon: <TbWorldWww className="h-7 w-7 text-blue-500" />,
            clickName: 'Gin Instrumentation Link',
          },
          {
            name: 'Echo',
            href: '/docs/instrumentation/golang/echo',
            icon: <BiServer className="h-7 w-7 text-indigo-500" />,
            clickName: 'Echo Instrumentation Link',
          },
          {
            name: 'Fiber',
            href: '/docs/instrumentation/golang/fiber',
            icon: <FaNetworkWired className="h-7 w-7 text-purple-500" />,
            clickName: 'Fiber Instrumentation Link',
          },
          {
            name: 'Chi',
            href: '/docs/instrumentation/golang/chi',
            icon: <TbApi className="h-7 w-7 text-green-500" />,
            clickName: 'Chi Instrumentation Link',
          },
          {
            name: 'Gorilla Mux',
            href: '/docs/instrumentation/golang/gorilla',
            icon: <BiServer className="h-7 w-7 text-orange-500" />,
            clickName: 'Gorilla Mux Instrumentation Link',
          },
        ]}
        sectionName="Go Web Frameworks Section"
        gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
      />
    </div>
  )

  const renderDatabaseSection = () => (
    <div className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold">Databases & Caches</h2>
      <IconCardGrid
        cards={[
          {
            name: 'database/sql',
            href: '/docs/instrumentation/golang/database-sql',
            icon: <TbDatabase className="h-7 w-7 text-blue-600" />,
            clickName: 'database/sql Instrumentation Link',
          },
          {
            name: 'GORM',
            href: '/docs/instrumentation/golang/gorm',
            icon: <TbDatabase className="h-7 w-7 text-purple-600" />,
            clickName: 'GORM Instrumentation Link',
          },
          {
            name: 'MongoDB',
            href: '/docs/instrumentation/golang/mongo',
            icon: <TbDatabase className="h-7 w-7 text-green-600" />,
            clickName: 'MongoDB Instrumentation Link',
          },
          {
            name: 'Redis',
            href: '/docs/instrumentation/golang/redis',
            icon: <TbDatabase className="h-7 w-7 text-red-600" />,
            clickName: 'Redis Instrumentation Link',
          },
        ]}
        sectionName="Go Databases Section"
        gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
      />
    </div>
  )

  const renderGrpcSection = () => (
    <div className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold">gRPC</h2>
      <IconCardGrid
        cards={[
          {
            name: 'gRPC Server',
            href: '/docs/instrumentation/golang/grpc-server',
            icon: <TbApi className="h-7 w-7 text-blue-500" />,
            clickName: 'gRPC Server Instrumentation Link',
          },
          {
            name: 'gRPC Client',
            href: '/docs/instrumentation/golang/grpc-client',
            icon: <TbApi className="h-7 w-7 text-cyan-500" />,
            clickName: 'gRPC Client Instrumentation Link',
          },
        ]}
        sectionName="Go gRPC Section"
        gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
      />
    </div>
  )

  return (
    <div>
      <NavigationPills />

      {(activeSection === 'all' || activeSection === 'web') && renderWebSection()}
      {(activeSection === 'all' || activeSection === 'database') && renderDatabaseSection()}
      {(activeSection === 'all' || activeSection === 'grpc') && renderGrpcSection()}
    </div>
  )
}
