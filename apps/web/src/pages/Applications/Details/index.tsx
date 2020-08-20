import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useApplications } from '../../../app/redux/applications'
import ViewDetails from '../../../components/ViewDetails'

interface DetailItem {
  label: string,
  value: any,
  type: string;
}

interface Details {
  category: string;
  items: DetailItem[]
}

const ApplicationDetails = () => {
  const [ApplicationDetail, setApplicationDetail] = useState<Details[]>([])
  const { applicationId } = useParams()

  const {
    openedApplication,
    fetchApplication,
    resetOpenedApplication
  } = useApplications()

  const formatDetailsToComponent = (application: SdkModels.Application) => {
    const { source_provider, environments } = application

    const [environmentData] = environments

    const detailsToComponent = [
      {
        category: 'Application',
        items: [
          { label: 'Name', value: application.name, type: 'text' },
          { label: 'Application type', value: application.type, type: 'text' },
          { label: 'Domain-name', value: application.domain_name, type: 'url' },
        ]
      },
      {
        category: 'Repository',
        items: [
          { label: 'Source provider', value: (source_provider && source_provider.displayable_name), type: 'text' },
          { label: 'Source provider user', value: (source_provider && source_provider.provider_user_nickname), type: 'text' },
          { label: 'Repository', value: application.repository, type: 'text' },
        ]
      },
      {
        category: 'Environment',
        items: [
          { label: 'Environment', value: environmentData.name, type: 'text' },
          { label: 'Type', value: environmentData.type, type: 'text' },
        ]
      },
      {
        category: 'Stack',
        items: [
          { label: 'Stack', value: application.programming_language, type: 'text' },
          { label: 'Engine version', value: application.engine_version, type: 'text' },
          { label: 'Installing dependencies for production', value: application.install_dependencies_prod, type: 'bool' },
          { label: 'Installing dependencies for dev', value: application.install_dependencies_dev, type: 'bool' },
        ]
      },
      {
        category: 'Structure',
        items: [
          { label: 'Root directory', value: application.root_directory, type: 'text' },
          { label: 'Public directory', value: application.public_directory, type: 'text' },
        ]
      },
      {
        category: 'Deployment',
        items: [
          { label: 'Entrypoint / Startup command', value: application.entrypoint, type: 'text' },
          { label: 'Private listening address', value: application.listening_address, type: 'text' },
          { label: 'Push to deploy', value: application.push_to_deploy, type: 'bool' },
          { label: 'Default branch', value: application.default_branch, type: 'text' },
          { label: 'Deployments to keep', value: application.deployments_keep, type: 'text' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: application.updated_at, type: 'date' },
          { label: 'Created at', value: application.created_at, type: 'date' },
        ]
      }
    ]

    setApplicationDetail(detailsToComponent)
  }

  useEffect(() => {
    if (openedApplication) {
      formatDetailsToComponent(openedApplication)
    }

    return () => {
      setApplicationDetail([])
    }
  }, [openedApplication])

  useEffect(() => {
    fetchApplication(applicationId)

    return () => {
      resetOpenedApplication()
      setApplicationDetail([])
    }
  }, [])

  return (<ViewDetails data={ApplicationDetail} />)
}

export default ApplicationDetails
