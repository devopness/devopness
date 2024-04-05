import {
  useStaticApplications,
  useStaticServices,
  useStaticServer,
  useStaticVirtualHost,
} from '@hooks/static'

import type { ResourceType } from 'src/constants/resourceTypes'
import type { ResourceTypesVariableSupport } from 'src/pages/Variables/utils'

type ResourceTypeStatic = Extract<ResourceType, ResourceTypesVariableSupport>
function useStaticResources(resourceType: ResourceTypeStatic) {
  const shouldFetchResource = (
    resourceName: ResourceType,
    expectedResource: ResourceType
  ) => resourceName === expectedResource

  // Maybe a better way to improve the performance is return the hook directly (only function memory reference) without execute it
  // Because in this way, we are executing all hooks even if we don't need it, we only returning one of them
  // TODO: Check if this is a good idea and refactor it
  const applicationHook = useStaticApplications(
    shouldFetchResource(resourceType, 'application')
  )
  const serviceHook = useStaticServices(
    shouldFetchResource(resourceType, 'service')
  )
  const serverHook = useStaticServer(
    shouldFetchResource(resourceType, 'server')
  )
  const virtualHostHook = useStaticVirtualHost(
    shouldFetchResource(resourceType, 'virtual-host')
  )

  return {
    application: applicationHook,
    service: serviceHook,
    server: serverHook,
    'virtual-host': virtualHostHook,
  }
}

function useStaticResource<Resource extends ResourceTypeStatic>(
  resourceType: Resource
): ReturnType<typeof useStaticResources>[Resource] {
  return useStaticResources(resourceType)[resourceType]
}

export { useStaticResource }
export type { ResourceTypeStatic }
