import { useEffect, useState } from 'react'
import { IconComponent } from '@devopness/ui-react'

import { useApplications } from 'src/services/hooks/applications'
import { useEnvironments } from 'src/services/hooks/environments'
import { useProjects } from 'src/services/hooks/projects'

import {
  DeployGuideActionLink,
  DeployGuideCard,
  DeployGuideDismissButton,
  DeployGuideHeader,
  DeployGuideDescription,
  DeployGuideTitle,
} from './index.styled'

type DeployGuideProps = {
  collapsed: boolean
  hasOrganizationContext: boolean
  isProjectRoute: boolean
  isLoadingOrganizationContext: boolean
  urlSlug?: string
}

type DeployGuideMode = 'create' | 'deploy'

const STORAGE_PREFIX = 'sidebar:deploy-guide:dismissed'

const getStorageKey = (slug: string, mode: DeployGuideMode) =>
  `${STORAGE_PREFIX}:${slug}:${mode}`

const readDismissed = (storageKey: string) => {
  if (typeof window === 'undefined') return false

  try {
    return window.localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

const writeDismissed = (storageKey: string, dismissed: boolean) => {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(storageKey, String(dismissed))
  } catch {
    // The sidebar must still render when storage is unavailable.
  }
}

function DeployGuide({
  collapsed,
  hasOrganizationContext,
  isLoadingOrganizationContext,
  isProjectRoute,
  urlSlug,
}: DeployGuideProps) {
  const shouldFetchProjects =
    hasOrganizationContext && !isLoadingOrganizationContext && !isProjectRoute

  const { data: projects = [], isLoading: isLoadingProjects } = useProjects({
    shouldFetch: shouldFetchProjects,
    ownerSlug: urlSlug,
    page: 1,
    perPage: 1,
  })

  const project = projects[0]
  const shouldFetchEnvironments = !!project?.id

  const { data: environments = [], isLoading: isLoadingEnvironments } =
    useEnvironments({
      projectId: project?.id,
      page: 1,
      perPage: 1,
    })

  const environment = environments[0]
  const shouldFetchApplications = !!environment?.id

  const {
    data: applications = [],
    pageCount: applicationsPageCount = 0,
    isLoading: isLoadingApplications,
  } = useApplications({
    environmentId: environment?.id,
    page: 1,
    perPage: 1,
  })

  const isLoadingDeployGuideState =
    isLoadingOrganizationContext ||
    isLoadingProjects ||
    (shouldFetchEnvironments && isLoadingEnvironments) ||
    (shouldFetchApplications && isLoadingApplications)

  const guideState = (() => {
    if (isLoadingDeployGuideState) return null
    if (!hasOrganizationContext || !project || !environment) return null

    if (applications.length === 0) return 'create'

    const hasLiveDeployment = applications.some(
      (application) => !!application.last_deployments?.live
    )

    if (hasLiveDeployment) return null

    return 'deploy'
  })()

  const storageKey =
    guideState && urlSlug ? getStorageKey(urlSlug, guideState) : ''
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    if (!storageKey) {
      setIsDismissed(false)
      return
    }

    setIsDismissed(readDismissed(storageKey))
  }, [storageKey])

  useEffect(() => {
    if (!storageKey) return
    writeDismissed(storageKey, isDismissed)
  }, [isDismissed, storageKey])

  if (collapsed) return null
  if (!guideState || isDismissed || isLoadingDeployGuideState) return null

  const isCreateState = guideState === 'create'
  const isSingleApplication = applicationsPageCount === 1
  const title = isCreateState
    ? 'Create your first application'
    : 'Deploy your first application'
  const firstApplication = applications[0]
  const href = isCreateState
    ? `/projects/${project.id}/environments/${environment.id}/applications/add`
    : isSingleApplication && firstApplication?.id
      ? `/projects/${project.id}/environments/${environment.id}/applications/${firstApplication.id}/deployments`
      : `/projects/${project.id}/environments/${environment.id}/applications`

  return (
    <DeployGuideCard>
      <DeployGuideHeader>
        <DeployGuideTitle>{title}</DeployGuideTitle>
        <DeployGuideDismissButton
          aria-label="Dismiss deploy guide"
          onClick={() => setIsDismissed(true)}
          type="button"
        >
          <IconComponent
            name="close"
            size={14}
          />
        </DeployGuideDismissButton>
      </DeployGuideHeader>
      <DeployGuideDescription>
        {isCreateState
          ? 'Set up the application that Devopness will deploy for you.'
          : 'Deploy the application you already created.'}
      </DeployGuideDescription>
      <DeployGuideActionLink to={href}>
        <IconComponent
          name="launch"
          size={14}
          color="white"
        />
        Get started
      </DeployGuideActionLink>
    </DeployGuideCard>
  )
}

export { DeployGuide }
export type { DeployGuideProps }
