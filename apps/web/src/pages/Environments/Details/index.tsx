import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { SdkModels } from '@devopness/sdk-js'

import { useEnvironments } from '../../../app/redux/environments'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'

const EnvironmentDetails = () => {
  const [environmentDetail, setEnvironmentDetail] = useState<Details[]>([])
  const { environmentId } = useParams()

  const {
    openedEnvironment,
    fetchEnvironmentsById,
    resetEnvironmentData
  } = useEnvironments()

  const formatDetailsToComponent = (environment: SdkModels.Environment) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Environment',
        items: [
          { label: 'Name', value: environment.name, type: DetailsItemTypes.Text },
          { label: 'Type', value: environment.type, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: environment.created_at, type: DetailsItemTypes.Date },
          { label: 'Updated at', value: environment.updated_at, type: DetailsItemTypes.Date },
        ]
      },
    ]

    setEnvironmentDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedEnvironment.data) {
      formatDetailsToComponent(openedEnvironment.data)
    }

    return () => {
      setEnvironmentDetail([])
    }
  }, [openedEnvironment.data])

  useEffect(() => {
    resetEnvironmentData()
    fetchEnvironmentsById(environmentId)

    return () => {
      setEnvironmentDetail([])
    }
  }, [])

  return (<ViewDetails data={environmentDetail} />)
}

export default EnvironmentDetails
