import type { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useService } from 'src/services/hooks/service'
import { formatDateTime } from 'src/utils/timeFormatters'

function ServiceDetails() {
  const { serviceId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/services/$serviceId/',
  })
  const { data: service, isLoading } = useService(serviceId)

  const formatDetailsToComponent = (
    service: SdkModels.Service | undefined
  ): Details[] => {
    if (!service) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Service',
        items: [
          {
            label: 'Type',
            value: service.type ?? '-',
          },
          {
            label: 'Version',
            value: service.version ?? '-',
          },
          {
            label: 'Auto Start',
            value: service.auto_start ? 'Yes' : 'No',
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(service.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(service.updated_at),
          },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoading || !service) {
    return <Loading />
  }

  return <ViewDetails data={formatDetailsToComponent(service)} />
}

export { ServiceDetails }
