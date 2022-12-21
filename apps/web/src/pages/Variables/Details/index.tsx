import React, { useEffect, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useConfigFile from 'src/services/hooks/configFile'

interface ConfigurationFileDetailProps {
  variableId: string
}

const ConfigurationFileDetails = ({
  variableId,
}: ConfigurationFileDetailProps) => {
  const [ConfigurationFileDetails, setConfigurationFileDetails] = useState<
    Details[]
  >([])

  const { data: configFile, isLoading } = useConfigFile(Number(variableId))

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
    configFile?.data && formatDetailsToComponent(configFile.data)
  }, [configFile?.data])

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <ViewDetails data={ConfigurationFileDetails} />
      )}
    </>
  )
}

export default ConfigurationFileDetails
