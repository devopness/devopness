import type { ResourceType } from 'src/constants/resourceTypes'
import { useStaticApplications } from 'src/services/hooks/staticApplications'
import { useStaticServices } from 'src/services/hooks/staticServices'

function useStaticResource(
  resourceType: 'application'
): ReturnType<typeof useStaticApplications>
function useStaticResource(
  resourceType: 'service'
): ReturnType<typeof useStaticServices>
function useStaticResource(
  resourceType: Extract<ResourceType, 'application' | 'service'>
):
  | ReturnType<typeof useStaticApplications>
  | ReturnType<typeof useStaticServices>
function useStaticResource(
  resourceType: Extract<ResourceType, 'application' | 'service'>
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

  return undefined
}

export { useStaticResource }
