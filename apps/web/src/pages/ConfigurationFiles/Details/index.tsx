import React, { useMemo } from 'react'

import { useParams } from '@reach/router'

import type { ConfigFilesPageBaseParams } from '../types'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'

type ConfigFileDetailsParams = ConfigFilesPageBaseParams & {
  configFileId: string
}
function ConfigurationFileDetails() {
  const { configFileId } = useParams<ConfigFileDetailsParams>()

  const { data: configFile, isLoading } = useConfigFile(int(configFileId))

  const detailsToComponent: Details[] = useMemo(() => {
    if (!configFile) return []

    return [
      {
        category: 'Configuration File',
        items: [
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
  }, [
    configFile,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={detailsToComponent} />
}

export default ConfigurationFileDetails
