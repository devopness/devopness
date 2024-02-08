import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useApplication from 'src/services/hooks/application'
import { formatDateTime } from 'src/utils/timeFormatters'

type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

interface ApplicationDetailsProps {
  applicationId: string
}

function ApplicationDetails({ applicationId }: ApplicationDetailsProps) {
  const [
    applicationDetails,
    setApplicationDetails,
  ] = useState<Details[]>([])

  const { data: application, isLoading } = useApplication(
    parseInt(applicationId || '')
  )

  const formatDetailsToComponent = (application: SdkModels.Application) => {
    let providerHumanReadable:
      | SdkModels.SourceProviderDisplayableName
      | undefined
    let providerUserNickname: string | undefined

    if (application.source_provider) {
      providerHumanReadable =
        application.source_provider.provider_human_readable
      providerUserNickname = application.source_provider.provider_user_nickname
    }

    const detailsToComponent: Details[] = [
      {
        label: 'Application',
        items: [
          {
            label: 'Name',
            value: application.name,
          },
          {
            label: 'Application type',
            value: application.type,
          },
          {
            label: 'Domain-name',
            value: application.domain_name,
            url: `http://${application.domain_name}`,
          },
        ],
      },
      {
        label: 'Repository',
        items: [
          {
            label: 'Source provider',
            value: providerHumanReadable,
          },
          {
            label: 'Source provider user',
            value: providerUserNickname,
          },
          {
            label: 'Repository',
            value: application.repository,
          },
        ],
      },
      {
        label: 'Environment',
        items: [
          {
            label: 'Environment',
            value: application.environment?.name,
          },
          {
            label: 'Type',
            value: application.environment?.type,
          },
        ],
      },
      {
        label: 'Stack',
        items: [
          {
            label: 'Stack',
            value: application.programming_language,
          },
          {
            label: 'Engine version',
            value: application.engine_version,
          },
          {
            label: 'Installing dependencies for production',
            value: application.install_dependencies_prod,
          },
          {
            label: 'Installing dependencies for dev',
            value: application.install_dependencies_dev,
          },
        ],
      },
      {
        label: 'Structure',
        items: [
          {
            label: 'Root directory',
            value: application.root_directory,
          },
          {
            label: 'Public directory',
            value: application.public_directory,
          },
        ],
      },
      {
        label: 'Deployment',
        items: [
          {
            label: 'Entrypoint / Startup command',
            value: application.entrypoint,
          },
          {
            label: 'Private listening address',
            value: application.listening_address,
          },
          {
            label: 'Push to deploy',
            value: application.push_to_deploy,
          },
          {
            label: 'Default branch',
            value: application.default_branch,
          },
          {
            label: 'Deployments to keep',
            value: application.deployments_keep,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(application.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(application.created_at),
          },
          {
            label: 'Created by',
            value: application.created_by_user?.name,
          },
        ],
      },
    ]

    setApplicationDetails(detailsToComponent)
  }

  useEffect(() => {
    application && formatDetailsToComponent(application)
  }, [
    application,
  ])

  return (
    <>
      {isLoading && <Loading />}
      {!isLoading && <ViewDetails data={applicationDetails} />}
    </>
  )
}

export default ApplicationDetails
