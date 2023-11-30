import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { VariablePageBaseParams } from '../types'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useVariable } from 'src/services/hooks/variables'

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
        category: 'Variable',
        items: [
          {
            label: 'Target',
            value: configFile.target,
            type: DetailsItemTypes.Text,
          },
          { label: 'Key', value: configFile.key, type: DetailsItemTypes.Text },
          {
            label: 'Value',
            value: configFile.value,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Type',
            value: configFile.type,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: configFile.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: configFile.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: configFile.created_by_user?.name,
            type: DetailsItemTypes.Text,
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
