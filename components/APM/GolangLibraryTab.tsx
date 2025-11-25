import React from 'react'

export interface GolangLibraryTabProps {
  value: string
  label: string
  category: 'web' | 'database' | 'grpc'
  children: React.ReactNode
}

export default function GolangLibraryTab({ children }: GolangLibraryTabProps) {
  return <>{children}</>
}
