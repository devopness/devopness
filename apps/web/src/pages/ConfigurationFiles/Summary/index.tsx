import React from 'react'

import { useParams } from '@reach/router'

import type { ConfigFilesPageBaseParams } from 'src/pages/ConfigurationFiles/types'
import { VariablesSummaryTable } from 'src/pages/Variables/Summary'

type ConfigFilesSummaryPageParams = ConfigFilesPageBaseParams

function ConfigurationFilesSummaryPage() {
  const params = useParams<ConfigFilesSummaryPageParams>()
  return <FilesSummaryTable {...params} />
}

function FilesSummaryTable(
  props: Omit<
    React.ComponentPropsWithoutRef<typeof VariablesSummaryTable>,
    'type'
  >
) {
  return (
    <VariablesSummaryTable
      {...props}
      type="file"
    />
  )
}

export { ConfigurationFilesSummaryPage, FilesSummaryTable }
