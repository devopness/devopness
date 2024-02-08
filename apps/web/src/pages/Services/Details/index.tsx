import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useServices } from 'src/redux/services'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

function ServiceDetails() {
  const [
    serviceDetails,
    setServiceDetails,
  ] = useState<Details[]>([])
  const { navigate } = useLocation()

  const { notifySuccess } = useNotifications()

  const { openedService, actions, resetServiceActions } = useServices()

  const formatDetailsToComponent = (service: SdkModels.Service) => {
    let createdByUsername: string | undefined

    if (service.created_by_user) {
      createdByUsername = service.created_by_user.name
    }

    const detailsToComponent: Details[] = [
      {
        label: 'Service',
        items: [
          {
            label: 'Name',
            value: service.type_human_readable,
          },
          {
            label: 'Version',
            value: service.version ?? undefined,
          },
          {
            label: 'Description',
            value: service.description ?? undefined,
          },
          {
            label: 'Auto Generated',
            value: service.auto_generated,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(service.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(service.created_at),
          },
          {
            label: 'Created by',
            value: createdByUsername,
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
