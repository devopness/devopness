import type { ResourceType } from 'src/constants/resourceTypes'
import useConfigFilesByApplication from 'src/services/hooks/configFilesByApplication'
import useConfigFilesByService from 'src/services/hooks/configFilesByService'

type UseConfigFilesProps = {
  resourceType: Extract<ResourceType, 'application' | 'service'>
  resourceId: number | undefined
  currentPage: number | null | undefined
}

function useConfigFiles(
  props: { resourceType: 'application' } & Omit<
    UseConfigFilesProps,
    'resourceType'
  >
): ReturnType<typeof useConfigFilesByApplication>
function useConfigFiles(
  props: { resourceType: 'service' } & Omit<UseConfigFilesProps, 'resourceType'>
): ReturnType<typeof useConfigFilesByService>
function useConfigFiles(
  props: UseConfigFilesProps
):
  | ReturnType<typeof useConfigFilesByApplication>
  | ReturnType<typeof useConfigFilesByService>
function useConfigFiles({
  resourceType,
  resourceId,
  currentPage,
}: UseConfigFilesProps) {
  const shouldFetchResource = (
    resourceName: ResourceType,
    expectedResource: ResourceType
  ) => (resourceName === expectedResource ? resourceId : undefined)

  const applicationHook = useConfigFilesByApplication(
    shouldFetchResource(resourceType, 'application'),
    currentPage
  )
  const serviceHook = useConfigFilesByService(
    shouldFetchResource(resourceType, 'service'),
    currentPage
  )

  if (resourceType === 'application') {
    return applicationHook
  }

  if (resourceType === 'service') {
    return serviceHook
  }
}

export { useConfigFiles }
