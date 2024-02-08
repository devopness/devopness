import React from 'react'

import { Tabs, Tab } from './styled'

type ResourceTabsProps = {
  /**
   * Tabs to be rendered
   *
   * - When data has only one tab, Tabs selector becomes hidden
   * - When data is empty, this component returns null
   */
  data: Array<{ label: string; component: React.ReactNode }>
  currentTabIndex: number
  onTabClick?: (event: { index: number; label: string }) => void
}

function ResourceTabs({
  data: tabsData,
  currentTabIndex,
  onTabClick = (_event) => null,
}: ResourceTabsProps) {
  if (tabsData.length === 0) return null

  if (tabsData.length === 1) return tabsData.at(0)?.component

  return (
    <>
      <Tabs
        value={currentTabIndex}
        variant="scrollable"
        scrollButtons="on"
      >
        {tabsData.map(({ label }, index) => (
          <Tab
            label={label}
            onClick={() => onTabClick({ index, label })}
          />
        ))}
      </Tabs>
      {tabsData.at(currentTabIndex)?.component}
    </>
  )
}

export { ResourceTabs }
