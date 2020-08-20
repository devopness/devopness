import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useEnvironments } from 'app/redux/environments'
import ViewDetails from '../../../components/ViewDetails'

const EnvironmentDetails = (props) => {
  const [environmentDetail, setEnvironmentDetail] = useState([])
  const { environmentId } = useParams()

  const { openedEnvironment, fetchEnvironmentsById, resetEnvironmentData } = useEnvironments()

  const formatDetailsToComponent = (environment) => {
    const detailsToComponent = [
      {
        category: 'Environment',
        items: [
          { label: 'Name', value: environment.name, type: 'text' },
          { label: 'Type', value: environment.type, type: 'text' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: environment.created_at, type: 'date' },
          { label: 'Updated at', value: environment.updated_at, type: 'date' },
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
