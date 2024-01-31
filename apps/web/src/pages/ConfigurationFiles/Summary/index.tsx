import React from 'react'

import { useParams } from '@reach/router'

import type { ConfigFilesPageBaseParams } from 'src/pages/ConfigurationFiles/types'
import { VariablesSummaryTable as FilesSummaryTable } from 'src/pages/Variables/Summary'

type ConfigFilesSummaryPageParams = ConfigFilesPageBaseParams

function ConfigurationFilesSummaryPage() {
  const params = useParams<ConfigFilesSummaryPageParams>()

  return (
    <FilesSummaryTable
      {...params}
      type="file"
    />
  )
}

export { ConfigurationFilesSummaryPage }
