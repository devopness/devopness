import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useServices } from 'src/redux/services'

const ServiceDetails = () => {
  const [
    serviceDetails,
    setServiceDetails,
  ] = useState<Details[]>([])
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

    setServiceDetails(detailsToComponent)
  }

  useEffect(() => {
    if (actions.success) {
      notifySuccess(actions.success)
      if (actions.actionId) {
        navigate(`/actions/${actions.actionId}`)
      }
    }
    return () => {
      resetServiceActions()
    }
  }, [
    actions.error,
    actions.success,
  ])

  useEffect(() => {
    openedService.data && formatDetailsToComponent(openedService.data)
  }, [
    openedService.data,
  ])

  return (
    <>
      {openedService.loading && <Loading />}
      {!openedService.loading && <ViewDetails data={serviceDetails} />}
    </>
  )
}

export default ServiceDetails
