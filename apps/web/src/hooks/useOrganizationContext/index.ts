/**
 * Single source of organization context for the sidebar (switcher + nav).
 * Resolves urlSlug from the route or from the loaded project's organization.
 */
import { useParams } from '@tanstack/react-router'
import { useAction } from 'src/services/hooks/action'
import {
  useOrganization,
  useOrganizations,
} from 'src/services/hooks/organizations'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

import { resolveOrganizationUrlSlug } from './resolveOrganizationUrlSlug'

const DEFAULT_ORGANIZATIONS_PER_PAGE = 3

type UseOrganizationContextProps = {
  organizationsPerPage?: number
}

function useOrganizationContext(props?: UseOrganizationContextProps) {
  const { organizationsPerPage = DEFAULT_ORGANIZATIONS_PER_PAGE } =
    props ?? {}
  const params = useParams({ strict: false })
  const routeProjectId = int(params.projectId)
  const actionId = int(params.actionId)
  const urlSlugFromRoute = params.urlSlug

  // useAction is called on every route (hooks can't be conditional). When params
  // has no actionId, SWR skips the fetch; on /actions/{id} we read project.id
  // from the payload so org context resolves via useProject below.
  const { data: action, isLoading: isLoadingAction } = useAction(actionId)
  const projectId = routeProjectId ?? int(action?.project?.id)
  // Same pattern: useProject only fetches when projectId is defined.
  const { data: project, isLoading: isLoadingProject } = useProject(projectId)
  const { data: organizations, isLoading: isLoadingOrganizations } =
    useOrganizations({
      page: 1,
      perPage: organizationsPerPage,
    })

  // Do not auto-pick org on neutral routes without a project parent (e.g. /organizations, /profile/*).
  const urlSlug = resolveOrganizationUrlSlug({
    urlSlugFromRoute,
    projectOrganizationUrlSlug: project?.organization?.url_slug,
  })

  const { data: organization, isLoading: isLoadingOrganization } =
    useOrganization({
      organizationId: urlSlug,
    })

  const isResolvingProjectIdFromAction =
    !!actionId && !routeProjectId && isLoadingAction
  const isResolvingProjectOrganization =
    !!projectId && !urlSlugFromRoute && isLoadingProject

  return {
    urlSlug,
    organization,
    organizations,
    isLoadingOrganizations,
    isLoading:
      (!!urlSlug && isLoadingOrganization) ||
      isResolvingProjectIdFromAction ||
      isResolvingProjectOrganization,
    hasOrganizationContext: !!urlSlug,
  }
}

export { useOrganizationContext }
