import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { VariablePageBaseParams } from '../types'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useVariable } from 'src/services/hooks/variables'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

type ConfigFileDetailsParams = {
  variableId: string
} & Partial<VariablePageBaseParams>

function ConfigurationFileDetails() {
  const { variableId } = useParams<ConfigFileDetailsParams>()

  const [
    ConfigurationFileDetails,
    setConfigurationFileDetails,
  ] = useState<Details[]>([])

  const { data: configFile, isLoading } = useVariable(Number(variableId))

  const formatDetailsToComponent = (configFile: SdkModels.Variable) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Variable',
        items: [
          {
            label: 'Target',
            value: configFile.target,
          },
          { label: 'Key', value: configFile.key },
          {
            label: 'Value',
            value: configFile.value,
          },
          {
            label: 'Type',
            value: configFile.type,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(configFile.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(configFile.created_at),
          },
          {
            label: 'Created by',
            value: configFile.created_by_user?.name,
          },
        ],
      },
    ]

    setConfigurationFileDetails(detailsToComponent)
  }

  useEffect(() => {
    configFile && formatDetailsToComponent(configFile)
  }, [
    configFile,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={ConfigurationFileDetails} />
}

export default ConfigurationFileDetails
