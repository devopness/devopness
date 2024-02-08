import React, { useMemo } from 'react'

import { useParams } from '@reach/router'

import type { ConfigFilesPageBaseParams } from '../types'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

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
        label: 'Configuration File',
        items: [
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
  }, [
    configFile,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={detailsToComponent} />
}

export default ConfigurationFileDetails
