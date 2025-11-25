'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import type { GolangLibraryTabProps } from './GolangLibraryTab'

type CategoryId = 'web' | 'database' | 'grpc'
type SectionId = 'all' | CategoryId

interface GolangLibraryTabsProps {
  children: React.ReactNode
  defaultCategory?: SectionId
  defaultLibrary?: string
}

interface LibraryTab extends GolangLibraryTabProps {
  content: React.ReactNode
}

const categoryLabels: Record<CategoryId, string> = {
  web: 'Web Frameworks',
  database: 'Databases & Caches',
  grpc: 'gRPC',
}

const getTabsFromChildren = (children: React.ReactNode): LibraryTab[] => {
  const childArray = React.Children.toArray(children)
  return childArray
    .filter((child): child is React.ReactElement<GolangLibraryTabProps> =>
      React.isValidElement(child)
    )
    .map((child) => ({
      value: child.props.value,
      label: child.props.label,
      category: child.props.category,
      content: child.props.children,
      children: child.props.children,
    }))
}

export default function GolangLibraryTabs({
  children,
  defaultCategory = 'all',
  defaultLibrary,
}: GolangLibraryTabsProps) {
  const tabs = useMemo(() => getTabsFromChildren(children), [children])

  const categories: SectionId[] = useMemo(() => {
    const uniqueCategories = Array.from(new Set(tabs.map((tab) => tab.category)))
    return ['all', ...uniqueCategories]
  }, [tabs])

  const initialCategory: SectionId = categories.includes(defaultCategory) ? defaultCategory : 'all'

  const getFilteredTabs = useCallback(
    (category: SectionId) =>
      category === 'all' ? tabs : tabs.filter((tab) => tab.category === category),
    [tabs]
  )

  const resolveInitialLibrary = (): string => {
    const initialTabs = getFilteredTabs(initialCategory)
    if (defaultLibrary) {
      const matching =
        initialTabs.find((tab) => tab.value === defaultLibrary) ||
        tabs.find((tab) => tab.value === defaultLibrary)
      if (matching) {
        return matching.value
      }
    }
    return initialTabs[0]?.value || tabs[0]?.value || ''
  }

  const [activeCategory, setActiveCategory] = useState<SectionId>(initialCategory)
  const [activeLibrary, setActiveLibrary] = useState<string>(resolveInitialLibrary)

  const filteredTabs = useMemo(
    () => getFilteredTabs(activeCategory),
    [getFilteredTabs, activeCategory]
  )

  useEffect(() => {
    if (tabs.length === 0) {
      return
    }

    if (filteredTabs.length === 0) {
      setActiveCategory('all')
      return
    }

    if (!filteredTabs.some((tab) => tab.value === activeLibrary)) {
      setActiveLibrary(filteredTabs[0].value)
    }
  }, [filteredTabs, activeLibrary, setActiveCategory, tabs.length])

  if (tabs.length === 0) {
    return null
  }

  const activeTab = filteredTabs.find((tab) => tab.value === activeLibrary) ?? filteredTabs[0]

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-current={activeCategory === category ? 'true' : undefined}
            className={`inline-block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              activeCategory === category
                ? 'bg-signoz_robin-500 text-white shadow-sm dark:bg-signoz_robin-400'
                : 'border border-signoz_vanilla-300 bg-signoz_vanilla-100 text-signoz_ink-200 hover:border-signoz_robin-400 hover:text-signoz_ink-100 dark:border-signoz_ink-200 dark:bg-signoz_ink-400 dark:text-signoz_vanilla-200 dark:hover:text-white'
            }`}
          >
            {category === 'all' ? 'All' : categoryLabels[category]}
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {filteredTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveLibrary(tab.value)}
            aria-current={activeLibrary === tab.value ? 'true' : undefined}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              activeLibrary === tab.value
                ? 'bg-signoz_robin-50 border-signoz_robin-500 text-signoz_robin-600 dark:border-signoz_robin-300 dark:bg-signoz_robin-300/20 dark:text-white'
                : 'border-signoz_vanilla-300 bg-white text-signoz_ink-200 hover:border-signoz_robin-400 hover:text-signoz_ink-100 dark:border-signoz_ink-300 dark:bg-signoz_ink-400 dark:text-signoz_vanilla-200 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab ? (
        <div className="rounded-2xl border border-signoz_vanilla-400 bg-signoz_vanilla-100 p-6 shadow-sm dark:border-signoz_ink-200 dark:bg-signoz_ink-400">
          <div className="mb-4 flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-signoz_robin-500 dark:text-signoz_robin-300">
              {categoryLabels[activeTab.category]}
            </p>
            <h3 className="text-2xl font-semibold text-signoz_ink-200 dark:text-white">
              {activeTab.label}
            </h3>
          </div>
          <div className="space-y-6 [&>*:first-child]:mt-0 [&_code]:text-inherit [&_p]:text-base [&_p]:text-signoz_ink-200 dark:[&_p]:text-signoz_vanilla-200 [&_pre]:mt-0 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-signoz_ink-200 [&_pre]:bg-signoz_ink-400 [&_pre]:text-signoz_vanilla-100">
            {activeTab.content}
          </div>
        </div>
      ) : null}
    </div>
  )
}
