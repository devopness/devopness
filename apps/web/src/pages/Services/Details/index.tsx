import React, { useEffect, useState } from 'react'
import { navigate, useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useServices } from '../../../redux/services'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'
import { useNotifications } from '../../../app/hooks/notification'

const ServiceDetails = () => {
  const [serviceDetail, setServiceDetail] = useState<Details[]>([])
  const [actionRedirect, setActionRedirect] = useState<boolean>(false)
  const { serviceId } = useParams()

  const { notifyWarning, notifySuccess } = useNotifications()

  const {
    openedService,
    services,
    actions,
    fetchServiceById,
    resetServiceData,
    resetServiceActions
  } = useServices()

  const formatDetailsToComponent = (service: SdkModels.Service) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Service',
        items: [
          { label: 'Name', value: service.name_human_readable, type: DetailsItemTypes.Text },
          { label: 'Version', value: service.version, type: DetailsItemTypes.Text },
          { label: 'Description', value: service.description, type: DetailsItemTypes.Text },
          { label: 'Auto Generated', value: service.auto_generated, type: DetailsItemTypes.Boolean },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: service.updated_at, type: DetailsItemTypes.Date },
          { label: 'Created at', value: service.created_at, type: DetailsItemTypes.Date },
          { label: 'Created by', value: service.created_by_user?.name, type: DetailsItemTypes.Text },
        ]
      },
    ]

    setServiceDetail(detailsToComponent)
  }

  useEffect(() => {
    if (services.success) {
      notifySuccess(services.success)
    } else if (services.error) {
      notifyWarning(services.error)
    }
  }, [services.error, services.success])

  useEffect(() => {
    if (actions.success) {
      resetServiceActions()
      setActionRedirect(true)
      fetchServiceById(serviceId)
    } else if (actions.error) {
      notifyWarning(actions.error)
      resetServiceActions()
    }
  }, [actions.error, actions.success])

  useEffect(() => {
    if (openedService.error) {
      notifyWarning(openedService.error.message)
    }
  }, [openedService.error])

  useEffect(() => {
    if (openedService.data) {
      if (actionRedirect) {
        navigate(`actions/${openedService.data.last_action?.id}`)
      } else {
        formatDetailsToComponent(openedService.data)
      }
    }
  }, [openedService.data])

  useEffect(() => {
    fetchServiceById(serviceId)

    return () => {
      resetServiceData()
    }
  }, [])

  return (<ViewDetails data={serviceDetail} />)
}

export default ServiceDetails
