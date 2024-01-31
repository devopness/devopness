import React, { useState } from 'react'

import { Tabs, Tab } from './styled'

type ResourceTabsProps = {
  /**
   * Tabs to be rendered
   *
   * - When data has only one tab, Tabs selector becomes hidden
   * - When data is empty, this component returns null
   */
  data: Array<{ label: string; component: React.ReactNode }>
}

function ResourceTabs({ data: tabsData }: ResourceTabsProps) {
  const [
    tabIndex,
    setTabIndex,
  ] = useState(0)

  if (tabsData.length === 0) return null

  if (tabsData.length === 1) return tabsData.at(0)?.component

  return (
    <>
      <Tabs
        value={tabIndex}
        variant="scrollable"
        scrollButtons="on"
      >
        {tabsData.map(({ label }, index) => (
          <Tab
            label={label}
            onClick={() => setTabIndex(index)}
          />
        ))}
      </Tabs>
      {tabsData.at(tabIndex)?.component}
    </>
  )
}

export { ResourceTabs }
