import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useApplications } from '../../../app/redux/applications'
import ViewDetails, { Details, DetailsItemTypes } from '../../../components/ViewDetails'

const ApplicationDetails = () => {
  const [ApplicationDetail, setApplicationDetail] = useState<Details[]>([])
  const { applicationId } = useParams()

  const {
    openedApplication,
    fetchApplication,
    resetOpenedApplication
  } = useApplications()

  const hasSslCertificate: boolean = openedApplication.data?.ssl_certificates?.length != 0

  const formatDetailsToComponent = (application: SdkModels.Application) => {
    const { source_provider, environments } = application
    const [environmentData] = environments


    const detailsToComponent: Details[] = [
      {
        category: 'Application',
        items: [
          { label: 'Name', value: application.name, type: DetailsItemTypes.Text },
          { label: 'Application type', value: application.type, type: DetailsItemTypes.Text },
          { label: 'Domain-name', value: application.domain_name, type: DetailsItemTypes.Url },
        ]
      },
      {
        category: 'Repository',
        items: [
          { label: 'Source provider', value: (source_provider && source_provider.provider_human_readable), type: DetailsItemTypes.Text },
          { label: 'Source provider user', value: (source_provider && source_provider.provider_user_nickname), type: DetailsItemTypes.Text },
          { label: 'Repository', value: application.repository, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Environment',
        items: [
          { label: 'Environment', value: environmentData.name, type: DetailsItemTypes.Text },
          { label: 'Type', value: environmentData.type, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Stack',
        items: [
          { label: 'Stack', value: application.programming_language, type: DetailsItemTypes.Text },
          { label: 'Engine version', value: application.engine_version, type: DetailsItemTypes.Text },
          { label: 'Installing dependencies for production', value: application.install_dependencies_prod, type: DetailsItemTypes.Boolean },
          { label: 'Installing dependencies for dev', value: application.install_dependencies_dev, type: DetailsItemTypes.Boolean },
        ]
      },
      {
        category: 'Structure',
        items: [
          { label: 'Root directory', value: application.root_directory, type: DetailsItemTypes.Text },
          { label: 'Public directory', value: application.public_directory, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Deployment',
        items: [
          { label: 'Entrypoint / Startup command', value: application.entrypoint, type: DetailsItemTypes.Text },
          { label: 'Private listening address', value: application.listening_address, type: DetailsItemTypes.Text },
          { label: 'Push to deploy', value: application.push_to_deploy, type: DetailsItemTypes.Boolean },
          { label: 'Default branch', value: application.default_branch, type: DetailsItemTypes.Text },
          { label: 'Deployments to keep', value: application.deployments_keep, type: DetailsItemTypes.Text },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: application.updated_at, type: DetailsItemTypes.Date },
          { label: 'Created at', value: application.created_at, type: DetailsItemTypes.Date },
          { label: 'Created by', value: application.created_by_user?.name, type: DetailsItemTypes.Text },
        ]
      }
    ]

    setApplicationDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedApplication.data) {
      formatDetailsToComponent(openedApplication.data)
    }

    return () => {
      setApplicationDetail([])
    }
  }, [openedApplication.data])

  useEffect(() => {
    resetOpenedApplication()
    fetchApplication(applicationId)

    return () => {
      setApplicationDetail([])
    }
  }, [])

  return (<ViewDetails data={ApplicationDetail} hasSslCertificate={hasSslCertificate} />)
}

export default ApplicationDetails
