import { useParams } from '@tanstack/react-router'
import {
  useOrganization,
  useOrganizations,
} from 'src/services/hooks/organizations'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

function useOrganizationContext() {
  const params = useParams({ strict: false })
  const projectId = int(params.projectId)
  const urlSlugFromRoute = params.urlSlug

  const { data: project } = useProject(projectId)
  const { data: organizations, isLoading: isLoadingOrganizations } =
    useOrganizations({
      page: 1,
      perPage: 3,
    })

  // Do not auto-pick org here. Root-level redirect decides default org for "/".
  // On neutral routes (e.g. "/organizations"), keep switcher unselected.
  const urlSlug = urlSlugFromRoute ?? project?.organization?.url_slug

  const { data: organization, isLoading: isLoadingOrganization } =
    useOrganization({
      organizationId: urlSlug,
    })

  return {
    urlSlug,
    organization,
    organizations,
    isLoadingOrganizations,
    isLoading: !!urlSlug && isLoadingOrganization,
    hasOrganizationContext: !!urlSlug,
  }
}

export { useOrganizationContext }
