import type { ResourceType } from 'src/constants/resourceTypes'
import type { ResourceTypesVariableSupport } from 'src/pages/Variables/utils'
import { useStaticServer } from 'src/services/hooks/static'
import { useStaticApplications } from 'src/services/hooks/staticApplications'
import { useStaticServices } from 'src/services/hooks/staticServices'

type ResourceTypeStatic = Extract<ResourceType, ResourceTypesVariableSupport>
function useStaticResources(resourceType: ResourceTypeStatic) {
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
  const serverHook = useStaticServer(
    shouldFetchResource(resourceType, 'server')
  )

  return {
    application: applicationHook,
    service: serviceHook,
    server: serverHook,
  }
}

function useStaticResource<Resource extends ResourceTypeStatic>(
  resourceType: Resource
): ReturnType<typeof useStaticResources>[Resource] {
  return useStaticResources(resourceType)[resourceType]
}

export { useStaticResource }
