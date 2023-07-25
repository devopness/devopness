import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useApplication from 'src/services/hooks/application'

interface ApplicationDetailsProps {
  applicationId: string
}

const ApplicationDetails = ({ applicationId }: ApplicationDetailsProps) => {
  const [
    applicationDetails,
    setApplicationDetails,
  ] = useState<Details[]>([])

  const { data: application, isLoading } = useApplication(
    parseInt(applicationId || '')
  )
  const hasSslCertificate: boolean = Boolean(
    application?.ssl_certificates?.length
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
        category: 'Application',
        items: [
          {
            label: 'Name',
            value: application.name,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Application type',
            value: application.type,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Domain-name',
            value: application.domain_name,
            type: DetailsItemTypes.Url,
            isExternalLink: true,
          },
        ],
      },
      {
        category: 'Repository',
        items: [
          {
            label: 'Source provider',
            value: providerHumanReadable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Source provider user',
            value: providerUserNickname,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Repository',
            value: application.repository,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Environment',
        items: [
          {
            label: 'Environment',
            value: application.environment?.name,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Type',
            value: application.environment?.type,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Stack',
        items: [
          {
            label: 'Stack',
            value: application.programming_language,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Engine version',
            value: application.engine_version,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Installing dependencies for production',
            value: application.install_dependencies_prod,
            type: DetailsItemTypes.Boolean,
          },
          {
            label: 'Installing dependencies for dev',
            value: application.install_dependencies_dev,
            type: DetailsItemTypes.Boolean,
          },
        ],
      },
      {
        category: 'Structure',
        items: [
          {
            label: 'Root directory',
            value: application.root_directory,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Public directory',
            value: application.public_directory,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Deployment',
        items: [
          {
            label: 'Entrypoint / Startup command',
            value: application.entrypoint,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Private listening address',
            value: application.listening_address,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Push to deploy',
            value: application.push_to_deploy,
            type: DetailsItemTypes.Boolean,
          },
          {
            label: 'Default branch',
            value: application.default_branch,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Deployments to keep',
            value: application.deployments_keep,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: application.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: application.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: application.created_by_user?.name,
            type: DetailsItemTypes.Text,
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
      {!isLoading && (
        <ViewDetails
          data={applicationDetails}
          hasSslCertificate={hasSslCertificate}
        />
      )}
    </>
  )
}

export default ApplicationDetails
