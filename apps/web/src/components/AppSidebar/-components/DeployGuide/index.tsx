import { useEffect, useMemo, useState } from 'react'
import { IconComponent, Tooltip } from '@devopness/ui-react'

import { useApplications } from 'src/services/hooks/applications'
import { useEnvironments } from 'src/services/hooks/environments'
import { useProjects } from 'src/services/hooks/projects'

import {
  DeployGuideActionLink,
  DeployGuideActions,
  DeployGuideCard,
  DeployGuideCompactLink,
  DeployGuideCompactWrap,
  DeployGuideContent,
  DeployGuideDescription,
  DeployGuideDismissButton,
  DeployGuideHeader,
  DeployGuideIcon,
  DeployGuideSmallText,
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

  const { data: projects = [] } = useProjects({
    shouldFetch:
      hasOrganizationContext && !isLoadingOrganizationContext && !isProjectRoute,
    ownerSlug: urlSlug,
    page: 1,
    perPage: 1,
  })

  const project = projects[0]

  const { data: environments = [] } = useEnvironments({
    projectId: project?.id,
    page: 1,
    perPage: 1,
  })

  const environment = environments[0]

  const { data: applications = [] } = useApplications({
    environmentId: environment?.id,
    page: 1,
    perPage: 1,
  })

  const guideState = useMemo<DeployGuideMode | null>(() => {
    if (
      isLoadingOrganizationContext ||
      !hasOrganizationContext ||
      !project ||
      !environment
    ) {
      return null
    }

    if (applications.length === 0) return 'create'

    const hasLiveDeployment = applications.some(
      (application) => !!application.last_deployments?.live
    )

    if (hasLiveDeployment) return null

    return 'deploy'
  }, [
    applications,
    environment,
    hasOrganizationContext,
    isLoadingOrganizationContext,
    project,
  ])

  const storageKey = guideState && urlSlug ? getStorageKey(urlSlug, guideState) : ''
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

  if (!guideState || isDismissed || !project || !environment) return null

  const isCreateState = guideState === 'create'
  const title = isCreateState
    ? 'Create your first application'
    : 'Deploy your first application'
  const description = isCreateState
    ? 'Set up the application that Devopness will deploy for you.'
    : 'Deploy the application you already created.'
  const href = isCreateState
    ? `/projects/${project.id}/environments/${environment.id}/applications/add`
    : `/projects/${project.id}/environments/${environment.id}/applications`

  const action = (
    <DeployGuideActionLink to={href}>
      Get started
      <IconComponent
        name="launch"
        size={14}
      />
    </DeployGuideActionLink>
  )

  if (collapsed) {
    return (
      <DeployGuideCompactWrap $collapsed={collapsed}>
        <Tooltip title={title}>
          <DeployGuideCompactLink
            aria-label={title}
            to={href}
          >
            <IconComponent
              name="launch"
              size={18}
            />
          </DeployGuideCompactLink>
        </Tooltip>
      </DeployGuideCompactWrap>
    )
  }

  return (
    <DeployGuideCard>
      <DeployGuideHeader>
        <DeployGuideIcon>
          <IconComponent
            name="launch"
            size={18}
          />
        </DeployGuideIcon>
        <DeployGuideContent>
          <DeployGuideTitle>{title}</DeployGuideTitle>
          <DeployGuideDescription>{description}</DeployGuideDescription>
          <DeployGuideActions>
            {action}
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
          </DeployGuideActions>
        </DeployGuideContent>
      </DeployGuideHeader>
      <DeployGuideSmallText>
        Follow the first deploy steps from the sidebar.
      </DeployGuideSmallText>
    </DeployGuideCard>
  )
}

export { DeployGuide }
export type { DeployGuideProps }
