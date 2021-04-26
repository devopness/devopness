import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import useLocation from 'src/hooks/useLocation'
import { useNotifications } from '../../../hooks/notification'
import { useServices } from '../../../redux/services'

import ViewDetails, {
  Details,
  DetailsItemTypes,
} from '../../../components/ViewDetails'

const ServiceDetails = () => {
  const [serviceDetail, setServiceDetail] = useState<Details[]>([])
  const { navigate } = useLocation()

  const { notifySuccess, notifyWarning } = useNotifications()

  const { openedService, actions, resetServiceActions } = useServices()

  const formatDetailsToComponent = (service: SdkModels.Service) => {
    let createdByUsername: string | undefined

    if (service.created_by_user) {
      createdByUsername = service.created_by_user.name
    }

    const detailsToComponent: Details[] = [
      {
        category: 'Service',
        items: [
          {
            label: 'Name',
            value: service.type_human_readable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Version',
            value: service.version,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Description',
            value: service.description,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Auto Generated',
            value: service.auto_generated,
            type: DetailsItemTypes.Boolean,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: service.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: service.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: createdByUsername,
            type: DetailsItemTypes.Text,
          },
        ],
      },
    ]

    setServiceDetail(detailsToComponent)
  }

  useEffect(() => {
    if (actions.success) {
      notifySuccess(actions.success)
      if (actions.actionId) {
        navigate(`/actions/${actions.actionId}`)
      }
    } else if (actions.error) {
      notifyWarning(actions.error)
    }
    return () => {
      resetServiceActions()
    }
  }, [actions.error, actions.success])

  useEffect(() => {
    openedService.data && formatDetailsToComponent(openedService.data)
  }, [openedService.data])

  return <ViewDetails data={serviceDetail} />
}

export default ServiceDetails
