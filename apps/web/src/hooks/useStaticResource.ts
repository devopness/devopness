import { SdkModels } from '@devopness/sdk-js'

import type { ResourceType } from 'src/constants/resourceTypes'
import type { ResourceTypesVariableSupport } from 'src/pages/Variables/utils'
import { useStaticApplications } from 'src/services/hooks/staticApplications'
import { useStaticServices } from 'src/services/hooks/staticServices'

function useStaticResource(
  resourceType: 'application'
): ReturnType<typeof useStaticApplications>
function useStaticResource(
  resourceType: 'service'
): ReturnType<typeof useStaticServices>
function useStaticResource(
  resourceType: Extract<ResourceType, ResourceTypesVariableSupport>
):
  | ReturnType<typeof useStaticApplications>
  | ReturnType<typeof useStaticServices>
function useStaticResource(
  resourceType: Extract<ResourceType, ResourceTypesVariableSupport>
) {
  const shouldFetchResource = (
    resourceName: ResourceType,
    expectedResource: ResourceType
  ) => resourceName === expectedResource

  const applicationHook = useStaticApplications(
    shouldFetchResource(resourceType, 'application')
  )
  const serviceHook = useStaticServices(
    shouldFetchResource(resourceType, 'service')
  )

  if (resourceType === 'application') {
    return applicationHook
  }

  if (resourceType === 'service') {
    return serviceHook
  }

  // TODO: Devopness API does not support 'Server Static' yet, to get variable targets, so here is a mock
  // once https://devopness.atlassian.net/browse/DVN-13054 is done, this comment should be removed and created the hook to get Server Static info from Devopness API
  if (resourceType === SdkModels.ResourceType.Server) {
    return () => {
      const data = {}

      return {
        data,
        isLoading: false,
        isError: false,
        error: null,
      }
    }
  }
}

export { useStaticResource }
